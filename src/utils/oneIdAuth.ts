// OneID OAuth 2.0 PKCE Authentication Utilities
// OneID (id.gov.uz) - Uzbekistan National Digital Identification System

const ONEID_CONFIG = {
  authorizationEndpoint: 'https://sso.egov.uz/sso/oauth/Authorization',
  tokenEndpoint: 'https://sso.egov.uz/sso/oauth/Authorization/Token',
  userInfoEndpoint: 'https://sso.egov.uz/sso/oauth/UserInfo',
  clientId: 'uzmed_results_portal',
  redirectUri: `${window.location.origin}/auth/oneid/callback`,
  scope: 'openid profile'
} as const;

const STORAGE_KEYS = {
  codeVerifier: 'oneid_code_verifier',
  state: 'oneid_state',
  nonce: 'oneid_nonce',
  timestamp: 'oneid_timestamp'
} as const;

// Max age for stored auth params (5 minutes)
const MAX_AUTH_AGE_MS = 5 * 60 * 1000;

// Generate cryptographically random string (URL-safe base64)
function generateRandomString(length: number): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return base64UrlEncode(array);
}

// Base64 URL encode (RFC 7636)
function base64UrlEncode(buffer: Uint8Array): string {
  const str = Array.from(buffer).
  map((b) => String.fromCharCode(b)).
  join('');
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Generate PKCE code_verifier (43-128 characters, URL-safe)
export function generateCodeVerifier(): string {
  return generateRandomString(64).slice(0, 96);
}

// Generate PKCE code_challenge from verifier (S256 method)
export async function generateCodeChallenge(verifier: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return base64UrlEncode(new Uint8Array(digest));
}

// Generate random state for CSRF protection
export function generateState(): string {
  return generateRandomString(32).slice(0, 43);
}

// Generate nonce for replay protection
export function generateNonce(): string {
  return generateRandomString(16).slice(0, 22);
}

// Build OneID authorization URL with PKCE parameters
export async function buildOneIdAuthUrl(): Promise<string> {
  const codeVerifier = generateCodeVerifier();
  const codeChallenge = await generateCodeChallenge(codeVerifier);
  const state = generateState();
  const nonce = generateNonce();

  // Store PKCE params securely in sessionStorage (not localStorage for security)
  sessionStorage.setItem(STORAGE_KEYS.codeVerifier, codeVerifier);
  sessionStorage.setItem(STORAGE_KEYS.state, state);
  sessionStorage.setItem(STORAGE_KEYS.nonce, nonce);
  sessionStorage.setItem(STORAGE_KEYS.timestamp, Date.now().toString());

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: ONEID_CONFIG.clientId,
    redirect_uri: ONEID_CONFIG.redirectUri,
    scope: ONEID_CONFIG.scope,
    state,
    nonce,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256'
  });

  return `${ONEID_CONFIG.authorizationEndpoint}?${params.toString()}`;
}

// Validate the state parameter from callback (CSRF protection)
export function validateState(returnedState: string): boolean {
  const storedState = sessionStorage.getItem(STORAGE_KEYS.state);
  const storedTimestamp = sessionStorage.getItem(STORAGE_KEYS.timestamp);

  if (!storedState || !storedTimestamp) {
    return false;
  }

  // Check if auth params are expired
  const elapsed = Date.now() - parseInt(storedTimestamp, 10);
  if (elapsed > MAX_AUTH_AGE_MS) {
    cleanupAuthParams();
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  if (storedState.length !== returnedState.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < storedState.length; i++) {
    result |= storedState.charCodeAt(i) ^ returnedState.charCodeAt(i);
  }

  return result === 0;
}

// Get stored code verifier for token exchange
export function getStoredCodeVerifier(): string | null {
  return sessionStorage.getItem(STORAGE_KEYS.codeVerifier);
}

// Clean up all stored auth parameters
export function cleanupAuthParams(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    sessionStorage.removeItem(key);
  });
}

// Simulated token exchange (in production, this would be a server-side call)
export interface OneIdTokenResponse {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  refresh_token: string;
  id_token: string;
}

export interface OneIdUserInfo {
  sub: string;
  given_name: string;
  family_name: string;
  full_name: string;
  birth_date: string;
  gender: string;
  pin: string; // PINFL - Personal Identification Number
  phone_number: string;
  email?: string;
  passport_no: string;
}

// Simulate token exchange (DEMO ONLY - in production this MUST be server-side)
export async function exchangeCodeForToken(
_code: string)
: Promise<OneIdTokenResponse> {
  const codeVerifier = getStoredCodeVerifier();
  if (!codeVerifier) {
    throw new Error(
      'Code verifier not found. Authentication flow may have been tampered with.'
    );
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // In production: POST to token endpoint with code + code_verifier
  // The server would verify the code_challenge matches SHA256(code_verifier)
  return {
    access_token: `oneid_at_${generateRandomString(32)}`,
    token_type: 'Bearer',
    expires_in: 3600,
    refresh_token: `oneid_rt_${generateRandomString(32)}`,
    id_token: `oneid_idt_${generateRandomString(48)}`
  };
}

// Simulate fetching user info from OneID
export async function fetchOneIdUserInfo(
_accessToken: string)
: Promise<OneIdUserInfo> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Demo user data - in production this comes from OneID's UserInfo endpoint
  return {
    sub: 'oneid-usr-' + Math.random().toString(36).slice(2, 10),
    given_name: 'Jasur',
    family_name: 'Toshmatov',
    full_name: 'Jasur Toshmatov',
    birth_date: '1995-03-15',
    gender: 'male',
    pin: '31503950100042',
    phone_number: '+998901234569',
    email: 'jasur@mail.uz',
    passport_no: 'AC3456789'
  };
}

// Initiate OneID login flow (simulated - opens callback with mock code)
export async function initiateOneIdLogin(): Promise<void> {
  const authUrl = await buildOneIdAuthUrl();

  // In production: window.location.href = authUrl
  // For demo: simulate the redirect by navigating to callback with mock params
  const storedState = sessionStorage.getItem(STORAGE_KEYS.state);
  const mockCode = `oneid_code_${generateRandomString(24)}`;

  const callbackUrl = `${ONEID_CONFIG.redirectUri}?code=${mockCode}&state=${storedState}`;

  // Small delay to simulate redirect
  await new Promise((resolve) => setTimeout(resolve, 300));
  window.location.href = callbackUrl;
}
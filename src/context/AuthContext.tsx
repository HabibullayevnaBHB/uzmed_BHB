// import React, { useCallback, useState, createContext, useContext } from 'react';
// import { mockUsers, MockUser, UserRole } from '../data/mockData';
// interface AuthUser {
//   id: string;
//   fullName: string;
//   email: string;
//   phone: string;
//   role: UserRole;
//   passport: string;
// }
// interface OneIdLoginData {
//   id: string;
//   fullName: string;
//   email: string;
//   phone: string;
//   passport: string;
//   pin: string;
// }
// interface AuthContextType {
//   user: AuthUser | null;
//   isAuthenticated: boolean;
//   login: (
//   email: string,
//   password: string)
//   => {
//     success: boolean;
//     error?: string;
//   };
//   loginWithOneId: (data: OneIdLoginData) => {
//     success: boolean;
//     error?: string;
//   };
//   logout: () => void;
//   register: (data: RegisterData) => {
//     success: boolean;
//     error?: string;
//   };
// }
// interface RegisterData {
//   fullName: string;
//   email: string;
//   password: string;
//   phone: string;
// }
// const AuthContext = createContext<AuthContextType | undefined>(undefined);
// const STORAGE_KEY = 'uzmed-auth';
// function getInitialUser(): AuthUser | null {
//   try {
//     const stored = localStorage.getItem(STORAGE_KEY);
//     if (stored) {
//       return JSON.parse(stored) as AuthUser;
//     }
//   } catch {

//     // localStorage not available or invalid JSON
//   }return null;
// }
// function toAuthUser(user: MockUser): AuthUser {
//   return {
//     id: user.id,
//     fullName: user.fullName,
//     email: user.email,
//     phone: user.phone,
//     role: user.role,
//     passport: user.passport
//   };
// }
// interface AuthProviderProps {
//   children: ReactNode;
// }
// export function AuthProvider({ children }: AuthProviderProps) {
//   const [user, setUser] = useState<AuthUser | null>(getInitialUser);
//   const login = useCallback((email: string, password: string) => {
//     const found = mockUsers.find(
//       (u) =>
//       u.email.toLowerCase() === email.toLowerCase() &&
//       u.password === password
//     );
//     if (found) {
//       const authUser = toAuthUser(found);
//       setUser(authUser);
//       try {
//         localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
//       } catch {

//         // localStorage not available
//       }return {
//         success: true
//       };
//     }
//     return {
//       success: false,
//       error: 'auth.invalidCredentials'
//     };
//   }, []);
//   const loginWithOneId = useCallback((data: OneIdLoginData) => {
//     // Check if user already exists by passport
//     const existingUser = mockUsers.find((u) => u.passport === data.passport);
//     let authUser: AuthUser;
//     if (existingUser) {
//       // Existing user - log them in
//       authUser = toAuthUser(existingUser);
//     } else {
//       // New user via OneID - create account automatically
//       authUser = {
//         id: data.id,
//         fullName: data.fullName,
//         email: data.email,
//         phone: data.phone,
//         role: 'user',
//         passport: data.passport
//       };
//     }
//     setUser(authUser);
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
//     } catch {

//       // localStorage not available
//     }return {
//       success: true
//     };
//   }, []);
//   const logout = useCallback(() => {
//     setUser(null);
//     try {
//       localStorage.removeItem(STORAGE_KEY);
//     } catch {

//       // localStorage not available
//     }}, []);
//   const register = useCallback((data: RegisterData) => {
//     const exists = mockUsers.find(
//       (u) => u.email.toLowerCase() === data.email.toLowerCase()
//     );
//     if (exists) {
//       return {
//         success: false,
//         error: 'Email already registered'
//       };
//     }
//     const newUser: AuthUser = {
//       id: `usr-${Date.now()}`,
//       fullName: data.fullName,
//       email: data.email,
//       phone: data.phone,
//       role: 'user',
//       passport: ''
//     };
//     setUser(newUser);
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
//     } catch {

//       // localStorage not available
//     }return {
//       success: true
//     };
//   }, []);
//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         isAuthenticated: user !== null,
//         login,
//         loginWithOneId,
//         logout,
//         register
//       }}>

//       {children}
//     </AuthContext.Provider>);

// }
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }






import React, { useCallback, useState, createContext, useContext, ReactNode } from 'react';
import { mockUsers, MockUser, UserRole } from '../data/mockData';

interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  passport: string;
}

interface OneIdLoginData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passport: string;
  pin: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  loginWithOneId: (data: OneIdLoginData) => { success: boolean; error?: string };
  logout: () => void;
  register: (data: RegisterData) => { success: boolean; error?: string };
}

interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phone: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const STORAGE_KEY = 'uzmed-auth';

function getInitialUser(): AuthUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as AuthUser;
    }
  } catch {
    // localStorage not available or invalid JSON
  }
  return null;
}

function toAuthUser(user: MockUser): AuthUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    passport: user.passport
  };
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(getInitialUser);

  const login = useCallback((email: string, password: string) => {
    const found = mockUsers.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );
    if (found) {
      const authUser = toAuthUser(found);
      setUser(authUser);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
      } catch {
        // localStorage not available
      }
      return { success: true };
    }
    return { success: false, error: 'auth.invalidCredentials' };
  }, []);

  const loginWithOneId = useCallback((data: OneIdLoginData) => {
    // Check if user already exists by passport
    const existingUser = mockUsers.find((u) => u.passport === data.passport);
    let authUser: AuthUser;

    if (existingUser) {
      // Existing user - log them in
      authUser = toAuthUser(existingUser);
    } else {
      // New user via OneID - create account automatically
      authUser = {
        id: data.id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'user',
        passport: data.passport
      };
    }

    setUser(authUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
    } catch {
      // localStorage not available
    }
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage not available
    }
  }, []);

  const register = useCallback((data: RegisterData) => {
    const exists = mockUsers.find(
      (u) => u.email.toLowerCase() === data.email.toLowerCase()
    );
    if (exists) {
      return { success: false, error: 'Email already registered' };
    }

    const newUser: AuthUser = {
      id: `usr-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      role: 'user',
      passport: ''
    };

    setUser(newUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      // localStorage not available
    }

    return { success: true };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        loginWithOneId,
        logout,
        register
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  AlertCircleIcon,
  LoaderIcon,
  CheckCircleIcon,
  XCircleIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import {
  validateState,
  exchangeCodeForToken,
  fetchOneIdUserInfo,
  cleanupAuthParams } from
'../utils/oneIdAuth';
type CallbackStatus =
'validating' |
'exchanging' |
'fetching' |
'success' |
'error';
interface StatusStep {
  key: CallbackStatus;
  label: {
    uz: string;
    ru: string;
    en: string;
  };
}
const steps: StatusStep[] = [
{
  key: 'validating',
  label: {
    uz: 'Xavfsizlik tekshiruvi...',
    ru: 'Проверка безопасности...',
    en: 'Security validation...'
  }
},
{
  key: 'exchanging',
  label: {
    uz: 'Token almashish...',
    ru: 'Обмен токена...',
    en: 'Token exchange...'
  }
},
{
  key: 'fetching',
  label: {
    uz: "Foydalanuvchi ma'lumotlari yuklanmoqda...",
    ru: 'Загрузка данных пользователя...',
    en: 'Fetching user data...'
  }
},
{
  key: 'success',
  label: {
    uz: 'Muvaffaqiyatli!',
    ru: 'Успешно!',
    en: 'Success!'
  }
}];

export function OneIdCallbackPage() {
  const { language } = useLanguage();
  const { loginWithOneId } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<CallbackStatus>('validating');
  const [error, setError] = useState('');
  const processedRef = useRef(false);
  const txt = (uz: string, ru: string, en: string) =>
  language === 'uz' ? uz : language === 'ru' ? ru : en;
  useEffect(() => {
    // Prevent double-processing in StrictMode
    if (processedRef.current) return;
    processedRef.current = true;
    const processCallback = async () => {
      try {
        const code = searchParams.get('code');
        const state = searchParams.get('state');
        const errorParam = searchParams.get('error');
        // Check for OAuth error response
        if (errorParam) {
          const errorDesc = searchParams.get('error_description') || errorParam;
          throw new Error(errorDesc);
        }
        // Validate required parameters
        if (!code || !state) {
          throw new Error(
            txt(
              "Noto'g'ri callback parametrlari",
              'Неверные параметры callback',
              'Invalid callback parameters'
            )
          );
        }
        // Step 1: Validate state (CSRF protection)
        setStatus('validating');
        await new Promise((r) => setTimeout(r, 600));
        if (!validateState(state)) {
          throw new Error(
            txt(
              "Xavfsizlik tekshiruvi muvaffaqiyatsiz. Qaytadan urinib ko'ring.",
              'Проверка безопасности не пройдена. Попробуйте снова.',
              'Security validation failed. Please try again.'
            )
          );
        }
        // Step 2: Exchange code for token
        setStatus('exchanging');
        const tokenResponse = await exchangeCodeForToken(code);
        // Step 3: Fetch user info
        setStatus('fetching');
        const userInfo = await fetchOneIdUserInfo(tokenResponse.access_token);
        // Step 4: Login with OneID data
        const result = loginWithOneId({
          id: userInfo.sub,
          fullName: userInfo.full_name,
          email: userInfo.email || '',
          phone: userInfo.phone_number,
          passport: userInfo.passport_no,
          pin: userInfo.pin
        });
        if (!result.success) {
          throw new Error(result.error || 'Login failed');
        }
        setStatus('success');
        // Clean up auth params
        cleanupAuthParams();
        // Redirect to dashboard
        setTimeout(() => navigate('/dashboard'), 1200);
      } catch (err) {
        setStatus('error');
        setError(
          err instanceof Error ?
          err.message :
          txt('Xatolik yuz berdi', 'Произошла ошибка', 'An error occurred')
        );
        cleanupAuthParams();
      }
    };
    processCallback();
  }, [searchParams, loginWithOneId, navigate, language]);
  const currentStepIndex = steps.findIndex((s) => s.key === status);
  return (
    <main
      id="main-content"
      className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex items-center justify-center py-8 px-4">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 0.4,
          ease: 'easeOut'
        }}
        className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1B4F9B] to-[#2563EB] px-6 py-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white mb-1">
              OneID{' '}
              {txt('autentifikatsiya', 'аутентификация', 'Authentication')}
            </h1>
            <p className="text-blue-100 text-sm">
              {txt(
                'Shaxsingiz tasdiqlanmoqda...',
                'Подтверждение личности...',
                'Verifying your identity...'
              )}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-8">
            {status === 'error' ?
            <motion.div
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-center">

                <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
                  <XCircleIcon className="w-7 h-7 text-red-500" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {txt('Xatolik', 'Ошибка', 'Error')}
                </h2>
                <p className="text-sm text-red-600 mb-6 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3.5 text-left">
                  <AlertCircleIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </p>
                <button
                onClick={() => navigate('/login')}
                className="w-full py-3 px-4 bg-[#1B4F9B] hover:bg-[#163F7E] text-white font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4F9B] focus:ring-offset-2">

                  {txt('Qaytadan urinish', 'Попробовать снова', 'Try Again')}
                </button>
              </motion.div> :

            <div className="space-y-4">
                {steps.map((step, index) => {
                const isActive = step.key === status;
                const isCompleted = index < currentStepIndex;
                const isPending = index > currentStepIndex;
                return (
                  <motion.div
                    key={step.key}
                    initial={{
                      opacity: 0,
                      x: -10
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    transition={{
                      delay: index * 0.15,
                      duration: 0.3
                    }}
                    className={`flex items-center gap-3.5 p-3 rounded-xl transition-colors ${isActive ? 'bg-blue-50 border border-blue-200' : isCompleted ? 'bg-green-50/50 border border-green-100' : 'bg-gray-50/50 border border-transparent'}`}>

                      <div className="flex-shrink-0">
                        {isCompleted ?
                      <motion.div
                        initial={{
                          scale: 0
                        }}
                        animate={{
                          scale: 1
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 20
                        }}>

                            <CheckCircleIcon className="w-5 h-5 text-green-500" />
                          </motion.div> :
                      isActive ?
                      <LoaderIcon className="w-5 h-5 text-[#1B4F9B] animate-spin" /> :

                      <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
                      }
                      </div>
                      <span
                      className={`text-sm font-medium ${isActive ? 'text-[#1B4F9B]' : isCompleted ? 'text-green-700' : 'text-gray-400'}`}>

                        {step.label[language]}
                      </span>
                    </motion.div>);

              })}
              </div>
            }
          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheckIcon className="w-3.5 h-3.5" />
              <span>
                {txt(
                  'SSL shifrlangan ulanish',
                  'SSL зашифрованное соединение',
                  'SSL encrypted connection'
                )}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </main>);

}
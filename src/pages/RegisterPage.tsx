import React, { useState, Children } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  CreditCardIcon,
  LoaderIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  ClipboardListIcon,
  BellIcon,
  FileTextIcon,
  FingerprintIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { initiateOneIdLogin } from '../utils/oneIdAuth';
type PasswordStrength = 'weak' | 'medium' | 'strong';
function getPasswordStrength(password: string): PasswordStrength {
  if (password.length < 6) return 'weak';
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score >= 3) return 'strong';
  if (score >= 1) return 'medium';
  return 'weak';
}
const strengthConfig = {
  weak: {
    color: 'bg-red-500',
    label: {
      uz: 'Kuchsiz',
      ru: 'Слабый',
      en: 'Weak'
    }
  },
  medium: {
    color: 'bg-amber-500',
    label: {
      uz: "O'rtacha",
      ru: 'Средний',
      en: 'Medium'
    }
  },
  strong: {
    color: 'bg-green-500',
    label: {
      uz: 'Kuchli',
      ru: 'Сильный',
      en: 'Strong'
    }
  }
};
export function RegisterPage() {
  const { t, language } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isOneIdLoading, setIsOneIdLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const txt = (uz: string, ru: string, en: string) =>
  language === 'uz' ? uz : language === 'ru' ? ru : en;
  const errors = {
    fullName:
    touched.fullName && !fullName.trim() ?
    txt('Ism kiritilishi shart', 'Введите имя', 'Name is required') :
    '',
    email:
    touched.email && !email.trim() ?
    txt('Email kiritilishi shart', 'Введите email', 'Email is required') :
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ?
    txt(
      "Noto'g'ri email format",
      'Неверный формат email',
      'Invalid email format'
    ) :
    '',
    phone:
    touched.phone && phone.length < 13 ?
    txt(
      "Telefon raqam to'liq emas",
      'Номер телефона неполный',
      'Phone number is incomplete'
    ) :
    '',
    password:
    touched.password && !password ?
    txt(
      'Parol kiritilishi shart',
      'Введите пароль',
      'Password is required'
    ) :
    touched.password && password.length < 6 ?
    txt(
      'Kamida 6 ta belgi',
      'Минимум 6 символов',
      'Minimum 6 characters'
    ) :
    '',
    confirmPassword:
    touched.confirmPassword && password !== confirmPassword ?
    txt(
      'Parollar mos kelmaydi',
      'Пароли не совпадают',
      'Passwords do not match'
    ) :
    ''
  };
  const strength = password ? getPasswordStrength(password) : null;
  const strengthInfo = strength ? strengthConfig[strength] : null;
  const handlePhoneChange = (value: string) => {
    if (!value.startsWith('+998')) {
      setPhone('+998');
      return;
    }
    const digits = value.replace(/[^\d+]/g, '');
    if (digits.length <= 13) {
      setPhone(digits);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true
    });
    setError('');
    const hasErrors =
    !fullName.trim() ||
    !email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length < 13 ||
    password.length < 6 ||
    password !== confirmPassword ||
    !acceptTerms;
    if (hasErrors) {
      if (!acceptTerms) {
        setError(
          txt(
            'Foydalanish shartlarini qabul qiling',
            'Примите условия использования',
            'Please accept the terms and conditions'
          )
        );
      }
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const result = register({
      fullName,
      email,
      password,
      phone
    });
    setIsLoading(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 800);
    } else {
      setError(
        result.error ||
        txt('Xatolik yuz berdi', 'Произошла ошибка', 'An error occurred')
      );
    }
  };
  const handleOneIdRegister = async () => {
    setIsOneIdLoading(true);
    setError('');
    try {
      await initiateOneIdLogin();
    } catch {
      setError(
        txt(
          'OneID xizmati vaqtincha ishlamayapti',
          'Сервис OneID временно недоступен',
          'OneID service temporarily unavailable'
        )
      );
      setIsOneIdLoading(false);
    }
  };
  const handleSocialClick = (provider: string) => {
    alert(
      txt(
        `${provider} orqali ro'yxatdan o'tish tez kunda ishga tushiriladi`,
        `Регистрация через ${provider} скоро будет доступна`,
        `${provider} registration coming soon`
      )
    );
  };
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 14
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: 'easeOut'
      }
    }
  };
  return (
    <main
      id="main-content"
      className="flex items-center justify-center w-full min-h-screen px-4 py-8 bg-gradient-to-br from-slate-50 via-white to-teal-50/30">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.97
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 0.5,
          ease: 'easeOut'
        }}
        className="flex flex-col w-full max-w-4xl overflow-hidden bg-white shadow-xl rounded-2xl lg:flex-row">

        {/* Left Decorative Panel */}
        <div className="relative flex-col justify-between hidden p-10 overflow-hidden lg:flex lg:w-5/12 bg-gradient-to-br from-teal-700 via-teal-800 to-navy-800">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />


          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 backdrop-blur">
                <span className="text-2xl">
                  <img src="/src/assets/lagatip.png" alt="" />
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">UzMed</h2>
                <p className="text-xs font-semibold tracking-widest text-teal-200 uppercase">
                  Results
                </p>
              </div>
            </div>

            <h3 className="mb-3 text-2xl font-bold leading-tight text-white">
              {txt(
                "Ro'yxatdan o'ting va imkoniyatlardan foydalaning",
                'Зарегистрируйтесь и пользуйтесь возможностями',
                'Register and Access All Features'
              )}
            </h3>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ClipboardListIcon className="w-4.5 h-4.5 text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {txt(
                    "Natijalarni ko'ring",
                    'Просмотр результатов',
                    'View Results'
                  )}
                </p>
                <p className="text-xs text-teal-200/70">
                  {txt(
                    'Barcha natijalaringiz bir joyda',
                    'Все результаты в одном месте',
                    'All your results in one place'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileTextIcon className="w-4.5 h-4.5 text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {txt('PDF yuklab olish', 'Скачать PDF', 'Download PDF')}
                </p>
                <p className="text-xs text-teal-200/70">
                  {txt(
                    'Natijalarni PDF formatda saqlang',
                    'Сохраняйте результаты в PDF',
                    'Save results in PDF format'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <BellIcon className="w-4.5 h-4.5 text-teal-200" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {txt('Bildirishnomalar', 'Уведомления', 'Notifications')}
                </p>
                <p className="text-xs text-teal-200/70">
                  {txt(
                    'Yangi natijalar haqida xabar oling',
                    'Получайте уведомления о новых результатах',
                    'Get notified about new results'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-6 text-xs text-teal-200/80">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>
                {txt(
                  "Ma'lumotlaringiz xavfsiz",
                  'Ваши данные в безопасности',
                  'Your data is secure'
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto max-h-[90vh]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-sm mx-auto">

            <motion.div variants={itemVariants}>
              <h1 className="mb-1 text-2xl font-bold text-gray-900">
                {t('auth.registerTitle')}
              </h1>
              <p className="mb-5 text-sm text-gray-500">
                {txt(
                  "Yangi hisob yarating va natijalaringizni ko'ring",
                  'Создайте аккаунт и просматривайте результаты',
                  'Create an account and view your results'
                )}
              </p>
            </motion.div>

            {/* OneID Primary Button */}
            <motion.div variants={itemVariants} className="mb-5">
              <button
                type="button"
                onClick={handleOneIdRegister}
                disabled={isOneIdLoading}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-[#1B4F9B] hover:bg-[#163F7E] disabled:bg-[#1B4F9B]/60 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-[#1B4F9B]/25 focus:outline-none focus:ring-2 focus:ring-[#1B4F9B] focus:ring-offset-2"
                aria-label={txt(
                  "OneID orqali ro'yxatdan o'tish",
                  'Зарегистрироваться через OneID',
                  'Register with OneID'
                )}>

                {isOneIdLoading ?
                <LoaderIcon className="w-5 h-5 animate-spin" /> :

                <div className="flex items-center justify-center w-6 h-6 rounded-md bg-white/20">
                    <FingerprintIcon className="w-4 h-4" />
                  </div>
                }
                <span>
                  {isOneIdLoading ?
                  txt(
                    'OneID ga ulanmoqda...',
                    'Подключение к OneID...',
                    'Connecting to OneID...'
                  ) :
                  txt(
                    "OneID orqali ro'yxatdan o'tish",
                    'Зарегистрироваться через OneID',
                    'Register with OneID'
                  )}
                </span>
              </button>
              <p className="mt-2 text-xs text-center text-gray-400">
                {txt(
                  "Tez va xavfsiz — barcha ma'lumotlar avtomatik to'ldiriladi",
                  'Быстро и безопасно — все данные заполняются автоматически',
                  'Fast and secure — all data filled automatically'
                )}
              </p>
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-5">

              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-medium tracking-wide text-gray-400 uppercase">
                {txt(
                  "Yoki qo'lda to'ldiring",
                  'Или заполните вручную',
                  'Or fill manually'
                )}
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </motion.div>

            {error &&
            <motion.div
              initial={{
                opacity: 0,
                y: -8
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="mb-5 flex items-center gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700"
              role="alert">

                <AlertCircleIcon className="flex-shrink-0 w-4 h-4" />
                <span>{error}</span>
              </motion.div>
            }

            {success &&
            <motion.div
              initial={{
                opacity: 0,
                y: -8
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="mb-5 flex items-center gap-2.5 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700"
              role="alert">

                <CheckCircleIcon className="flex-shrink-0 w-4 h-4" />
                <span>
                  {txt(
                  "Muvaffaqiyatli ro'yxatdan o'tdingiz!",
                  'Регистрация успешна!',
                  'Registration successful!'
                )}
                </span>
              </motion.div>
            }

            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <motion.div variants={itemVariants} className="mb-3.5">
                <label
                  htmlFor="reg-name"
                  className="block text-sm font-medium text-gray-700 mb-1.5">

                  {t('auth.fullName')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="reg-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() =>
                    setTouched((p) => ({
                      ...p,
                      fullName: true
                    }))
                    }
                    placeholder={txt(
                      'Ismingizni kiriting',
                      'Введите ваше имя',
                      'Enter your full name'
                    )}
                    required
                    aria-invalid={!!errors.fullName}
                    className={`w-full pl-11 pr-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${errors.fullName ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`} />

                </div>
                {errors.fullName &&
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.fullName}
                  </p>
                }
              </motion.div>

              {/* Email */}
              <motion.div variants={itemVariants} className="mb-3.5">
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-gray-700 mb-1.5">

                  {t('auth.email')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() =>
                    setTouched((p) => ({
                      ...p,
                      email: true
                    }))
                    }
                    placeholder="example@uzmed.uz"
                    autoComplete="email"
                    required
                    aria-invalid={!!errors.email}
                    className={`w-full pl-11 pr-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${errors.email ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`} />

                </div>
                {errors.email &&
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.email}
                  </p>
                }
              </motion.div>

              {/* Phone */}
              <motion.div variants={itemVariants} className="mb-3.5">
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-medium text-gray-700 mb-1.5">

                  {t('auth.phone')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <PhoneIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    onBlur={() =>
                    setTouched((p) => ({
                      ...p,
                      phone: true
                    }))
                    }
                    placeholder="+998 90 123 45 67"
                    required
                    aria-invalid={!!errors.phone}
                    className={`w-full pl-11 pr-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${errors.phone ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`} />

                </div>
                {errors.phone &&
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.phone}
                  </p>
                }
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants} className="mb-3.5">
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-gray-700 mb-1.5">

                  {t('auth.password')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <LockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() =>
                    setTouched((p) => ({
                      ...p,
                      password: true
                    }))
                    }
                    placeholder="••••••••"
                    autoComplete="new-password"
                    required
                    aria-invalid={!!errors.password}
                    className={`w-full pl-11 pr-12 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${errors.password ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`} />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                    aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                    }>

                    {showPassword ?
                    <EyeOffIcon className="w-4 h-4" /> :

                    <EyeIcon className="w-4 h-4" />
                    }
                  </button>
                </div>
                {errors.password &&
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.password}
                  </p>
                }
                {password && strengthInfo &&
                <div className="mt-2">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                      initial={{
                        width: 0
                      }}
                      animate={{
                        width:
                        strength === 'weak' ?
                        '33%' :
                        strength === 'medium' ?
                        '66%' :
                        '100%'
                      }}
                      className={`h-full rounded-full ${strengthInfo.color}`}
                      transition={{
                        duration: 0.3
                      }} />

                    </div>
                    <p
                    className={`text-xs mt-1 ${strength === 'weak' ? 'text-red-500' : strength === 'medium' ? 'text-amber-500' : 'text-green-500'}`}>

                      {strengthInfo.label[language]}
                    </p>
                  </div>
                }
              </motion.div>

              {/* Confirm Password */}
              <motion.div variants={itemVariants} className="mb-4">
                <label
                  htmlFor="reg-confirm"
                  className="block text-sm font-medium text-gray-700 mb-1.5">

                  {t('auth.confirmPassword')}{' '}
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <LockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() =>
                    setTouched((p) => ({
                      ...p,
                      confirmPassword: true
                    }))
                    }
                    placeholder="••••••••"
                    autoComplete="new-password"
                    required
                    aria-invalid={!!errors.confirmPassword}
                    className={`w-full pl-11 pr-12 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${errors.confirmPassword ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`} />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}>

                    {showConfirm ?
                    <EyeOffIcon className="w-4 h-4" /> :

                    <EyeIcon className="w-4 h-4" />
                    }
                  </button>
                </div>
                {errors.confirmPassword &&
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.confirmPassword}
                  </p>
                }
              </motion.div>

              {/* Terms */}
              <motion.div variants={itemVariants} className="mb-5">
                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 focus:ring-offset-0" />

                  <span className="text-sm leading-snug text-gray-600">
                    {txt(
                      'Foydalanish shartlari va maxfiylik siyosatini qabul qilaman',
                      'Я принимаю условия использования и политику конфиденциальности',
                      'I accept the Terms of Use and Privacy Policy'
                    )}
                  </span>
                </label>
              </motion.div>

              {/* Submit */}
              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  disabled={isLoading || success}
                  className="flex items-center justify-center w-full gap-2 px-4 py-3 font-semibold text-white transition-colors bg-teal-600 shadow-sm hover:bg-teal-700 disabled:bg-teal-400 rounded-xl shadow-teal-600/20 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2">

                  {isLoading ?
                  <>
                      <LoaderIcon className="w-4 h-4 animate-spin" />
                      <span>{t('common.loading')}</span>
                    </> :
                  success ?
                  <>
                      <CheckCircleIcon className="w-4 h-4" />
                      <span>{t('common.success')}</span>
                    </> :

                  t('auth.registerButton')
                  }
                </button>
              </motion.div>
            </form>

            {/* Other Social Auth */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 my-5">

              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-medium tracking-wide text-gray-400 uppercase">
                {t('auth.orLoginWith')}
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-2.5">

              <button
                type="button"
                onClick={() => handleSocialClick('Google')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />

                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />

                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />

                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />

                </svg>
                {t('auth.google')}
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('ID Card')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                <CreditCardIcon className="w-4 h-4 text-blue-600" />
                {t('auth.idCard')}
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('SMS')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                <SmartphoneIcon className="w-4 h-4 text-green-600" />
                {t('auth.sms')}
              </button>
            </motion.div>

            {/* Login link */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-sm text-center text-gray-500">

              {t('auth.hasAccount')}{' '}
              <Link
                to="/login"
                className="font-semibold text-teal-600 transition-colors hover:text-teal-700">

                {t('auth.loginButton')}
              </Link>
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </main>);

}
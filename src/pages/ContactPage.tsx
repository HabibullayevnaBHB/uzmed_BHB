import React, { useState, Children } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserIcon,
  MailIcon,
  TagIcon,
  MessageSquareIcon,
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  SendIcon,
  CheckCircleIcon,
  LoaderIcon,
  HomeIcon,
  ChevronRightIcon,
  HeadphonesIcon,
  SmartphoneIcon,
  MessageCircleIcon,
  PlayCircleIcon,
  CameraIcon,
  ThumbsUpIcon,
  ExternalLinkIcon,
  MapIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
export function ContactPage() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!form.name.trim()) {
      errs.name =
      language === 'uz' ?
      'Ism kiritilishi shart' :
      language === 'ru' ?
      'Введите имя' :
      'Name is required';
    }
    if (!form.email.trim()) {
      errs.email =
      language === 'uz' ?
      'Email kiritilishi shart' :
      language === 'ru' ?
      'Введите email' :
      'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email =
      language === 'uz' ?
      "Noto'g'ri email" :
      language === 'ru' ?
      'Неверный email' :
      'Invalid email';
    }
    if (!form.subject.trim()) {
      errs.subject =
      language === 'uz' ?
      'Mavzu kiritilishi shart' :
      language === 'ru' ?
      'Введите тему' :
      'Subject is required';
    }
    if (!form.message.trim()) {
      errs.message =
      language === 'uz' ?
      'Xabar kiritilishi shart' :
      language === 'ru' ?
      'Введите сообщение' :
      'Message is required';
    }
    return errs;
  };
  const handleBlur = (field: string) => {
    setTouched((p) => ({
      ...p,
      [field]: true
    }));
    setErrors(validate());
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true
    });
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setTouched({});
  };
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 16
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  };
  return (
    <main id="main-content" className="min-h-screen w-full bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-navy-800 via-navy-800 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav
            className="flex items-center gap-2 text-sm text-slate-300 mb-4"
            aria-label="Breadcrumb">

            <Link
              to="/"
              className="hover:text-white transition-colors flex items-center gap-1">

              <HomeIcon className="w-3.5 h-3.5" />
              {t('nav.home')}
            </Link>
            <ChevronRightIcon className="w-3.5 h-3.5" />
            <span className="text-white font-medium">{t('contact.title')}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            {t('contact.title')}
          </h1>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base">
            {t('contact.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* LEFT: Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-6">
                {language === 'uz' ?
                'Xabar yuborish' :
                language === 'ru' ?
                'Отправить сообщение' :
                'Send a Message'}
              </h2>

              {submitted &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="mb-6 flex items-center gap-2.5 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700"
                role="alert">

                  <CheckCircleIcon className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">
                      {language === 'uz' ?
                    'Xabar yuborildi!' :
                    language === 'ru' ?
                    'Сообщение отправлено!' :
                    'Message sent!'}
                    </p>
                    <p className="text-xs mt-0.5 text-green-600">
                      {language === 'uz' ?
                    '24 soat ichida javob beramiz.' :
                    language === 'ru' ?
                    'Мы ответим в течение 24 часов.' :
                    "We'll respond within 24 hours."}
                    </p>
                  </div>
                </motion.div>
              }

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-gray-700 mb-1.5">

                    {t('contact.name')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        name: e.target.value
                      }))
                      }
                      onBlur={() => handleBlur('name')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${touched.name && errors.name ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`}
                      required
                      aria-invalid={!!(touched.name && errors.name)} />

                  </div>
                  {touched.name && errors.name &&
                  <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  }
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-gray-700 mb-1.5">

                    {t('contact.email')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        email: e.target.value
                      }))
                      }
                      onBlur={() => handleBlur('email')}
                      placeholder="example@uzmed.uz"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${touched.email && errors.email ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`}
                      required
                      aria-invalid={!!(touched.email && errors.email)} />

                  </div>
                  {touched.email && errors.email &&
                  <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  }
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-gray-700 mb-1.5">

                    {t('contact.subject')}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <TagIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        subject: e.target.value
                      }))
                      }
                      onBlur={() => handleBlur('subject')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${touched.subject && errors.subject ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`}
                      required
                      aria-invalid={!!(touched.subject && errors.subject)} />

                  </div>
                  {touched.subject && errors.subject &&
                  <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.subject}
                    </p>
                  }
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-gray-700 mb-1.5">

                    {t('contact.message')}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquareIcon className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        message: e.target.value
                      }))
                      }
                      onBlur={() => handleBlur('message')}
                      rows={5}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40 resize-none ${touched.message && errors.message ? 'border-red-300 bg-red-50/50' : 'border-gray-200 bg-gray-50/50 focus:border-teal-400'}`}
                      required
                      aria-invalid={!!(touched.message && errors.message)} />

                  </div>
                  {touched.message && errors.message &&
                  <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.message}
                    </p>
                  }
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-teal-600/20 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2">

                  {isSubmitting ?
                  <>
                      <LoaderIcon className="w-4.5 h-4.5 animate-spin" />
                      {t('common.loading')}
                    </> :

                  <>
                      <SendIcon className="w-4.5 h-4.5" />
                      {t('contact.send')}
                    </>
                  }
                </button>
              </form>
            </div>
          </motion.div>

          {/* RIGHT: Contact Info */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-5">

            {/* Contact Cards */}
            <div className="space-y-3">
              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <MapPinIcon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {language === 'uz' ?
                    'Manzil' :
                    language === 'ru' ?
                    'Адрес' :
                    'Address'}
                  </p>
                  <p className="text-sm font-medium text-gray-800">
                    {t('contact.address')}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <PhoneIcon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {language === 'uz' ?
                    'Telefon' :
                    language === 'ru' ?
                    'Телефон' :
                    'Phone'}
                  </p>
                  <a
                    href="tel:+998711234567"
                    className="text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors">

                    {t('contact.phone')}
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <MailIcon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:info@uzmed.uz"
                    className="text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors">

                    {t('contact.emailAddress')}
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <ClockIcon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {language === 'uz' ?
                    'Ish vaqti' :
                    language === 'ru' ?
                    'Рабочее время' :
                    'Working Hours'}
                  </p>
                  <p className="text-sm font-medium text-gray-800">
                    {t('contact.workingHours')}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4">
                {language === 'uz' ?
                'Ijtimoiy tarmoqlar' :
                language === 'ru' ?
                'Социальные сети' :
                'Social Media'}
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://t.me/UzMedResults"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors">

                  <SendIcon className="w-4 h-4 text-blue-500" />
                  Telegram
                </a>
                <a
                  href="https://instagram.com/uzmedresults"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-pink-50 hover:border-pink-200 hover:text-pink-700 transition-colors">

                  <CameraIcon className="w-4 h-4 text-pink-500" />
                  Instagram
                </a>
                <a
                  href="https://facebook.com/uzmedresults"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors">

                  <ThumbsUpIcon className="w-4 h-4 text-blue-600" />
                  Facebook
                </a>
                <a
                  href="https://youtube.com/@uzmedresults"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-red-50 hover:border-red-200 hover:text-red-700 transition-colors">

                  <PlayCircleIcon className="w-4 h-4 text-red-500" />
                  YouTube
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex flex-col items-center justify-center min-h-[180px] relative">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.15'%3E%3Cpath d='M0 0h20v20H0zM20 20h20v20H20z'/%3E%3C/g%3E%3C/svg%3E")`
                  }} />

                <MapIcon className="w-10 h-10 text-gray-400 mb-3 relative z-10" />
                <p className="text-sm font-medium text-gray-600 text-center relative z-10">
                  {t('contact.address')}
                </p>
                <p className="text-xs text-gray-400 mt-1 relative z-10">
                  {language === 'uz' ?
                  'Xarita tez kunda' :
                  language === 'ru' ?
                  'Карта скоро' :
                  'Map coming soon'}
                </p>
              </div>
            </div>

            {/* Support Channels */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4">
                {language === 'uz' ?
                "Qo'shimcha aloqa" :
                language === 'ru' ?
                'Дополнительная связь' :
                'Additional Support'}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <MessageCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-blue-800">
                      {language === 'uz' ?
                      'Online chat' :
                      language === 'ru' ?
                      'Онлайн чат' :
                      'Online Chat'}
                    </p>
                    <p className="text-xs text-blue-600">24/7</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl border border-teal-100">
                  <SmartphoneIcon className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-teal-800">
                      Telegram Bot
                    </p>
                    <p className="text-xs text-teal-600">@UzMedBot</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-100">
                  <HeadphonesIcon className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-purple-800">
                      Call Center
                    </p>
                    <p className="text-xs text-purple-600">
                      {t('contact.phone')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>);

}
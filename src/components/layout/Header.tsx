// import React, { useEffect, useState, useRef } from 'react';
// import { NavLink, Link, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   MenuIcon,
//   XIcon,
//   ChevronDownIcon,
//   GlobeIcon,
//   UserIcon,
//   LogOutIcon,
//   LayoutDashboardIcon,
//   ShieldIcon,
//   StethoscopeIcon,
//   UserCircleIcon } from
// 'lucide-react';
// import { useLanguage } from '../../context/LanguageContext';
// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../data/translations';
// const languages: {
//   code: Language;
//   label: string;
//   flag: string;
// }[] = [
// {
//   code: 'uz',
//   label: "O'zbek",
//   flag: '🇺🇿'
// },
// {
//   code: 'ru',
//   label: 'Русский',
//   flag: '🇷🇺'
// },
// {
//   code: 'en',
//   label: 'English',
//   flag: '🇬🇧'
// }];

// const navItems = [
// {
//   path: '/',
//   labelKey: 'nav.home'
// },
// {
//   path: '/about',
//   labelKey: 'nav.about'
// },
// {
//   path: '/services',
//   labelKey: 'nav.services'
// },
// {
//   path: '/news',
//   labelKey: 'nav.news'
// },
// {
//   path: '/lab-reference',
//   labelKey: 'nav.labReference'
// },
// {
//   path: '/contact',
//   labelKey: 'nav.contact'
// }];

// export function Header() {
//   const { language, setLanguage, t } = useLanguage();
//   const { user, isAuthenticated, logout } = useAuth();
//   const navigate = useNavigate();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [langDropdownOpen, setLangDropdownOpen] = useState(false);
//   const [userDropdownOpen, setUserDropdownOpen] = useState(false);
//   const langRef = useRef<HTMLDivElement>(null);
//   const userRef = useRef<HTMLDivElement>(null);
//   // Close dropdowns on outside click
//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (langRef.current && !langRef.current.contains(e.target as Node)) {
//         setLangDropdownOpen(false);
//       }
//       if (userRef.current && !userRef.current.contains(e.target as Node)) {
//         setUserDropdownOpen(false);
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);
//   const currentLang = languages.find((l) => l.code === language) || languages[0];
//   const handleLogout = () => {
//     logout();
//     setUserDropdownOpen(false);
//     navigate('/');
//   };
//   const roleBadgeColor = {
//     admin: 'bg-red-100 text-red-700',
//     doctor: 'bg-teal-100 text-teal-700',
//     user: 'bg-blue-100 text-blue-700'
//   };
//   return (
//     <>
//       {/* Skip to content */}
//       <a
//         href="#main-content"
//         className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:text-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500">

//         {t('a11y.skipToContent')}
//       </a>

//       <header className="sticky top-0 z-50 w-full border-b border-gray-100 shadow-sm bg-white/95 backdrop-blur-md">
//         {/* Top accent bar */}
//         <div className="w-full h-1 bg-gradient-to-r from-uz-blue via-uz-green to-uz-blue" />

//         <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <Link
//               to="/"
//               className="flex items-center gap-2.5 flex-shrink-0 group"
//               aria-label="UzMed Results - Home">

//               <div className="flex items-center justify-center transition-shadow rounded-lg shadow-md w-9 h-9 bg-navy-800 group-hover:shadow-lg">
//                 <span className="text-lg" role="img" aria-hidden="true">
//                   <img src="/src/assets/Gemini_Generated_Image_z3u2s1z3u2s1z3u2.png" alt="" />
//                 </span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-lg font-bold leading-tight tracking-tight text-navy-800">
//                   UzMed
//                 </span>
//                 <span className="text-[10px] font-medium text-teal-600 uppercase tracking-widest leading-none">
//                   Results
//                 </span>
//               </div>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav
//               className="items-center hidden gap-1 lg:flex"
//               aria-label="Main navigation">

//               {navItems.map((item) =>
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === '/'}
//                 className={({ isActive }) =>
//                 `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-teal-700 bg-teal-50' : 'text-gray-600 hover:text-navy-800 hover:bg-gray-50'}`
//                 }>

//                   {t(item.labelKey)}
//                 </NavLink>
//               )}
//             </nav>

//             {/* Right side */}
//             <div className="flex items-center gap-2">
//               {/* Language Switcher */}
//               <div ref={langRef} className="relative">
//                 <button
//                   onClick={() => setLangDropdownOpen(!langDropdownOpen)}
//                   className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
//                   aria-label={t('a11y.languageSelector')}
//                   aria-expanded={langDropdownOpen}
//                   aria-haspopup="listbox">

//                   <GlobeIcon className="w-4 h-4" />
//                   <span className="hidden sm:inline">
//                     {currentLang.flag} {currentLang.code.toUpperCase()}
//                   </span>
//                   <span className="sm:hidden">{currentLang.flag}</span>
//                   <ChevronDownIcon
//                     className={`w-3.5 h-3.5 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />

//                 </button>

//                 <AnimatePresence>
//                   {langDropdownOpen &&
//                   <motion.div
//                     initial={{
//                       opacity: 0,
//                       y: -8,
//                       scale: 0.95
//                     }}
//                     animate={{
//                       opacity: 1,
//                       y: 0,
//                       scale: 1
//                     }}
//                     exit={{
//                       opacity: 0,
//                       y: -8,
//                       scale: 0.95
//                     }}
//                     transition={{
//                       duration: 0.15
//                     }}
//                     className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
//                     role="listbox"
//                     aria-label={t('a11y.languageSelector')}>

//                       {languages.map((lang) =>
//                     <button
//                       key={lang.code}
//                       onClick={() => {
//                         setLanguage(lang.code);
//                         setLangDropdownOpen(false);
//                       }}
//                       className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition-colors ${language === lang.code ? 'bg-teal-50 text-teal-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
//                       role="option"
//                       aria-selected={language === lang.code}>

//                           <span className="text-base">{lang.flag}</span>
//                           <span>{lang.label}</span>
//                           {language === lang.code &&
//                       <span className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-500" />
//                       }
//                         </button>
//                     )}
//                     </motion.div>
//                   }
//                 </AnimatePresence>
//               </div>

//               {/* Auth Section */}
//               {isAuthenticated && user ?
//               <div ref={userRef} className="relative">
//                   <button
//                   onClick={() => setUserDropdownOpen(!userDropdownOpen)}
//                   className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
//                   aria-label={t('a11y.userMenu')}
//                   aria-expanded={userDropdownOpen}
//                   aria-haspopup="menu">

//                     <div className="flex items-center justify-center w-8 h-8 rounded-full bg-navy-800">
//                       <UserIcon className="w-4 h-4 text-white" />
//                     </div>
//                     <div className="flex-col items-start hidden sm:flex">
//                       <span className="text-sm font-medium leading-tight text-gray-800">
//                         {user.fullName.split(' ')[0]}
//                       </span>
//                       <span
//                       className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none ${roleBadgeColor[user.role]}`}>

//                         {t(`role.${user.role}`)}
//                       </span>
//                     </div>
//                     <ChevronDownIcon
//                     className={`w-3.5 h-3.5 text-gray-400 hidden sm:block transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />

//                   </button>

//                   <AnimatePresence>
//                     {userDropdownOpen &&
//                   <motion.div
//                     initial={{
//                       opacity: 0,
//                       y: -8,
//                       scale: 0.95
//                     }}
//                     animate={{
//                       opacity: 1,
//                       y: 0,
//                       scale: 1
//                     }}
//                     exit={{
//                       opacity: 0,
//                       y: -8,
//                       scale: 0.95
//                     }}
//                     transition={{
//                       duration: 0.15
//                     }}
//                     className="absolute right-0 mt-1.5 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
//                     role="menu">

//                         {/* User info */}
//                         <div className="px-3.5 py-2.5 border-b border-gray-100">
//                           <p className="text-sm font-semibold text-gray-900">
//                             {user.fullName}
//                           </p>
//                           <p className="text-xs text-gray-500 mt-0.5">
//                             {user.email}
//                           </p>
//                         </div>

//                         <div className="py-1">
//                           <Link
//                         to="/dashboard"
//                         onClick={() => setUserDropdownOpen(false)}
//                         className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                         role="menuitem">

//                             <LayoutDashboardIcon className="w-4 h-4 text-gray-400" />
//                             {t('nav.dashboard')}
//                           </Link>

//                           {user.role === 'doctor' &&
//                       <Link
//                         to="/doctor"
//                         onClick={() => setUserDropdownOpen(false)}
//                         className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                         role="menuitem">

//                               <StethoscopeIcon className="w-4 h-4 text-gray-400" />
//                               {t('nav.doctorPanel')}
//                             </Link>
//                       }

//                           {user.role === 'admin' &&
//                       <>
//                               <Link
//                           to="/doctor"
//                           onClick={() => setUserDropdownOpen(false)}
//                           className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                           role="menuitem">

//                                 <StethoscopeIcon className="w-4 h-4 text-gray-400" />
//                                 {t('nav.doctorPanel')}
//                               </Link>
//                               <Link
//                           to="/admin"
//                           onClick={() => setUserDropdownOpen(false)}
//                           className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                           role="menuitem">

//                                 <ShieldIcon className="w-4 h-4 text-gray-400" />
//                                 {t('nav.adminPanel')}
//                               </Link>
//                             </>
//                       }

//                           <Link
//                         to="/dashboard"
//                         onClick={() => setUserDropdownOpen(false)}
//                         className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                         role="menuitem">

//                             <UserCircleIcon className="w-4 h-4 text-gray-400" />
//                             {t('nav.profile')}
//                           </Link>
//                         </div>

//                         <div className="py-1 border-t border-gray-100">
//                           <button
//                         onClick={handleLogout}
//                         className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
//                         role="menuitem">

//                             <LogOutIcon className="w-4 h-4" />
//                             {t('nav.logout')}
//                           </button>
//                         </div>
//                       </motion.div>
//                   }
//                   </AnimatePresence>
//                 </div> :

//               <div className="flex items-center gap-2">
//                   <Link
//                   to="/login"
//                   className="items-center hidden px-4 py-2 text-sm font-medium transition-colors rounded-lg sm:inline-flex text-navy-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1">

//                     {t('nav.login')}
//                   </Link>
//                   <Link
//                   to="/register"
//                   className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white transition-colors bg-teal-600 rounded-lg shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1">

//                     {t('nav.register')}
//                   </Link>
//                 </div>
//               }

//               {/* Mobile menu button */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="p-2 text-gray-600 transition-colors rounded-lg lg:hidden hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
//                 aria-label={
//                 mobileMenuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')
//                 }
//                 aria-expanded={mobileMenuOpen}>

//                 {mobileMenuOpen ?
//                 <XIcon className="w-5 h-5" /> :

//                 <MenuIcon className="w-5 h-5" />
//                 }
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {mobileMenuOpen &&
//           <motion.div
//             initial={{
//               height: 0,
//               opacity: 0
//             }}
//             animate={{
//               height: 'auto',
//               opacity: 1
//             }}
//             exit={{
//               height: 0,
//               opacity: 0
//             }}
//             transition={{
//               duration: 0.25,
//               ease: 'easeInOut'
//             }}
//             className="overflow-hidden bg-white border-t border-gray-100 lg:hidden">

//               <nav
//               className="px-4 py-3 space-y-1"
//               aria-label="Mobile navigation">

//                 {navItems.map((item) =>
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === '/'}
//                 onClick={() => setMobileMenuOpen(false)}
//                 className={({ isActive }) =>
//                 `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-teal-700 bg-teal-50' : 'text-gray-600 hover:bg-gray-50'}`
//                 }>

//                     {t(item.labelKey)}
//                   </NavLink>
//               )}

//                 {!isAuthenticated &&
//               <div className="pt-2 mt-2 space-y-1 border-t border-gray-100">
//                     <Link
//                   to="/login"
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">

//                       {t('nav.login')}
//                     </Link>
//                     <Link
//                   to="/register"
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-teal-600 text-center">

//                       {t('nav.register')}
//                     </Link>
//                   </div>
//               }
//               </nav>
//             </motion.div>
//           }
//         </AnimatePresence>
//       </header>
//     </>);

// }



     



import React, { useEffect, useState, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MenuIcon,
  XIcon,
  ChevronDownIcon,
  GlobeIcon,
  UserIcon,
  LogOutIcon,
  LayoutDashboardIcon,
  ShieldIcon,
  StethoscopeIcon,
  UserCircleIcon
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { Language } from '../../data/translations';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
];

const navItems = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/about', labelKey: 'nav.about' },
  { path: '/services', labelKey: 'nav.services' },
  { path: '/news', labelKey: 'nav.news' },
  { path: '/lab-reference', labelKey: 'nav.labReference' },
  { path: '/contact', labelKey: 'nav.contact' },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const roleBadgeColor = {
    admin: 'bg-red-100 text-red-700',
    doctor: 'bg-teal-100 text-teal-700',
    user: 'bg-blue-100 text-blue-700',
  };

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:text-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
      >
        {t('a11y.skipToContent')}
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-gray-100 shadow-sm bg-white/95 backdrop-blur-md">
        {/* Top accent bar */}
        <div className="w-full h-1 bg-gradient-to-r from-uz-blue via-uz-green to-uz-blue" />

        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 flex-shrink-0 group"
              aria-label="UzMed Results - Home"
            >
              <div className="flex items-center justify-center transition-shadow rounded-lg shadow-md w-9 h-9 bg-navy-800 group-hover:shadow-lg">
                <span className="text-lg" role="img" aria-hidden="true">
                  <img src="/src/assets/Gemini_Generated_Image_z3u2s1z3u2s1z3u2.png" alt="" />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight tracking-tight text-navy-800">
                  UzMed
                </span>
                <span className="text-[10px] font-medium text-teal-600 uppercase tracking-widest leading-none">
                  Results
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="items-center hidden gap-1 lg:flex" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-teal-700 bg-teal-50'
                        : 'text-gray-600 hover:text-navy-800 hover:bg-gray-50'
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <div ref={langRef} className="relative">
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                  aria-label={t('a11y.languageSelector')}
                  aria-expanded={langDropdownOpen}
                  aria-haspopup="listbox"
                >
                  <GlobeIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {currentLang.flag} {currentLang.code.toUpperCase()}
                  </span>
                  <span className="sm:hidden">{currentLang.flag}</span>
                  <ChevronDownIcon
                    className={`w-3.5 h-3.5 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {langDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
                      role="listbox"
                      aria-label={t('a11y.languageSelector')}
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition-colors ${
                            language === lang.code
                              ? 'bg-teal-50 text-teal-700 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                          role="option"
                          aria-selected={language === lang.code}
                        >
                          <span className="text-base">{lang.flag}</span>
                          <span>{lang.label}</span>
                          {language === lang.code && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-500" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Auth Section */}
              {isAuthenticated && user ? (
                <div ref={userRef} className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                    aria-label={t('a11y.userMenu')}
                    aria-expanded={userDropdownOpen}
                    aria-haspopup="menu"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-navy-800">
                      <UserIcon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-col items-start hidden sm:flex">
                      <span className="text-sm font-medium leading-tight text-gray-800">{user.fullName.split(' ')[0]}</span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none ${
                          roleBadgeColor[user.role]
                        }`}
                      >
                        {t(`role.${user.role}`)}
                      </span>
                    </div>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 text-gray-400 hidden sm:block transition-transform ${
                        userDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-1.5 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
                        role="menu"
                      >
                        {/* User info */}
                        <div className="px-3.5 py-2.5 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-900">{user.fullName}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
                        </div>

                        <div className="py-1">
                          <Link
                            to="/dashboard"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                          >
                            <LayoutDashboardIcon className="w-4 h-4 text-gray-400" />
                            {t('nav.dashboard')}
                          </Link>

                          {user.role === 'doctor' && (
                            <Link
                              to="/doctor"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                              role="menuitem"
                            >
                              <StethoscopeIcon className="w-4 h-4 text-gray-400" />
                              {t('nav.doctorPanel')}
                            </Link>
                          )}

                          {user.role === 'admin' && (
                            <>
                              <Link
                                to="/doctor"
                                onClick={() => setUserDropdownOpen(false)}
                                className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                role="menuitem"
                              >
                                <StethoscopeIcon className="w-4 h-4 text-gray-400" />
                                {t('nav.doctorPanel')}
                              </Link>
                              <Link
                                to="/admin"
                                onClick={() => setUserDropdownOpen(false)}
                                className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                role="menuitem"
                              >
                                <ShieldIcon className="w-4 h-4 text-gray-400" />
                                {t('nav.adminPanel')}
                              </Link>
                            </>
                          )}

                          <Link
                            to="/dashboard"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                          >
                            <UserCircleIcon className="w-4 h-4 text-gray-400" />
                            {t('nav.profile')}
                          </Link>
                        </div>

                        <div className="py-1 border-t border-gray-100">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                            role="menuitem"
                          >
                            <LogOutIcon className="w-4 h-4" />
                            {t('nav.logout')}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="items-center hidden px-4 py-2 text-sm font-medium transition-colors rounded-lg sm:inline-flex text-navy-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white transition-colors bg-teal-600 rounded-lg shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-600 transition-colors rounded-lg lg:hidden hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                aria-label={mobileMenuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden bg-white border-t border-gray-100 lg:hidden"
            >
              <nav className="px-4 py-3 space-y-1" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive ? 'text-teal-700 bg-teal-50' : 'text-gray-600 hover:bg-gray-50'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                ))}

                {!isAuthenticated && (
                  <div className="pt-2 mt-2 space-y-1 border-t border-gray-100">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-teal-600 text-center"
                    >
                      {t('nav.register')}
                    </Link>
                  </div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
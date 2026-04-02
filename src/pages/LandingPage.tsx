

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// interface LandingPageProps {
//   onClose?: () => void;
// }

// export const LandingPage: React.FC<LandingPageProps> = ({ onClose }) => {
//   const navigate = useNavigate();
//   const [lang, setLang] = useState<'uz' | 'ru' | 'en'>('uz');
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [bgIndex, setBgIndex] = useState(0);
//   const [showContent, setShowContent] = useState(false);

//   const backgroundImages = [
//     '/src/assets/bhb-bg.png',
//     '/src/assets/lagatip.png',
//     '/src/assets/yuqoritun.png',
//     '/src/assets/yuqorikun.png',
//     '/src/assets/bhb.png',
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prev) => (prev + 1) % backgroundImages.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => setShowContent(true), 1200); 
//     return () => clearTimeout(timer);
//   }, []);

//   const labelsFlag = {
//     uz: { label: "O‘zbek", flag: "🇺🇿" },
//     ru: { label: "Русский", flag: "🇷🇺" },
//     en: { label: "English", flag: "🇬🇧" },
//   };

//   const labels = {
//     uz: { login: 'Kirish', register: 'Roʻyxatdan oʻtish', welcome: 'Shifoxonamizga xush kelibsiz!', subtitle: 'Sog‘ligingiz biz uchun muhim. Biz bilan xavfsiz va qulay tashrif!' },
//     ru: { login: 'Вход', register: 'Регистрация', welcome: 'Добро пожаловать в нашу больницу!', subtitle: 'Ваше здоровье важно для нас. С нами безопасно и удобно!' },
//     en: { login: 'Login', register: 'Register', welcome: 'Welcome to Our Hospital!', subtitle: 'Your health is important to us. Safe and comfortable visit with us!' },
//   };

//   const handleEnter = (path: string) => {
//     navigate(path);
//     onClose && onClose();
//   };

//   return (
//     <div className="relative flex flex-col w-full h-screen overflow-hidden">
//       {/* Orqa fon rasmlari */}
//       {backgroundImages.map((img, index) => (
//         <div
//           key={index}
//           className={`absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
//             index === bgIndex ? 'opacity-100' : 'opacity-0'
//           }`}
//           style={{ backgroundImage: `url(${img})` }}
//         ></div>
//       ))}

//       {/* Gradient overlay */}
//       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-500/30 via-teal-500/30 to-teal-600/30"></div>

//       {/* Logo */}
//       <div className="absolute top-4 left-4">
//         <div className="relative flex items-center justify-center w-20 h-20 rounded-full shadow-xl">
//           <img
//             src="/src/assets/Gemini_Generated_Image_z3u2s1z3u2s1z3u2.png"
//             alt="Logo"
//             className="object-cover w-16 h-16 rounded-full animate-pulse"
//           />
//           <span className="absolute w-full h-full bg-white rounded-full opacity-20 blur-xl animate-pulse"></span>
//         </div>
//       </div>

//       {/* Til tanlash */}
//       <div className="absolute top-4 right-4">
//         <div className="relative">
//           <button
//             onClick={() => setDropdownOpen(!dropdownOpen)}
//             className="flex items-center gap-2 px-3 py-1 font-medium text-gray-800 transition duration-300 transform rounded-full shadow-md bg-gray-500/30 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white animate-pulse"
//           >
//             <span className="text-lg">{labelsFlag[lang].flag}</span>
//             <span>{lang.toUpperCase()}</span>
//           </button>

//           {dropdownOpen && (
//             <div className="absolute right-0 z-50 mt-2 bg-white rounded-lg shadow-lg w-36">
//               {(['uz', 'ru', 'en'] as const).map((code) => (
//                 <button
//                   key={code}
//                   onClick={() => {
//                     setLang(code);
//                     setDropdownOpen(false);
//                   }}
//                   className="flex items-center w-full gap-2 px-3 py-2 text-left rounded-md hover:bg-gray-100"
//                 >
//                   <span className="text-lg">{labelsFlag[code].flag}</span>
//                   <span>{labelsFlag[code].label}</span>
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* O‘rtada matn va tugmalar */}
//       <div
//         className={`absolute inset-0 flex flex-col items-center justify-center z-10 transition-all duration-1000 ${
//           showContent ? 'opacity-100' : 'opacity-0'
//         }`}
//       >
//         <h1 className="px-4 text-4xl font-bold text-center text-teal-500 drop-shadow-lg animate-bounce-slow">
//           {labels[lang].welcome}
//         </h1>
//         <p className="px-6 mt-2 text-lg text-center text-teal-200 drop-shadow-md animate-bounce-slower">
//           {labels[lang].subtitle}
//         </p>
//         <div className="flex mt-6 space-x-6">
//           <button
//             onClick={() => handleEnter('/login')}
//             className="px-8 py-3 font-semibold text-teal-600 transition bg-white rounded-lg shadow-md hover:bg-gray-100 animate-bounce-slower"
//           >
//             {labels[lang].login}
//           </button>
//           <button
//             onClick={() => handleEnter('/register')}
//             className="px-8 py-3 font-semibold text-white transition delay-200 bg-teal-700 rounded-lg shadow-md hover:bg-teal-800 animate-bounce-slower"
//           >
//             {labels[lang].register}
//           </button>
//         </div>
//       </div>

//       {/* Tailwind custom animation */}
//       <style>{`
//         @keyframes bounce-slow {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
//         .animate-bounce-slow {
//           animation: bounce-slow 3s ease-in-out infinite;
//         }
//         @keyframes bounce-slower {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-6px); }
//         }
//         .animate-bounce-slower {
//           animation: bounce-slower 4s ease-in-out infinite;
//         }
//       `}</style>
//     </div>
//   );
// };






import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface LandingPageProps {
  onClose?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onClose }) => {
  const navigate = useNavigate();
  const [lang, setLang] = useState<'uz' | 'ru' | 'en'>('uz');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  const [showContent, setShowContent] = useState(false);

  const backgroundImages = [
    '/src/assets/bhb-bg.png',
    '/src/assets/lagatip.png',
    '/src/assets/yuqoritun.png',
    '/src/assets/yuqorikun.png',
    '/src/assets/bhb.png',
  ];

  // Rasmlarni ketma-ket almashtirish
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Matn va tugmalarni sekin chiqish animatsiyasi
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1200); 
    return () => clearTimeout(timer);
  }, []);

  // Til va flag ma'lumotlari
  const labelsFlag = {
    uz: { label: "O‘zbek", flag: "🇺🇿" },
    ru: { label: "Русский", flag: "🇷🇺" },
    en: { label: "English", flag: "🇬🇧" },
  };

  const labels = {
    uz: {
      login: 'Kirish',
      register: 'Roʻyxatdan oʻtish',
      welcome: 'Shifoxonamizga xush kelibsiz!',
      subtitle: 'Sog‘ligingiz biz uchun muhim. Biz bilan xavfsiz va qulay tashrif!',
    },
    ru: {
      login: 'Вход',
      register: 'Регистрация',
      welcome: 'Добро пожаловать в нашу больницу!',
      subtitle: 'Ваше здоровье важно для нас. С нами безопасно и удобно!',
    },
    en: {
      login: 'Login',
      register: 'Register',
      welcome: 'Welcome to Our Hospital!',
      subtitle: 'Your health is important to us. Safe and comfortable visit with us!',
    },
  };

  const handleEnter = (path: string) => {
    navigate(path);
    onClose && onClose();
  };

  return (
    <div className="relative flex flex-col w-full h-screen overflow-hidden">
      {/* Orqa fon rasmlari */}
      {backgroundImages.map((img, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
            index === bgIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-500/30 via-teal-500/30 to-teal-600/30"></div>

      {/* Logo - chap yuqori burchak, aylana, nur effekti */}
      <div className="absolute top-4 left-4">
        <div className="relative flex items-center justify-center w-20 h-20 rounded-full shadow-xl">
          <img
            src="/src/assets/Gemini_Generated_Image_z3u2s1z3u2s1z3u2.png"
            alt="Logo"
            className="object-cover w-16 h-16 rounded-full animate-pulse"
          />
          <span className="absolute w-full h-full bg-white rounded-full opacity-20 blur-xl animate-pulse"></span>
        </div>
      </div>

      {/* Til tanlash - o'ng yuqori burchak */}
      <div className="absolute top-4 right-4">
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-1 font-medium text-gray-800 transition duration-300 transform rounded-full shadow-md bg-gray-500/30 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white animate-pulse"
          >
            <span className="text-lg">{labelsFlag[lang].flag}</span>
            <span>{lang.toUpperCase()}</span>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 z-50 mt-2 bg-white rounded-lg shadow-lg w-36">
              {(['uz', 'ru', 'en'] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setLang(code);
                    setDropdownOpen(false);
                  }}
                  className="flex items-center w-full gap-2 px-3 py-2 text-left rounded-md hover:bg-gray-100"
                >
                  <span className="text-lg">{labelsFlag[code].flag}</span>
                  <span>{labelsFlag[code].label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* O‘rtada matn va tugmalar */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center z-10 transition-all duration-1000 ${
          showContent ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Matn va tugmalar ortidagi shaffof qoraytiruvchi fon */}
        <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

        {/* Matn va tugmalar */}
        <div className="relative flex flex-col items-center justify-center px-4 space-y-4">
          <h1 className="text-4xl font-bold text-center text-teal-500 drop-shadow-lg animate-bounce-slow">
            {labels[lang].welcome}
          </h1>
          <p className="mt-2 text-lg text-center text-teal-200 drop-shadow-md animate-bounce-slower">
            {labels[lang].subtitle}
          </p>
          <div className="flex mt-6 space-x-6">
            <button
              onClick={() => handleEnter('/login')}
              className="px-8 py-3 font-semibold text-teal-600 transition bg-white rounded-lg shadow-md hover:bg-gray-100 animate-bounce-slower"
            >
              {labels[lang].login}
            </button>
            <button
              onClick={() => handleEnter('/register')}
              className="px-8 py-3 font-semibold text-white transition delay-200 bg-teal-700 rounded-lg shadow-md hover:bg-teal-800 animate-bounce-slower"
            >
              {labels[lang].register}
            </button>
          </div>
        </div>
      </div>

      {/* Tailwind custom animations */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        @keyframes bounce-slower {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-bounce-slower {
          animation: bounce-slower 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
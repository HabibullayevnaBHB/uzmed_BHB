export type Language = 'uz' | 'ru' | 'en';

export type TranslationKey = keyof typeof translations.uz;

export const translations = {
  uz: {
    // Navigation
    'nav.home': 'Bosh sahifa',
    'nav.about': 'Portal haqida',
    'nav.services': 'Xizmatlar',
    'nav.news': 'Yangiliklar',
    'nav.labReference': "Laboratoriya ma'lumotnomasi",
    'nav.contact': 'Aloqa',
    'nav.login': 'Kirish',
    'nav.register': "Ro'yxatdan o'tish",
    'nav.dashboard': 'Shaxsiy kabinet',
    'nav.doctorPanel': 'Shifokor paneli',
    'nav.adminPanel': 'Admin panel',
    'nav.profile': 'Profil',
    'nav.logout': 'Chiqish',
    'nav.menu': 'Menyu',

    // Roles
    'role.user': 'Foydalanuvchi',
    'role.doctor': 'Shifokor',
    'role.admin': 'Administrator',

    // Home - Hero
    'hero.title': 'Laboratoriya natijalaringizni onlayn tekshiring',
    'hero.subtitle':
    'Xavfsiz, tez va ishonchli — tibbiy tahlil natijalaringizga istalgan joydan kiring',
    'hero.searchPlaceholder': 'Analiz kodini kiriting...',
    'hero.searchButton': 'Tekshirish',
    'hero.searchHint': 'Masalan: UZM-2026-001234',

    // Home - Stats
    'stats.dailyTests': 'Kunlik testlar',
    'stats.totalUsers': 'Jami foydalanuvchilar',
    'stats.laboratories': 'Laboratoriyalar',
    'stats.regions': 'Viloyatlar',

    // Home - Services
    'services.title': 'Bizning xizmatlar',
    'services.subtitle':
    "Zamonaviy laboratoriya xizmatlari bilan sog'ligingizni nazorat qiling",
    'services.bloodTest': 'Qon tahlili',
    'services.bloodTestDesc':
    "Umumiy qon tahlili, qon guruhi va boshqa ko'rsatkichlar",
    'services.pcr': 'PCR test',
    'services.pcrDesc':
    'Infeksion kasalliklarni aniqlash uchun molekulyar diagnostika',
    'services.hormonal': 'Gormonal test',
    'services.hormonalDesc': 'Gormonlar darajasini tekshirish va baholash',
    'services.biochemical': 'Biokimyoviy analiz',
    'services.biochemicalDesc':
    'Jigar, buyrak va boshqa organlar funktsiyasini tekshirish',
    'services.genetic': 'Genetik tekshiruv',
    'services.geneticDesc':
    'Irsiy kasalliklar va genetik xavf omillarini aniqlash',
    'services.covid': 'COVID / Virus testlar',
    'services.covidDesc': 'COVID-19 va boshqa virusli infeksiyalarni aniqlash',
    'services.preventive': 'Profilaktik paketlar',
    'services.preventiveDesc': "Kompleks sog'liqni tekshirish dasturlari",
    'services.learnMore': 'Batafsil',

    // Home - How it works
    'howItWorks.title': 'Qanday ishlaydi?',
    'howItWorks.subtitle': 'Uch oddiy qadamda natijalaringizni oling',
    'howItWorks.step1Title': "Ro'yxatdan o'ting",
    'howItWorks.step1Desc':
    "Tizimda ro'yxatdan o'ting yoki mavjud hisobingiz bilan kiring",
    'howItWorks.step2Title': 'Tahlil topshiring',
    'howItWorks.step2Desc':
    'Yaqin laboratoriyada tahlil topshiring va natijani kuting',
    'howItWorks.step3Title': "Natijani ko'ring",
    'howItWorks.step3Desc':
    "Natijalaringizni onlayn ko'ring, PDF yuklab oling yoki shifokorga yuboring",

    // Home - News
    'news.title': "So'nggi yangiliklar",
    'news.subtitle': "Sog'liqni saqlash sohasidagi eng so'nggi ma'lumotlar",
    'news.viewAll': 'Barcha yangiliklar',
    'news.readMore': "Batafsil o'qish",
    'news.category.health': "Sog'liq",
    'news.category.statistics': 'Statistika',
    'news.category.announcement': "E'lon",
    'news.category.research': 'Tadqiqot',

    // Home - FAQ
    'faq.title': "Ko'p beriladigan savollar",
    'faq.subtitle': "Eng ko'p so'raladigan savollarga javoblar",
    'faq.searchPlaceholder': 'Savollarni qidiring...',

    // Home - CTA
    'cta.title': "Hoziroq ro'yxatdan o'ting",
    'cta.subtitle':
    "Laboratoriya natijalaringizga tez va xavfsiz kirish imkoniyatiga ega bo'ling",
    'cta.button': "Bepul ro'yxatdan o'tish",

    // Auth
    'auth.loginTitle': 'Tizimga kirish',
    'auth.registerTitle': "Ro'yxatdan o'tish",
    'auth.email': 'Elektron pochta',
    'auth.password': 'Parol',
    'auth.confirmPassword': 'Parolni tasdiqlang',
    'auth.fullName': "To'liq ism",
    'auth.phone': 'Telefon raqam',
    'auth.loginButton': 'Kirish',
    'auth.registerButton': "Ro'yxatdan o'tish",
    'auth.forgotPassword': 'Parolni unutdingizmi?',
    'auth.noAccount': "Hisobingiz yo'qmi?",
    'auth.hasAccount': 'Hisobingiz bormi?',
    'auth.orLoginWith': 'Yoki quyidagi orqali kiring',
    'auth.google': 'Google',
    'auth.oneId': 'OneID',
    'auth.idCard': 'ID karta',
    'auth.sms': 'SMS orqali',
    'auth.invalidCredentials': "Noto'g'ri email yoki parol",
    'auth.loginSuccess': 'Muvaffaqiyatli kirdingiz',
    'auth.logoutSuccess': 'Muvaffaqiyatli chiqdingiz',

    // Dashboard
    'dashboard.title': 'Shaxsiy kabinet',
    'dashboard.myResults': 'Mening natijalarim',
    'dashboard.history': 'Analiz tarixi',
    'dashboard.downloadPdf': 'PDF yuklab olish',
    'dashboard.doctorConclusion': 'Shifokor xulosasi',
    'dashboard.askDoctor': 'Shifokorga savol',
    'dashboard.feedback': 'Fikr bildirish',
    'dashboard.noResults': "Hozircha natijalar yo'q",

    // Doctor Panel
    'doctor.title': 'Shifokor paneli',
    'doctor.patients': 'Bemorlar',
    'doctor.addAnalysis': "Analiz qo'shish",
    'doctor.writeConclusion': 'Xulosa yozish',
    'doctor.statistics': 'Statistika',
    'doctor.generatePdf': 'PDF generatsiya',
    'doctor.labConfirmation': 'Laboratoriya tasdiqlash',

    // Admin Panel
    'admin.title': 'Admin panel',
    'admin.users': 'Foydalanuvchilar',
    'admin.roles': 'Rollar',
    'admin.laboratories': 'Laboratoriyalar',
    'admin.statistics': 'Statistika',
    'admin.auditLog': 'Audit log',
    'admin.monitoring': 'Server monitoring',

    // Lab Reference
    'labRef.title': "Laboratoriya ma'lumotnomasi",
    'labRef.bloodNorms': 'Qon normasi jadvali',
    'labRef.vitaminNorms': 'Vitamin normasi',
    'labRef.hormoneNorms': 'Gormonlar normasi',
    'labRef.male': 'Erkaklar',
    'labRef.female': 'Ayollar',
    'labRef.children': 'Bolalar',
    'labRef.glossary': "Tibbiy tushunchalar lug'ati",
    'labRef.deviationExplanation': 'Normadan chetga chiqish izohi',

    // Contact
    'contact.title': "Biz bilan bog'laning",
    'contact.subtitle': "Savollaringiz bormi? Biz bilan bog'laning",
    'contact.name': 'Ismingiz',
    'contact.email': 'Elektron pochta',
    'contact.subject': 'Mavzu',
    'contact.message': 'Xabar',
    'contact.send': 'Yuborish',
    'contact.address': "Termiz shahar TERDU",
    'contact.phone': '+998 97 936 60 04',
    'contact.emailAddress': 'info@uzmed.uz',
    'contact.workingHours': 'Ish vaqti: Dush-Jum 9:00 - 18:00',

    // Footer
    'footer.about':
    "UzMed Results — O'zbekiston Respublikasi Sog'liqni saqlash vazirligi tomonidan qo'llab-quvvatlanadigan laboratoriya natijalarini onlayn ko'rish tizimi.",
    'footer.quickLinks': 'Tezkor havolalar',
    'footer.services': 'Xizmatlar',
    'footer.contactInfo': "Aloqa ma'lumotlari",
    'footer.copyright': '© 2026 UzMed Results. Barcha huquqlar himoyalangan.',
    'footer.privacy': 'Maxfiylik siyosati',
    'footer.terms': 'Foydalanish shartlari',
    'footer.govSeal': "O'zbekiston Respublikasi Sog'liqni saqlash vazirligi",

    // Common
    'common.loading': 'Yuklanmoqda...',
    'common.error': 'Xatolik yuz berdi',
    'common.success': 'Muvaffaqiyatli',
    'common.cancel': 'Bekor qilish',
    'common.save': 'Saqlash',
    'common.delete': "O'chirish",
    'common.edit': 'Tahrirlash',
    'common.search': 'Qidirish',
    'common.filter': 'Filtr',
    'common.date': 'Sana',
    'common.status': 'Holat',
    'common.actions': 'Amallar',
    'common.normal': 'Normal',
    'common.high': 'Yuqori',
    'common.low': 'Past',
    'common.pending': 'Kutilmoqda',
    'common.completed': 'Bajarildi',
    'common.viewAll': "Barchasini ko'rish",
    'common.backToHome': 'Bosh sahifaga qaytish',
    'common.comingSoon': 'Tez kunda',
    'common.pageComingSoon': 'Bu sahifa tez kunda ishga tushiriladi',

    // Accessibility
    'a11y.skipToContent': "Asosiy kontentga o'tish",
    'a11y.openMenu': 'Menyuni ochish',
    'a11y.closeMenu': 'Menyuni yopish',
    'a11y.languageSelector': 'Tilni tanlash',
    'a11y.userMenu': 'Foydalanuvchi menyusi'
  },

  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.about': 'О портале',
    'nav.services': 'Услуги',
    'nav.news': 'Новости',
    'nav.labReference': 'Лабораторный справочник',
    'nav.contact': 'Контакты',
    'nav.login': 'Войти',
    'nav.register': 'Регистрация',
    'nav.dashboard': 'Личный кабинет',
    'nav.doctorPanel': 'Панель врача',
    'nav.adminPanel': 'Админ панель',
    'nav.profile': 'Профиль',
    'nav.logout': 'Выйти',
    'nav.menu': 'Меню',

    // Roles
    'role.user': 'Пользователь',
    'role.doctor': 'Врач',
    'role.admin': 'Администратор',

    // Home - Hero
    'hero.title': 'Проверьте результаты анализов онлайн',
    'hero.subtitle':
    'Безопасно, быстро и надёжно — получите доступ к результатам анализов из любой точки',
    'hero.searchPlaceholder': 'Введите код анализа...',
    'hero.searchButton': 'Проверить',
    'hero.searchHint': 'Например: UZM-2026-001234',

    // Home - Stats
    'stats.dailyTests': 'Ежедневных тестов',
    'stats.totalUsers': 'Всего пользователей',
    'stats.laboratories': 'Лаборатории',
    'stats.regions': 'Регионы',

    // Home - Services
    'services.title': 'Наши услуги',
    'services.subtitle':
    'Контролируйте своё здоровье с помощью современных лабораторных услуг',
    'services.bloodTest': 'Анализ крови',
    'services.bloodTestDesc':
    'Общий анализ крови, группа крови и другие показатели',
    'services.pcr': 'ПЦР тест',
    'services.pcrDesc':
    'Молекулярная диагностика для выявления инфекционных заболеваний',
    'services.hormonal': 'Гормональный тест',
    'services.hormonalDesc': 'Проверка и оценка уровня гормонов',
    'services.biochemical': 'Биохимический анализ',
    'services.biochemicalDesc':
    'Проверка функции печени, почек и других органов',
    'services.genetic': 'Генетическое исследование',
    'services.geneticDesc':
    'Выявление наследственных заболеваний и генетических факторов риска',
    'services.covid': 'COVID / Вирусные тесты',
    'services.covidDesc': 'Выявление COVID-19 и других вирусных инфекций',
    'services.preventive': 'Профилактические пакеты',
    'services.preventiveDesc': 'Комплексные программы проверки здоровья',
    'services.learnMore': 'Подробнее',

    // Home - How it works
    'howItWorks.title': 'Как это работает?',
    'howItWorks.subtitle': 'Получите результаты за три простых шага',
    'howItWorks.step1Title': 'Зарегистрируйтесь',
    'howItWorks.step1Desc':
    'Зарегистрируйтесь в системе или войдите в существующий аккаунт',
    'howItWorks.step2Title': 'Сдайте анализы',
    'howItWorks.step2Desc':
    'Сдайте анализы в ближайшей лаборатории и ожидайте результат',
    'howItWorks.step3Title': 'Просмотрите результат',
    'howItWorks.step3Desc':
    'Просмотрите результаты онлайн, скачайте PDF или отправьте врачу',

    // Home - News
    'news.title': 'Последние новости',
    'news.subtitle': 'Актуальная информация в сфере здравоохранения',
    'news.viewAll': 'Все новости',
    'news.readMore': 'Читать далее',
    'news.category.health': 'Здоровье',
    'news.category.statistics': 'Статистика',
    'news.category.announcement': 'Объявление',
    'news.category.research': 'Исследование',

    // Home - FAQ
    'faq.title': 'Часто задаваемые вопросы',
    'faq.subtitle': 'Ответы на самые популярные вопросы',
    'faq.searchPlaceholder': 'Поиск вопросов...',

    // Home - CTA
    'cta.title': 'Зарегистрируйтесь сейчас',
    'cta.subtitle':
    'Получите быстрый и безопасный доступ к результатам анализов',
    'cta.button': 'Бесплатная регистрация',

    // Auth
    'auth.loginTitle': 'Вход в систему',
    'auth.registerTitle': 'Регистрация',
    'auth.email': 'Электронная почта',
    'auth.password': 'Пароль',
    'auth.confirmPassword': 'Подтвердите пароль',
    'auth.fullName': 'Полное имя',
    'auth.phone': 'Номер телефона',
    'auth.loginButton': 'Войти',
    'auth.registerButton': 'Зарегистрироваться',
    'auth.forgotPassword': 'Забыли пароль?',
    'auth.noAccount': 'Нет аккаунта?',
    'auth.hasAccount': 'Уже есть аккаунт?',
    'auth.orLoginWith': 'Или войдите через',
    'auth.google': 'Google',
    'auth.oneId': 'OneID',
    'auth.idCard': 'ID карта',
    'auth.sms': 'Через SMS',
    'auth.invalidCredentials': 'Неверный email или пароль',
    'auth.loginSuccess': 'Вы успешно вошли',
    'auth.logoutSuccess': 'Вы успешно вышли',

    // Dashboard
    'dashboard.title': 'Личный кабинет',
    'dashboard.myResults': 'Мои результаты',
    'dashboard.history': 'История анализов',
    'dashboard.downloadPdf': 'Скачать PDF',
    'dashboard.doctorConclusion': 'Заключение врача',
    'dashboard.askDoctor': 'Задать вопрос врачу',
    'dashboard.feedback': 'Оставить отзыв',
    'dashboard.noResults': 'Результатов пока нет',

    // Doctor Panel
    'doctor.title': 'Панель врача',
    'doctor.patients': 'Пациенты',
    'doctor.addAnalysis': 'Добавить анализ',
    'doctor.writeConclusion': 'Написать заключение',
    'doctor.statistics': 'Статистика',
    'doctor.generatePdf': 'Генерация PDF',
    'doctor.labConfirmation': 'Подтверждение лаборатории',

    // Admin Panel
    'admin.title': 'Админ панель',
    'admin.users': 'Пользователи',
    'admin.roles': 'Роли',
    'admin.laboratories': 'Лаборатории',
    'admin.statistics': 'Статистика',
    'admin.auditLog': 'Журнал аудита',
    'admin.monitoring': 'Мониторинг сервера',

    // Lab Reference
    'labRef.title': 'Лабораторный справочник',
    'labRef.bloodNorms': 'Таблица норм крови',
    'labRef.vitaminNorms': 'Нормы витаминов',
    'labRef.hormoneNorms': 'Нормы гормонов',
    'labRef.male': 'Мужчины',
    'labRef.female': 'Женщины',
    'labRef.children': 'Дети',
    'labRef.glossary': 'Словарь медицинских терминов',
    'labRef.deviationExplanation': 'Объяснение отклонений от нормы',

    // Contact
    'contact.title': 'Свяжитесь с нами',
    'contact.subtitle': 'Есть вопросы? Свяжитесь с нами',
    'contact.name': 'Ваше имя',
    'contact.email': 'Электронная почта',
    'contact.subject': 'Тема',
    'contact.message': 'Сообщение',
    'contact.send': 'Отправить',
    'contact.address': 'Термез Сити ТЕРДУ',
    'contact.phone': '+998 97 936 60 04',
    'contact.emailAddress': 'info@uzmed.uz',
    'contact.workingHours': 'Рабочее время: Пн-Пт 9:00 - 18:00',

    // Footer
    'footer.about':
    'UzMed Results — система онлайн-просмотра лабораторных результатов, поддерживаемая Министерством здравоохранения Республики Узбекистан.',
    'footer.quickLinks': 'Быстрые ссылки',
    'footer.services': 'Услуги',
    'footer.contactInfo': 'Контактная информация',
    'footer.copyright': '© 2026 UzMed Results. Все права защищены.',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия использования',
    'footer.govSeal': 'Министерство здравоохранения Республики Узбекистан',

    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Произошла ошибка',
    'common.success': 'Успешно',
    'common.cancel': 'Отмена',
    'common.save': 'Сохранить',
    'common.delete': 'Удалить',
    'common.edit': 'Редактировать',
    'common.search': 'Поиск',
    'common.filter': 'Фильтр',
    'common.date': 'Дата',
    'common.status': 'Статус',
    'common.actions': 'Действия',
    'common.normal': 'Нормальный',
    'common.high': 'Высокий',
    'common.low': 'Низкий',
    'common.pending': 'Ожидание',
    'common.completed': 'Завершено',
    'common.viewAll': 'Смотреть все',
    'common.backToHome': 'Вернуться на главную',
    'common.comingSoon': 'Скоро',
    'common.pageComingSoon': 'Эта страница скоро будет запущена',

    // Accessibility
    'a11y.skipToContent': 'Перейти к основному содержимому',
    'a11y.openMenu': 'Открыть меню',
    'a11y.closeMenu': 'Закрыть меню',
    'a11y.languageSelector': 'Выбор языка',
    'a11y.userMenu': 'Меню пользователя'
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.news': 'News',
    'nav.labReference': 'Lab Reference',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.dashboard': 'Dashboard',
    'nav.doctorPanel': 'Doctor Panel',
    'nav.adminPanel': 'Admin Panel',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'nav.menu': 'Menu',

    // Roles
    'role.user': 'User',
    'role.doctor': 'Doctor',
    'role.admin': 'Administrator',

    // Home - Hero
    'hero.title': 'Check Your Lab Results Online',
    'hero.subtitle':
    'Secure, fast, and reliable — access your medical test results from anywhere',
    'hero.searchPlaceholder': 'Enter analysis code...',
    'hero.searchButton': 'Check',
    'hero.searchHint': 'Example: UZM-2026-001234',

    // Home - Stats
    'stats.dailyTests': 'Daily Tests',
    'stats.totalUsers': 'Total Users',
    'stats.laboratories': 'Laboratories',
    'stats.regions': 'Regions',

    // Home - Services
    'services.title': 'Our Services',
    'services.subtitle': 'Monitor your health with modern laboratory services',
    'services.bloodTest': 'Blood Test',
    'services.bloodTestDesc':
    'Complete blood count, blood type, and other indicators',
    'services.pcr': 'PCR Test',
    'services.pcrDesc':
    'Molecular diagnostics for detecting infectious diseases',
    'services.hormonal': 'Hormonal Test',
    'services.hormonalDesc': 'Checking and evaluating hormone levels',
    'services.biochemical': 'Biochemical Analysis',
    'services.biochemicalDesc':
    'Checking liver, kidney, and other organ functions',
    'services.genetic': 'Genetic Testing',
    'services.geneticDesc':
    'Identifying hereditary diseases and genetic risk factors',
    'services.covid': 'COVID / Virus Tests',
    'services.covidDesc': 'Detection of COVID-19 and other viral infections',
    'services.preventive': 'Preventive Packages',
    'services.preventiveDesc': 'Comprehensive health screening programs',
    'services.learnMore': 'Learn More',

    // Home - How it works
    'howItWorks.title': 'How Does It Work?',
    'howItWorks.subtitle': 'Get your results in three simple steps',
    'howItWorks.step1Title': 'Register',
    'howItWorks.step1Desc': 'Create an account or sign in to your existing one',
    'howItWorks.step2Title': 'Get Tested',
    'howItWorks.step2Desc': 'Visit the nearest laboratory and wait for results',
    'howItWorks.step3Title': 'View Results',
    'howItWorks.step3Desc':
    'View results online, download PDF, or send to your doctor',

    // Home - News
    'news.title': 'Latest News',
    'news.subtitle': 'Stay updated with the latest healthcare information',
    'news.viewAll': 'View All News',
    'news.readMore': 'Read More',
    'news.category.health': 'Health',
    'news.category.statistics': 'Statistics',
    'news.category.announcement': 'Announcement',
    'news.category.research': 'Research',

    // Home - FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Answers to the most commonly asked questions',
    'faq.searchPlaceholder': 'Search questions...',

    // Home - CTA
    'cta.title': 'Register Now',
    'cta.subtitle': 'Get fast and secure access to your laboratory results',
    'cta.button': 'Free Registration',

    // Auth
    'auth.loginTitle': 'Sign In',
    'auth.registerTitle': 'Create Account',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.fullName': 'Full Name',
    'auth.phone': 'Phone Number',
    'auth.loginButton': 'Sign In',
    'auth.registerButton': 'Register',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.orLoginWith': 'Or sign in with',
    'auth.google': 'Google',
    'auth.oneId': 'OneID',
    'auth.idCard': 'ID Card',
    'auth.sms': 'Via SMS',
    'auth.invalidCredentials': 'Invalid email or password',
    'auth.loginSuccess': 'Successfully signed in',
    'auth.logoutSuccess': 'Successfully signed out',

    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.myResults': 'My Results',
    'dashboard.history': 'Analysis History',
    'dashboard.downloadPdf': 'Download PDF',
    'dashboard.doctorConclusion': "Doctor's Conclusion",
    'dashboard.askDoctor': 'Ask a Doctor',
    'dashboard.feedback': 'Leave Feedback',
    'dashboard.noResults': 'No results yet',

    // Doctor Panel
    'doctor.title': 'Doctor Panel',
    'doctor.patients': 'Patients',
    'doctor.addAnalysis': 'Add Analysis',
    'doctor.writeConclusion': 'Write Conclusion',
    'doctor.statistics': 'Statistics',
    'doctor.generatePdf': 'Generate PDF',
    'doctor.labConfirmation': 'Lab Confirmation',

    // Admin Panel
    'admin.title': 'Admin Panel',
    'admin.users': 'Users',
    'admin.roles': 'Roles',
    'admin.laboratories': 'Laboratories',
    'admin.statistics': 'Statistics',
    'admin.auditLog': 'Audit Log',
    'admin.monitoring': 'Server Monitoring',

    // Lab Reference
    'labRef.title': 'Laboratory Reference',
    'labRef.bloodNorms': 'Blood Norms Table',
    'labRef.vitaminNorms': 'Vitamin Norms',
    'labRef.hormoneNorms': 'Hormone Norms',
    'labRef.male': 'Male',
    'labRef.female': 'Female',
    'labRef.children': 'Children',
    'labRef.glossary': 'Medical Terms Glossary',
    'labRef.deviationExplanation': 'Deviation Explanation',

    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Have questions? Get in touch with us',
    'contact.name': 'Your Name',
    'contact.email': 'Email',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.send': 'Send',
    'contact.address': 'Termez city TERDU',
    'contact.phone': '+998 97 936 60 04',
    'contact.emailAddress': 'info@uzmed.uz',
    'contact.workingHours': 'Working Hours: Mon-Fri 9:00 - 18:00',

    // Footer
    'footer.about':
    'UzMed Results — an online laboratory results viewing system supported by the Ministry of Health of the Republic of Uzbekistan.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.contactInfo': 'Contact Information',
    'footer.copyright': '© 2026 UzMed Results. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.govSeal': 'Ministry of Health of the Republic of Uzbekistan',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.date': 'Date',
    'common.status': 'Status',
    'common.actions': 'Actions',
    'common.normal': 'Normal',
    'common.high': 'High',
    'common.low': 'Low',
    'common.pending': 'Pending',
    'common.completed': 'Completed',
    'common.viewAll': 'View All',
    'common.backToHome': 'Back to Home',
    'common.comingSoon': 'Coming Soon',
    'common.pageComingSoon': 'This page will be launched soon',

    // Accessibility
    'a11y.skipToContent': 'Skip to main content',
    'a11y.openMenu': 'Open menu',
    'a11y.closeMenu': 'Close menu',
    'a11y.languageSelector': 'Language selector',
    'a11y.userMenu': 'User menu'
  }
} as const;
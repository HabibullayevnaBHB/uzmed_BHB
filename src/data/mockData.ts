export type UserRole = 'user' | 'doctor' | 'admin';

export type ResultStatus = 'normal' | 'high' | 'low';

export interface MockUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
  passport: string;
  avatar?: string;
  createdAt: string;
}

export interface LabResult {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  testType: string;
  testTypeKey: string;
  labName: string;
  date: string;
  status: ResultStatus;
  pdfUrl: string;
  conclusion: string;
  results: {
    parameter: string;
    value: string;
    unit: string;
    referenceRange: string;
    status: ResultStatus;
  }[];
}

export interface NewsItem {
  id: string;
  title: {uz: string;ru: string;en: string;};
  excerpt: {uz: string;ru: string;en: string;};
  category: 'health' | 'statistics' | 'announcement' | 'research';
  date: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  titleKey: string;
  descKey: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: {uz: string;ru: string;en: string;};
  photo: string;
  experience: number;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: {uz: string;ru: string;en: string;};
  answer: {uz: string;ru: string;en: string;};
}

export interface AuditEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
  ip: string;
}

export interface BloodNorm {
  parameter: string;
  unit: string;
  male: string;
  female: string;
  children: string;
}

export interface VitaminNorm {
  name: string;
  unit: string;
  normalRange: string;
  deficiency: string;
}

export interface HormoneNorm {
  name: string;
  unit: string;
  male: string;
  female: string;
  children: string;
}

// Mock Users
export const mockUsers: MockUser[] = [
{
  id: 'usr-001',
  fullName: 'Admin Adminov',
  email: 'admin@uzmed.uz',
  password: '123456',
  phone: '+998901234567',
  role: 'admin',
  passport: 'AA1234567',
  createdAt: '2025-01-15'
},
{
  id: 'usr-002',
  fullName: 'Dr. Aziza Karimova',
  email: 'doctor@uzmed.uz',
  password: '123456',
  phone: '+998901234568',
  role: 'doctor',
  passport: 'AB2345678',
  createdAt: '2025-02-10'
},
{
  id: 'usr-003',
  fullName: 'Saydullayeva Barchinoy',
  email: 'user@uzmed.uz',
  password: '123456',
  phone: '+998979366004',
  role: 'user',
  passport: 'AC3456789',
  createdAt: '2025-03-20'
},
{
  id: 'usr-004',
  fullName: 'Malika Rahimova',
  email: 'malika@uzmed.uz',
  password: '123456',
  phone: '+998901234570',
  role: 'user',
  passport: 'AD4567890',
  createdAt: '2025-04-05'
},
{
  id: 'usr-005',
  fullName: 'Dr. Bobur Aliyev',
  email: 'bobur@uzmed.uz',
  password: '123456',
  phone: '+998901234571',
  role: 'doctor',
  passport: 'AE5678901',
  createdAt: '2025-04-12'
},
{
  id: 'usr-006',
  fullName: 'Nodira Saidova',
  email: 'nodira@uzmed.uz',
  password: '123456',
  phone: '+998901234572',
  role: 'user',
  passport: 'AF6789012',
  createdAt: '2025-05-01'
}];


// Lab Results
export const labResults: LabResult[] = [
{
  id: 'UZM-2026-001234',
  userId: 'usr-003',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Umumiy qon tahlili',
  testTypeKey: 'services.bloodTest',
  labName: 'Toshkent Markaziy Laboratoriya',
  date: '2026-02-10',
  status: 'normal',
  pdfUrl: '#',
  conclusion: "Barcha ko'rsatkichlar normal chegarada.",
  results: [
  {
    parameter: 'Hemoglobin',
    value: '145',
    unit: 'g/L',
    referenceRange: '130-170',
    status: 'normal'
  },
  {
    parameter: 'Eritrotsitlar',
    value: '4.8',
    unit: '×10¹²/L',
    referenceRange: '4.0-5.5',
    status: 'normal'
  },
  {
    parameter: 'Leykotsitlar',
    value: '6.2',
    unit: '×10⁹/L',
    referenceRange: '4.0-9.0',
    status: 'normal'
  },
  {
    parameter: 'Trombotsitlar',
    value: '250',
    unit: '×10⁹/L',
    referenceRange: '150-400',
    status: 'normal'
  },
  {
    parameter: 'ESR',
    value: '8',
    unit: 'mm/soat',
    referenceRange: '2-15',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001235',
  userId: 'usr-003',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Biokimyoviy analiz',
  testTypeKey: 'services.biochemical',
  labName: 'Toshkent Markaziy Laboratoriya',
  date: '2026-02-05',
  status: 'high',
  pdfUrl: '#',
  conclusion:
  "Xolesterin darajasi yuqori. Dietaga e'tibor berish tavsiya etiladi.",
  results: [
  {
    parameter: 'Glukoza',
    value: '5.2',
    unit: 'mmol/L',
    referenceRange: '3.9-6.1',
    status: 'normal'
  },
  {
    parameter: 'Xolesterin',
    value: '6.8',
    unit: 'mmol/L',
    referenceRange: '3.6-5.2',
    status: 'high'
  },
  {
    parameter: 'ALT',
    value: '28',
    unit: 'U/L',
    referenceRange: '7-56',
    status: 'normal'
  },
  {
    parameter: 'AST',
    value: '22',
    unit: 'U/L',
    referenceRange: '10-40',
    status: 'normal'
  },
  {
    parameter: 'Kreatinin',
    value: '88',
    unit: 'µmol/L',
    referenceRange: '62-106',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001236',
  userId: 'usr-003',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'Gormonal test',
  testTypeKey: 'services.hormonal',
  labName: 'Samarqand Viloyat Laboratoriyasi',
  date: '2026-01-20',
  status: 'low',
  pdfUrl: '#',
  conclusion:
  "Vitamin D darajasi past. Qo'shimcha qabul qilish tavsiya etiladi.",
  results: [
  {
    parameter: 'TSH',
    value: '2.1',
    unit: 'mIU/L',
    referenceRange: '0.4-4.0',
    status: 'normal'
  },
  {
    parameter: 'T4 erkin',
    value: '14.5',
    unit: 'pmol/L',
    referenceRange: '12-22',
    status: 'normal'
  },
  {
    parameter: 'Vitamin D',
    value: '18',
    unit: 'ng/mL',
    referenceRange: '30-100',
    status: 'low'
  },
  {
    parameter: 'Kortizol',
    value: '380',
    unit: 'nmol/L',
    referenceRange: '171-536',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001237',
  userId: 'usr-004',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'PCR test',
  testTypeKey: 'services.pcr',
  labName: 'Buxoro Diagnostika Markazi',
  date: '2026-02-08',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'COVID-19 PCR test natijasi manfiy.',
  results: [
  {
    parameter: 'SARS-CoV-2 RNA',
    value: 'Aniqlanmadi',
    unit: '',
    referenceRange: 'Aniqlanmasligi kerak',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001238',
  userId: 'usr-004',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'Umumiy qon tahlili',
  testTypeKey: 'services.bloodTest',
  labName: 'Namangan Shahar Laboratoriyasi',
  date: '2026-02-03',
  status: 'low',
  pdfUrl: '#',
  conclusion: 'Hemoglobin darajasi past. Temir preparatlari tavsiya etiladi.',
  results: [
  {
    parameter: 'Hemoglobin',
    value: '105',
    unit: 'g/L',
    referenceRange: '120-150',
    status: 'low'
  },
  {
    parameter: 'Eritrotsitlar',
    value: '3.5',
    unit: '×10¹²/L',
    referenceRange: '3.8-5.1',
    status: 'low'
  },
  {
    parameter: 'Leykotsitlar',
    value: '5.8',
    unit: '×10⁹/L',
    referenceRange: '4.0-9.0',
    status: 'normal'
  },
  {
    parameter: 'Trombotsitlar',
    value: '220',
    unit: '×10⁹/L',
    referenceRange: '150-400',
    status: 'normal'
  },
  {
    parameter: 'ESR',
    value: '18',
    unit: 'mm/soat',
    referenceRange: '2-20',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001239',
  userId: 'usr-006',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Biokimyoviy analiz',
  testTypeKey: 'services.biochemical',
  labName: 'Toshkent Markaziy Laboratoriya',
  date: '2026-01-28',
  status: 'normal',
  pdfUrl: '#',
  conclusion: "Barcha ko'rsatkichlar normal.",
  results: [
  {
    parameter: 'Glukoza',
    value: '4.8',
    unit: 'mmol/L',
    referenceRange: '3.9-6.1',
    status: 'normal'
  },
  {
    parameter: 'Xolesterin',
    value: '4.5',
    unit: 'mmol/L',
    referenceRange: '3.6-5.2',
    status: 'normal'
  },
  {
    parameter: 'Bilirubin',
    value: '12',
    unit: 'µmol/L',
    referenceRange: '3.4-17.1',
    status: 'normal'
  },
  {
    parameter: 'Umumiy oqsil',
    value: '72',
    unit: 'g/L',
    referenceRange: '64-83',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001240',
  userId: 'usr-003',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'Genetik tekshiruv',
  testTypeKey: 'services.genetic',
  labName: 'Toshkent Genetika Markazi',
  date: '2026-01-10',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'Genetik xavf omillari aniqlanmadi.',
  results: [
  {
    parameter: 'BRCA1',
    value: 'Manfiy',
    unit: '',
    referenceRange: 'Manfiy',
    status: 'normal'
  },
  {
    parameter: 'BRCA2',
    value: 'Manfiy',
    unit: '',
    referenceRange: 'Manfiy',
    status: 'normal'
  },
  {
    parameter: 'Factor V Leiden',
    value: 'Manfiy',
    unit: '',
    referenceRange: 'Manfiy',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001241',
  userId: 'usr-006',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Gormonal test',
  testTypeKey: 'services.hormonal',
  labName: "Farg'ona Tibbiyot Markazi",
  date: '2026-01-15',
  status: 'high',
  pdfUrl: '#',
  conclusion:
  "TSH darajasi yuqori. Endokrinolog ko'rigiga yozilish tavsiya etiladi.",
  results: [
  {
    parameter: 'TSH',
    value: '5.8',
    unit: 'mIU/L',
    referenceRange: '0.4-4.0',
    status: 'high'
  },
  {
    parameter: 'T4 erkin',
    value: '11.2',
    unit: 'pmol/L',
    referenceRange: '12-22',
    status: 'low'
  },
  {
    parameter: 'T3 erkin',
    value: '4.2',
    unit: 'pmol/L',
    referenceRange: '3.1-6.8',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001242',
  userId: 'usr-004',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'COVID / Virus testlar',
  testTypeKey: 'services.covid',
  labName: 'Andijon Virusologiya Laboratoriyasi',
  date: '2025-12-25',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'Antitanalar darajasi yetarli. Immunitet mavjud.',
  results: [
  {
    parameter: 'Anti-SARS-CoV-2 IgG',
    value: '285',
    unit: 'BAU/mL',
    referenceRange: '>33.8',
    status: 'normal'
  },
  {
    parameter: 'Anti-SARS-CoV-2 IgM',
    value: '0.3',
    unit: 'S/CO',
    referenceRange: '<1.0',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001243',
  userId: 'usr-003',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Umumiy qon tahlili',
  testTypeKey: 'services.bloodTest',
  labName: 'Toshkent Markaziy Laboratoriya',
  date: '2025-12-15',
  status: 'normal',
  pdfUrl: '#',
  conclusion: "Barcha ko'rsatkichlar normal chegarada.",
  results: [
  {
    parameter: 'Hemoglobin',
    value: '148',
    unit: 'g/L',
    referenceRange: '130-170',
    status: 'normal'
  },
  {
    parameter: 'Eritrotsitlar',
    value: '5.0',
    unit: '×10¹²/L',
    referenceRange: '4.0-5.5',
    status: 'normal'
  },
  {
    parameter: 'Leykotsitlar',
    value: '7.1',
    unit: '×10⁹/L',
    referenceRange: '4.0-9.0',
    status: 'normal'
  },
  {
    parameter: 'Trombotsitlar',
    value: '280',
    unit: '×10⁹/L',
    referenceRange: '150-400',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001244',
  userId: 'usr-006',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'Biokimyoviy analiz',
  testTypeKey: 'services.biochemical',
  labName: 'Xorazm Viloyat Laboratoriyasi',
  date: '2025-12-10',
  status: 'high',
  pdfUrl: '#',
  conclusion:
  'Glukoza darajasi yuqori. Qandli diabet tekshiruvi tavsiya etiladi.',
  results: [
  {
    parameter: 'Glukoza',
    value: '7.8',
    unit: 'mmol/L',
    referenceRange: '3.9-6.1',
    status: 'high'
  },
  {
    parameter: 'HbA1c',
    value: '6.8',
    unit: '%',
    referenceRange: '4.0-5.6',
    status: 'high'
  },
  {
    parameter: 'Xolesterin',
    value: '5.0',
    unit: 'mmol/L',
    referenceRange: '3.6-5.2',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001245',
  userId: 'usr-004',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Profilaktik paket',
  testTypeKey: 'services.preventive',
  labName: 'Toshkent Markaziy Laboratoriya',
  date: '2025-11-20',
  status: 'normal',
  pdfUrl: '#',
  conclusion:
  "Umumiy sog'liq holati yaxshi. Yillik tekshiruvni davom ettirish tavsiya etiladi.",
  results: [
  {
    parameter: 'Hemoglobin',
    value: '135',
    unit: 'g/L',
    referenceRange: '120-150',
    status: 'normal'
  },
  {
    parameter: 'Glukoza',
    value: '5.0',
    unit: 'mmol/L',
    referenceRange: '3.9-6.1',
    status: 'normal'
  },
  {
    parameter: 'Xolesterin',
    value: '4.2',
    unit: 'mmol/L',
    referenceRange: '3.6-5.2',
    status: 'normal'
  },
  {
    parameter: 'TSH',
    value: '2.5',
    unit: 'mIU/L',
    referenceRange: '0.4-4.0',
    status: 'normal'
  },
  {
    parameter: 'Vitamin D',
    value: '45',
    unit: 'ng/mL',
    referenceRange: '30-100',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001246',
  userId: 'usr-003',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'PCR test',
  testTypeKey: 'services.pcr',
  labName: 'Navoiy Diagnostika Markazi',
  date: '2025-11-05',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'Gepatit B va C testlari manfiy.',
  results: [
  {
    parameter: 'HBsAg',
    value: 'Manfiy',
    unit: '',
    referenceRange: 'Manfiy',
    status: 'normal'
  },
  {
    parameter: 'Anti-HCV',
    value: 'Manfiy',
    unit: '',
    referenceRange: 'Manfiy',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001247',
  userId: 'usr-006',
  doctorId: 'usr-002',
  doctorName: 'Dr. Aziza Karimova',
  testType: 'Umumiy qon tahlili',
  testTypeKey: 'services.bloodTest',
  labName: 'Qashqadaryo Viloyat Laboratoriyasi',
  date: '2025-10-25',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'Normal natijalar.',
  results: [
  {
    parameter: 'Hemoglobin',
    value: '128',
    unit: 'g/L',
    referenceRange: '120-150',
    status: 'normal'
  },
  {
    parameter: 'Leykotsitlar',
    value: '5.5',
    unit: '×10⁹/L',
    referenceRange: '4.0-9.0',
    status: 'normal'
  },
  {
    parameter: 'Trombotsitlar',
    value: '310',
    unit: '×10⁹/L',
    referenceRange: '150-400',
    status: 'normal'
  }]

},
{
  id: 'UZM-2026-001248',
  userId: 'usr-004',
  doctorId: 'usr-005',
  doctorName: 'Dr. Bobur Aliyev',
  testType: 'Gormonal test',
  testTypeKey: 'services.hormonal',
  labName: 'Surxondaryo Tibbiyot Markazi',
  date: '2025-10-10',
  status: 'normal',
  pdfUrl: '#',
  conclusion: 'Gormonlar darajasi normal.',
  results: [
  {
    parameter: 'TSH',
    value: '1.8',
    unit: 'mIU/L',
    referenceRange: '0.4-4.0',
    status: 'normal'
  },
  {
    parameter: 'Prolaktin',
    value: '12',
    unit: 'ng/mL',
    referenceRange: '4.8-23.3',
    status: 'normal'
  },
  {
    parameter: 'Insulin',
    value: '8.5',
    unit: 'µIU/mL',
    referenceRange: '2.6-24.9',
    status: 'normal'
  }]

}];


// News
export const newsItems: NewsItem[] = [
{
  id: 'news-001',
  title: {
    uz: "O'zbekistonda yangi laboratoriya standartlari joriy etildi",
    ru: 'В Узбекистане внедрены новые лабораторные стандарты',
    en: 'New Laboratory Standards Implemented in Uzbekistan'
  },
  excerpt: {
    uz: "Sog'liqni saqlash vazirligi yangi xalqaro standartlarga mos laboratoriya talablarini e'lon qildi.",
    ru: 'Министерство здравоохранения объявило новые лабораторные требования, соответствующие международным стандартам.',
    en: 'The Ministry of Health announced new laboratory requirements aligned with international standards.'
  },
  category: 'announcement',
  date: '2026-02-10',
  image:
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop'
},
{
  id: 'news-002',
  title: {
    uz: "2026-yil uchun sog'liqni saqlash statistikasi e'lon qilindi",
    ru: 'Опубликована статистика здравоохранения за 2026 год',
    en: 'Healthcare Statistics for 2026 Published'
  },
  excerpt: {
    uz: "Kunlik o'rtacha 12,000 dan ortiq laboratoriya testi o'tkazilmoqda.",
    ru: 'Ежедневно проводится более 12 000 лабораторных тестов.',
    en: 'Over 12,000 laboratory tests are conducted daily on average.'
  },
  category: 'statistics',
  date: '2026-02-06',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
},
{
  id: 'news-003',
  title: {
    uz: "Yangi COVID-19 varianti bo'yicha tadqiqot natijalari",
    ru: 'Результаты исследования нового варианта COVID-19',
    en: 'Research Results on New COVID-19 Variant'
  },
  excerpt: {
    uz: "Olimlar yangi variant bo'yicha laboratoriya tadqiqotlari natijalarini e'lon qildi.",
    ru: 'Учёные опубликовали результаты лабораторных исследований нового варианта.',
    en: 'Scientists published laboratory research results on the new variant.'
  },
  category: 'research',
  date: '2026-02-02',
  image:
  'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=600&h=400&fit=crop'
},
{
  id: 'news-004',
  title: {
    uz: 'Viloyatlarda yangi laboratoriyalar ochildi',
    ru: 'В регионах открыты новые лаборатории',
    en: 'New Laboratories Opened in Regions'
  },
  excerpt: {
    uz: 'Qashqadaryo va Surxondaryo viloyatlarida zamonaviy laboratoriyalar ishga tushirildi.',
    ru: 'В Кашкадарьинской и Сурхандарьинской областях запущены современные лаборатории.',
    en: 'Modern laboratories launched in Kashkadarya and Surkhandarya regions.'
  },
  category: 'announcement',
  date: '2026-01-28',
  image:
  'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=400&fit=crop'
},
{
  id: 'news-005',
  title: {
    uz: 'Profilaktik tekshiruvlar ahamiyati haqida',
    ru: 'О важности профилактических осмотров',
    en: 'The Importance of Preventive Checkups'
  },
  excerpt: {
    uz: "Mutaxassislar yillik profilaktik tekshiruvlarning ahamiyatini ta'kidladi.",
    ru: 'Специалисты подчеркнули важность ежегодных профилактических осмотров.',
    en: 'Specialists emphasized the importance of annual preventive checkups.'
  },
  category: 'health',
  date: '2026-01-22',
  image:
  'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop'
},
{
  id: 'news-006',
  title: {
    uz: 'Genetik testlar narxi arzonlashdi',
    ru: 'Снижены цены на генетические тесты',
    en: 'Genetic Test Prices Reduced'
  },
  excerpt: {
    uz: 'Davlat subsidiyalari tufayli genetik tekshiruvlar narxi 30% ga kamaydi.',
    ru: 'Благодаря государственным субсидиям стоимость генетических исследований снизилась на 30%.',
    en: 'Government subsidies reduced genetic testing costs by 30%.'
  },
  category: 'announcement',
  date: '2026-01-15',
  image:
  'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600&h=400&fit=crop'
},
{
  id: 'news-007',
  title: {
    uz: 'Qon tahlili orqali kasalliklarni erta aniqlash',
    ru: 'Раннее выявление заболеваний через анализ крови',
    en: 'Early Disease Detection Through Blood Tests'
  },
  excerpt: {
    uz: 'Yangi texnologiyalar qon tahlili orqali 50 dan ortiq kasallikni erta bosqichda aniqlash imkonini beradi.',
    ru: 'Новые технологии позволяют выявить более 50 заболеваний на ранней стадии через анализ крови.',
    en: 'New technologies enable early detection of over 50 diseases through blood tests.'
  },
  category: 'research',
  date: '2026-01-08',
  image:
  'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&h=400&fit=crop'
},
{
  id: 'news-008',
  title: {
    uz: 'Xalqaro laboratoriya akkreditatsiyasi olindi',
    ru: 'Получена международная лабораторная аккредитация',
    en: 'International Laboratory Accreditation Received'
  },
  excerpt: {
    uz: "UzMed laboratoriyalari ISO 15189 xalqaro standartiga muvofiq akkreditatsiyadan o'tdi.",
    ru: 'Лаборатории UzMed прошли аккредитацию по международному стандарту ISO 15189.',
    en: 'UzMed laboratories received accreditation under the ISO 15189 international standard.'
  },
  category: 'announcement',
  date: '2025-12-28',
  image:
  'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=400&fit=crop'
}];


// Services
export const services: ServiceItem[] = [
{
  id: 'svc-001',
  titleKey: 'services.bloodTest',
  descKey: 'services.bloodTestDesc',
  icon: 'Droplets'
},
{
  id: 'svc-002',
  titleKey: 'services.pcr',
  descKey: 'services.pcrDesc',
  icon: 'Microscope'
},
{
  id: 'svc-003',
  titleKey: 'services.hormonal',
  descKey: 'services.hormonalDesc',
  icon: 'Activity'
},
{
  id: 'svc-004',
  titleKey: 'services.biochemical',
  descKey: 'services.biochemicalDesc',
  icon: 'FlaskConical'
},
{
  id: 'svc-005',
  titleKey: 'services.genetic',
  descKey: 'services.geneticDesc',
  icon: 'Dna'
},
{
  id: 'svc-006',
  titleKey: 'services.covid',
  descKey: 'services.covidDesc',
  icon: 'ShieldCheck'
},
{
  id: 'svc-007',
  titleKey: 'services.preventive',
  descKey: 'services.preventiveDesc',
  icon: 'HeartPulse'
}];


// Doctors
export const doctors: Doctor[] = [
{
  id: 'usr-002',
  name: 'Dr. Aziza Karimova',
  specialty: {
    uz: 'Laboratoriya diagnostikasi',
    ru: 'Лабораторная диагностика',
    en: 'Laboratory Diagnostics'
  },
  photo:
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
  experience: 12,
  rating: 4.9
},
{
  id: 'usr-005',
  name: 'Dr. Bobur Aliyev',
  specialty: {
    uz: 'Klinik biokimyo',
    ru: 'Клиническая биохимия',
    en: 'Clinical Biochemistry'
  },
  photo:
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
  experience: 8,
  rating: 4.8
},
{
  id: 'doc-003',
  name: 'Dr. Dilnoza Umarova',
  specialty: { uz: 'Genetika', ru: 'Генетика', en: 'Genetics' },
  photo:
  'https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=200&h=200&fit=crop&crop=face',
  experience: 15,
  rating: 4.95
},
{
  id: 'doc-004',
  name: 'Dr. Sardor Nazarov',
  specialty: { uz: 'Virusologiya', ru: 'Вирусология', en: 'Virology' },
  photo:
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
  experience: 10,
  rating: 4.7
},
{
  id: 'doc-005',
  name: 'Dr. Gulnora Rashidova',
  specialty: {
    uz: 'Endokrinologiya',
    ru: 'Эндокринология',
    en: 'Endocrinology'
  },
  photo:
  'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face',
  experience: 20,
  rating: 4.85
}];


// Stats
export const stats = {
  dailyTests: 12450,
  totalUsers: 89000,
  laboratories: 156,
  regions: 14
};

// FAQ Items
export const faqItems: FaqItem[] = [
{
  id: 'faq-001',
  question: {
    uz: "Laboratoriya natijalarini qanday ko'rish mumkin?",
    ru: 'Как посмотреть результаты анализов?',
    en: 'How can I view my lab results?'
  },
  answer: {
    uz: "Tizimda ro'yxatdan o'tganingizdan so'ng, shaxsiy kabinetingizda barcha natijalaringizni ko'rishingiz mumkin. Shuningdek, analiz kodini kiritib, natijani tekshirishingiz ham mumkin.",
    ru: 'После регистрации в системе вы можете просмотреть все результаты в личном кабинете. Также можно проверить результат, введя код анализа.',
    en: 'After registering in the system, you can view all your results in your dashboard. You can also check results by entering the analysis code.'
  }
},
{
  id: 'faq-002',
  question: {
    uz: 'Natijalar qanchalik xavfsiz saqlanadi?',
    ru: 'Насколько безопасно хранятся результаты?',
    en: 'How securely are results stored?'
  },
  answer: {
    uz: "Barcha ma'lumotlar SSL shifrlash, HIPAA va GDPR standartlariga muvofiq himoyalangan. Ma'lumotlar shifrlangan holda saqlanadi va faqat vakolatli shaxslar kirishi mumkin.",
    ru: 'Все данные защищены шифрованием SSL, соответствуют стандартам HIPAA и GDPR. Данные хранятся в зашифрованном виде и доступны только уполномоченным лицам.',
    en: 'All data is protected with SSL encryption, compliant with HIPAA and GDPR standards. Data is stored encrypted and accessible only to authorized personnel.'
  }
},
{
  id: 'faq-003',
  question: {
    uz: 'PDF formatda natijani yuklab olish mumkinmi?',
    ru: 'Можно ли скачать результат в формате PDF?',
    en: 'Can I download results in PDF format?'
  },
  answer: {
    uz: 'Ha, har bir natijani PDF formatda yuklab olishingiz mumkin. Shaxsiy kabinetingizda natija yonidagi "PDF yuklab olish" tugmasini bosing.',
    ru: 'Да, вы можете скачать каждый результат в формате PDF. Нажмите кнопку "Скачать PDF" рядом с результатом в личном кабинете.',
    en: 'Yes, you can download each result in PDF format. Click the "Download PDF" button next to the result in your dashboard.'
  }
},
{
  id: 'faq-004',
  question: {
    uz: "Shifokor bilan qanday bog'lanish mumkin?",
    ru: 'Как связаться с врачом?',
    en: 'How can I contact a doctor?'
  },
  answer: {
    uz: "Shaxsiy kabinetingizda \"Shifokorga savol yuborish\" bo'limidan shifokoringizga to'g'ridan-to'g'ri savol yuborishingiz mumkin. Javob 24 soat ichida keladi.",
    ru: 'В разделе "Задать вопрос врачу" в личном кабинете вы можете напрямую отправить вопрос вашему врачу. Ответ придёт в течение 24 часов.',
    en: 'In the "Ask a Doctor" section of your dashboard, you can send questions directly to your doctor. You\'ll receive a response within 24 hours.'
  }
},
{
  id: 'faq-005',
  question: {
    uz: 'Qaysi laboratoriyalar tizimga ulangan?',
    ru: 'Какие лаборатории подключены к системе?',
    en: 'Which laboratories are connected to the system?'
  },
  answer: {
    uz: "Hozirda O'zbekistonning barcha 14 viloyatidagi 156 ta laboratoriya tizimga ulangan. Ro'yxat doimiy ravishda yangilanib boradi.",
    ru: 'В настоящее время к системе подключены 156 лабораторий во всех 14 регионах Узбекистана. Список постоянно обновляется.',
    en: 'Currently, 156 laboratories across all 14 regions of Uzbekistan are connected to the system. The list is constantly updated.'
  }
},
{
  id: 'faq-006',
  question: {
    uz: 'Tizimdan foydalanish pullikmi?',
    ru: 'Является ли использование системы платным?',
    en: 'Is using the system free?'
  },
  answer: {
    uz: "Tizimda ro'yxatdan o'tish va natijalarni ko'rish bepul. Laboratoriya xizmatlari uchun to'lov alohida amalga oshiriladi.",
    ru: 'Регистрация в системе и просмотр результатов бесплатны. Оплата лабораторных услуг производится отдельно.',
    en: 'Registration and viewing results is free. Payment for laboratory services is made separately.'
  }
}];


// Lab Reference Data
export const bloodNorms: BloodNorm[] = [
{
  parameter: 'Hemoglobin',
  unit: 'g/L',
  male: '130-170',
  female: '120-150',
  children: '110-140'
},
{
  parameter: 'Eritrotsitlar (RBC)',
  unit: '×10¹²/L',
  male: '4.0-5.5',
  female: '3.8-5.1',
  children: '3.5-5.0'
},
{
  parameter: 'Leykotsitlar (WBC)',
  unit: '×10⁹/L',
  male: '4.0-9.0',
  female: '4.0-9.0',
  children: '5.0-12.0'
},
{
  parameter: 'Trombotsitlar',
  unit: '×10⁹/L',
  male: '150-400',
  female: '150-400',
  children: '150-400'
},
{
  parameter: 'ESR',
  unit: 'mm/soat',
  male: '2-15',
  female: '2-20',
  children: '2-10'
},
{
  parameter: 'Gematokrit',
  unit: '%',
  male: '40-54',
  female: '36-48',
  children: '32-44'
},
{
  parameter: 'Glukoza',
  unit: 'mmol/L',
  male: '3.9-6.1',
  female: '3.9-6.1',
  children: '3.3-5.5'
},
{
  parameter: 'Xolesterin',
  unit: 'mmol/L',
  male: '3.6-5.2',
  female: '3.6-5.2',
  children: '3.1-5.2'
},
{
  parameter: 'Bilirubin',
  unit: 'µmol/L',
  male: '3.4-17.1',
  female: '3.4-17.1',
  children: '3.4-17.1'
},
{
  parameter: 'Kreatinin',
  unit: 'µmol/L',
  male: '62-106',
  female: '44-80',
  children: '27-62'
}];


export const vitaminNorms: VitaminNorm[] = [
{ name: 'Vitamin A', unit: 'µg/dL', normalRange: '30-65', deficiency: '<30' },
{
  name: 'Vitamin B12',
  unit: 'pg/mL',
  normalRange: '200-900',
  deficiency: '<200'
},
{
  name: 'Vitamin C',
  unit: 'mg/dL',
  normalRange: '0.4-2.0',
  deficiency: '<0.4'
},
{
  name: 'Vitamin D',
  unit: 'ng/mL',
  normalRange: '30-100',
  deficiency: '<20'
},
{
  name: 'Vitamin E',
  unit: 'mg/L',
  normalRange: '5.5-17',
  deficiency: '<5.5'
},
{
  name: 'Folat (B9)',
  unit: 'ng/mL',
  normalRange: '2.7-17',
  deficiency: '<2.7'
},
{ name: 'Temir', unit: 'µg/dL', normalRange: '60-170', deficiency: '<60' }];


export const hormoneNorms: HormoneNorm[] = [
{
  name: 'TSH',
  unit: 'mIU/L',
  male: '0.4-4.0',
  female: '0.4-4.0',
  children: '0.7-5.7'
},
{
  name: 'T4 erkin',
  unit: 'pmol/L',
  male: '12-22',
  female: '12-22',
  children: '12-22'
},
{
  name: 'T3 erkin',
  unit: 'pmol/L',
  male: '3.1-6.8',
  female: '3.1-6.8',
  children: '3.1-6.8'
},
{
  name: 'Kortizol',
  unit: 'nmol/L',
  male: '171-536',
  female: '171-536',
  children: '83-441'
},
{
  name: 'Testosteron',
  unit: 'ng/dL',
  male: '300-1000',
  female: '15-70',
  children: '-'
},
{
  name: 'Estradiol',
  unit: 'pg/mL',
  male: '10-40',
  female: '15-350',
  children: '-'
},
{
  name: 'Prolaktin',
  unit: 'ng/mL',
  male: '4.0-15.2',
  female: '4.8-23.3',
  children: '-'
},
{
  name: 'Insulin',
  unit: 'µIU/mL',
  male: '2.6-24.9',
  female: '2.6-24.9',
  children: '2.6-24.9'
}];


// Audit Log
export const auditLog: AuditEntry[] = [
{
  id: 'aud-001',
  userId: 'usr-001',
  userName: 'Admin Adminov',
  action: 'LOGIN',
  details: 'Admin tizimga kirdi',
  timestamp: '2026-02-12 09:00:00',
  ip: '192.168.1.1'
},
{
  id: 'aud-002',
  userId: 'usr-002',
  userName: 'Dr. Aziza Karimova',
  action: 'ADD_RESULT',
  details: "Yangi natija qo'shildi: UZM-2026-001234",
  timestamp: '2026-02-12 09:15:00',
  ip: '192.168.1.5'
},
{
  id: 'aud-003',
  userId: 'usr-003',
  userName: 'Jasur Toshmatov',
  action: 'VIEW_RESULT',
  details: "Natija ko'rildi: UZM-2026-001234",
  timestamp: '2026-02-12 10:00:00',
  ip: '10.0.0.15'
},
{
  id: 'aud-004',
  userId: 'usr-001',
  userName: 'Admin Adminov',
  action: 'ADD_LAB',
  details: "Yangi laboratoriya qo'shildi: Buxoro Diagnostika Markazi",
  timestamp: '2026-02-11 14:30:00',
  ip: '192.168.1.1'
},
{
  id: 'aud-005',
  userId: 'usr-005',
  userName: 'Dr. Bobur Aliyev',
  action: 'ADD_RESULT',
  details: "Yangi natija qo'shildi: UZM-2026-001236",
  timestamp: '2026-02-11 11:00:00',
  ip: '192.168.1.8'
},
{
  id: 'aud-006',
  userId: 'usr-004',
  userName: 'Malika Rahimova',
  action: 'DOWNLOAD_PDF',
  details: 'PDF yuklab olindi: UZM-2026-001237',
  timestamp: '2026-02-10 16:45:00',
  ip: '10.0.0.22'
},
{
  id: 'aud-007',
  userId: 'usr-001',
  userName: 'Admin Adminov',
  action: 'UPDATE_USER',
  details: 'Foydalanuvchi roli yangilandi: usr-005 → doctor',
  timestamp: '2026-02-10 10:00:00',
  ip: '192.168.1.1'
},
{
  id: 'aud-008',
  userId: 'usr-002',
  userName: 'Dr. Aziza Karimova',
  action: 'WRITE_CONCLUSION',
  details: 'Xulosa yozildi: UZM-2026-001235',
  timestamp: '2026-02-09 15:30:00',
  ip: '192.168.1.5'
},
{
  id: 'aud-009',
  userId: 'usr-006',
  userName: 'Nodira Saidova',
  action: 'REGISTER',
  details: "Yangi foydalanuvchi ro'yxatdan o'tdi",
  timestamp: '2026-02-09 09:00:00',
  ip: '10.0.0.30'
},
{
  id: 'aud-010',
  userId: 'usr-001',
  userName: 'Admin Adminov',
  action: 'SYSTEM_BACKUP',
  details: 'Tizim zaxira nusxasi yaratildi',
  timestamp: '2026-02-08 23:00:00',
  ip: '192.168.1.1'
}];
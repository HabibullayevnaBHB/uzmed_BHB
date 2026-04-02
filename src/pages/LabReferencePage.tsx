import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  DropletsIcon,
  PillIcon,
  ActivityIcon,
  BookOpenIcon,
  AlertTriangleIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  InfoIcon,
  HomeIcon,
  BeakerIcon,
  HeartPulseIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  bloodNorms,
  vitaminNorms,
  hormoneNorms,
  BloodNorm,
  VitaminNorm,
  HormoneNorm } from
'../data/mockData';
type LabTab = 'blood' | 'vitamins' | 'hormones' | 'glossary' | 'deviations';
type Gender = 'male' | 'female' | 'children';
interface GlossaryEntry {
  term: string;
  definition: {
    uz: string;
    ru: string;
    en: string;
  };
}
interface DeviationEntry {
  id: string;
  parameter: string;
  direction: 'high' | 'low';
  causes: {
    uz: string;
    ru: string;
    en: string;
  };
  actions: {
    uz: string;
    ru: string;
    en: string;
  };
}
const glossaryData: GlossaryEntry[] = [
{
  term: 'Hemoglobin',
  definition: {
    uz: "Qon tarkibidagi oqsil bo'lib, kislorod tashishda ishtirok etadi. Kamayishi kamqonlikka olib keladi.",
    ru: 'Белок в крови, участвующий в переносе кислорода. Снижение приводит к анемии.',
    en: 'A protein in blood that carries oxygen. Low levels lead to anemia.'
  }
},
{
  term: 'Eritrotsitlar (RBC)',
  definition: {
    uz: 'Qizil qon tanachalari — kislorod va karbonat angidridni tashuvchi hujayralar.',
    ru: 'Красные кровяные тельца — клетки, переносящие кислород и углекислый газ.',
    en: 'Red blood cells — cells that carry oxygen and carbon dioxide.'
  }
},
{
  term: 'Leykotsitlar (WBC)',
  definition: {
    uz: 'Oq qon tanachalari — organizmni infeksiyalardan himoya qiluvchi hujayralar.',
    ru: 'Белые кровяные тельца — клетки, защищающие организм от инфекций.',
    en: 'White blood cells — cells that protect the body from infections.'
  }
},
{
  term: 'Trombotsitlar',
  definition: {
    uz: 'Qon ivishida ishtirok etuvchi hujayralar. Kamayishi qon ketishga olib kelishi mumkin.',
    ru: 'Клетки, участвующие в свёртывании крови. Снижение может привести к кровотечениям.',
    en: 'Cells involved in blood clotting. Low levels may cause bleeding.'
  }
},
{
  term: 'ESR',
  definition: {
    uz: "Eritrotsitlar cho'kish tezligi — yallig'lanish jarayonlarini ko'rsatuvchi ko'rsatkich.",
    ru: 'Скорость оседания эритроцитов — показатель воспалительных процессов.',
    en: 'Erythrocyte sedimentation rate — an indicator of inflammatory processes.'
  }
},
{
  term: 'Glukoza',
  definition: {
    uz: "Qondagi shakar darajasi. Yuqori bo'lishi qandli diabetga ishora qilishi mumkin.",
    ru: 'Уровень сахара в крови. Повышение может указывать на сахарный диабет.',
    en: 'Blood sugar level. High levels may indicate diabetes.'
  }
},
{
  term: 'Xolesterin',
  definition: {
    uz: "Qondagi yog' moddasi. Yuqori darajasi yurak-qon tomir kasalliklariga olib kelishi mumkin.",
    ru: 'Жировое вещество в крови. Высокий уровень может привести к сердечно-сосудистым заболеваниям.',
    en: 'A fatty substance in blood. High levels may lead to cardiovascular diseases.'
  }
},
{
  term: 'Bilirubin',
  definition: {
    uz: "Jigar funktsiyasini ko'rsatuvchi pigment. Yuqori bo'lishi jigar kasalliklariga ishora qiladi.",
    ru: 'Пигмент, отражающий функцию печени. Повышение указывает на заболевания печени.',
    en: 'A pigment reflecting liver function. High levels indicate liver diseases.'
  }
},
{
  term: 'Kreatinin',
  definition: {
    uz: "Buyrak funktsiyasini ko'rsatuvchi modda. Yuqori bo'lishi buyrak kasalliklariga ishora qiladi.",
    ru: 'Вещество, отражающее функцию почек. Повышение указывает на заболевания почек.',
    en: 'A substance reflecting kidney function. High levels indicate kidney diseases.'
  }
},
{
  term: 'TSH',
  definition: {
    uz: 'Qalqonsimon bez stimullovchi gormon. Qalqonsimon bez funktsiyasini boshqaradi.',
    ru: 'Тиреотропный гормон. Регулирует функцию щитовидной железы.',
    en: 'Thyroid-stimulating hormone. Regulates thyroid gland function.'
  }
},
{
  term: 'ALT / AST',
  definition: {
    uz: "Jigar fermentlari. Yuqori bo'lishi jigar shikastlanishiga ishora qiladi.",
    ru: 'Ферменты печени. Повышение указывает на повреждение печени.',
    en: 'Liver enzymes. High levels indicate liver damage.'
  }
},
{
  term: 'Gematokrit',
  definition: {
    uz: "Qondagi eritrotsitlar ulushi. Kamqonlik yoki suyuqlik yo'qotishni aniqlashda ishlatiladi.",
    ru: 'Доля эритроцитов в крови. Используется для диагностики анемии или обезвоживания.',
    en: 'The proportion of red blood cells in blood. Used to diagnose anemia or dehydration.'
  }
},
{
  term: 'Insulin',
  definition: {
    uz: 'Oshqozon osti bezi ishlab chiqaradigan gormon. Qondagi glukoza darajasini tartibga soladi.',
    ru: 'Гормон, вырабатываемый поджелудочной железой. Регулирует уровень глюкозы в крови.',
    en: 'A hormone produced by the pancreas. Regulates blood glucose levels.'
  }
},
{
  term: 'Kortizol',
  definition: {
    uz: 'Stress gormoni. Buyrak usti bezlari tomonidan ishlab chiqariladi.',
    ru: 'Гормон стресса. Вырабатывается надпочечниками.',
    en: 'The stress hormone. Produced by the adrenal glands.'
  }
},
{
  term: 'Vitamin D',
  definition: {
    uz: "Suyak sog'ligi va immunitet uchun zarur vitamin. Quyosh nuri ta'sirida hosil bo'ladi.",
    ru: 'Витамин, необходимый для здоровья костей и иммунитета. Образуется под воздействием солнечного света.',
    en: 'A vitamin essential for bone health and immunity. Produced under sunlight exposure.'
  }
},
{
  term: 'HbA1c',
  definition: {
    uz: "Glikozilangan gemoglobin — so'nggi 2-3 oydagi o'rtacha qon shakar darajasini ko'rsatadi.",
    ru: 'Гликозилированный гемоглобин — показывает средний уровень сахара в крови за 2-3 месяца.',
    en: 'Glycated hemoglobin — shows average blood sugar levels over the past 2-3 months.'
  }
}];

const deviationData: DeviationEntry[] = [
{
  id: 'dev-1',
  parameter: 'Hemoglobin',
  direction: 'high',
  causes: {
    uz: "Suvsizlanish, yurak kasalliklari, o'pka kasalliklari, baland tog'li hududlarda yashash, politsitemiya.",
    ru: 'Обезвоживание, заболевания сердца, лёгких, проживание в высокогорных районах, полицитемия.',
    en: 'Dehydration, heart disease, lung disease, living at high altitudes, polycythemia.'
  },
  actions: {
    uz: "Ko'proq suv iching, shifokorga murojaat qiling, qo'shimcha tekshiruvlardan o'ting.",
    ru: 'Пейте больше воды, обратитесь к врачу, пройдите дополнительные обследования.',
    en: 'Drink more water, consult a doctor, undergo additional examinations.'
  }
},
{
  id: 'dev-2',
  parameter: 'Hemoglobin',
  direction: 'low',
  causes: {
    uz: 'Temir tanqisligi, B12 vitamin yetishmovchiligi, surunkali qon ketish, homiladorlik, surunkali kasalliklar.',
    ru: 'Дефицит железа, недостаток витамина B12, хроническое кровотечение, беременность, хронические заболевания.',
    en: 'Iron deficiency, vitamin B12 deficiency, chronic bleeding, pregnancy, chronic diseases.'
  },
  actions: {
    uz: "Temirga boy ovqatlar iste'mol qiling (go'sht, jigar, sabzavotlar), temir preparatlari qabul qiling, shifokorga murojaat qiling.",
    ru: 'Употребляйте продукты, богатые железом (мясо, печень, овощи), принимайте препараты железа, обратитесь к врачу.',
    en: 'Eat iron-rich foods (meat, liver, vegetables), take iron supplements, consult a doctor.'
  }
},
{
  id: 'dev-3',
  parameter: 'Glukoza',
  direction: 'high',
  causes: {
    uz: "Qandli diabet, stress, infeksiya, ba'zi dorilar, oshqozon osti bezi kasalliklari.",
    ru: 'Сахарный диабет, стресс, инфекция, некоторые лекарства, заболевания поджелудочной железы.',
    en: 'Diabetes, stress, infection, certain medications, pancreatic diseases.'
  },
  actions: {
    uz: 'Shakar va uglevodlarni kamaytiring, jismoniy faollikni oshiring, endokrinologga murojaat qiling, HbA1c testini topshiring.',
    ru: 'Уменьшите потребление сахара и углеводов, увеличьте физическую активность, обратитесь к эндокринологу, сдайте тест HbA1c.',
    en: 'Reduce sugar and carbohydrate intake, increase physical activity, consult an endocrinologist, take HbA1c test.'
  }
},
{
  id: 'dev-4',
  parameter: 'Xolesterin',
  direction: 'high',
  causes: {
    uz: "Noto'g'ri ovqatlanish, kam harakatlanish, irsiyat, semizlik, qalqonsimon bez kasalliklari.",
    ru: 'Неправильное питание, малоподвижный образ жизни, наследственность, ожирение, заболевания щитовидной железы.',
    en: 'Poor diet, sedentary lifestyle, genetics, obesity, thyroid diseases.'
  },
  actions: {
    uz: "Yog'li ovqatlarni kamaytiring, ko'proq sabzavot va mevalar iste'mol qiling, sport bilan shug'ullaning, kardiologga murojaat qiling.",
    ru: 'Уменьшите жирную пищу, ешьте больше овощей и фруктов, занимайтесь спортом, обратитесь к кардиологу.',
    en: 'Reduce fatty foods, eat more vegetables and fruits, exercise regularly, consult a cardiologist.'
  }
},
{
  id: 'dev-5',
  parameter: 'TSH',
  direction: 'high',
  causes: {
    uz: 'Gipotireoz (qalqonsimon bez funktsiyasi pasayishi), Hashimoto kasalligi, yod tanqisligi.',
    ru: 'Гипотиреоз (снижение функции щитовидной железы), болезнь Хашимото, дефицит йода.',
    en: "Hypothyroidism (underactive thyroid), Hashimoto's disease, iodine deficiency."
  },
  actions: {
    uz: "Endokrinologga murojaat qiling, T3 va T4 testlarini topshiring, yodga boy ovqatlar iste'mol qiling.",
    ru: 'Обратитесь к эндокринологу, сдайте анализы T3 и T4, употребляйте продукты, богатые йодом.',
    en: 'Consult an endocrinologist, take T3 and T4 tests, eat iodine-rich foods.'
  }
},
{
  id: 'dev-6',
  parameter: 'TSH',
  direction: 'low',
  causes: {
    uz: "Gipertireoz (qalqonsimon bez funktsiyasi oshishi), Graves kasalligi, qalqonsimon bez yallig'lanishi.",
    ru: 'Гипертиреоз (повышение функции щитовидной железы), болезнь Грейвса, воспаление щитовидной железы.',
    en: "Hyperthyroidism (overactive thyroid), Graves' disease, thyroid inflammation."
  },
  actions: {
    uz: "Endokrinologga zudlik bilan murojaat qiling, qo'shimcha gormon testlarini topshiring.",
    ru: 'Срочно обратитесь к эндокринологу, сдайте дополнительные гормональные тесты.',
    en: 'Urgently consult an endocrinologist, take additional hormone tests.'
  }
},
{
  id: 'dev-7',
  parameter: 'Vitamin D',
  direction: 'low',
  causes: {
    uz: "Quyosh nurining yetishmasligi, noto'g'ri ovqatlanish, buyrak kasalliklari, so'rilish buzilishi.",
    ru: 'Недостаток солнечного света, неправильное питание, заболевания почек, нарушение всасывания.',
    en: 'Insufficient sunlight, poor diet, kidney diseases, malabsorption.'
  },
  actions: {
    uz: "Quyoshda ko'proq bo'ling, Vitamin D preparatlari qabul qiling, baliq va sut mahsulotlari iste'mol qiling.",
    ru: 'Больше бывайте на солнце, принимайте препараты витамина D, употребляйте рыбу и молочные продукты.',
    en: 'Spend more time in sunlight, take Vitamin D supplements, eat fish and dairy products.'
  }
}];

export function LabReferencePage() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<LabTab>('blood');
  const [searchQuery, setSearchQuery] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [expandedGlossary, setExpandedGlossary] = useState<string | null>(null);
  const [expandedDeviation, setExpandedDeviation] = useState<string | null>(
    null
  );
  const tabs: {
    id: LabTab;
    labelKey: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'blood',
    labelKey: 'labRef.bloodNorms',
    icon: <DropletsIcon className="w-4 h-4" />
  },
  {
    id: 'vitamins',
    labelKey: 'labRef.vitaminNorms',
    icon: <PillIcon className="w-4 h-4" />
  },
  {
    id: 'hormones',
    labelKey: 'labRef.hormoneNorms',
    icon: <ActivityIcon className="w-4 h-4" />
  },
  {
    id: 'glossary',
    labelKey: 'labRef.glossary',
    icon: <BookOpenIcon className="w-4 h-4" />
  },
  {
    id: 'deviations',
    labelKey: 'labRef.deviationExplanation',
    icon: <AlertTriangleIcon className="w-4 h-4" />
  }];

  const filteredBloodNorms = useMemo(() => {
    if (!searchQuery) return bloodNorms;
    const q = searchQuery.toLowerCase();
    return bloodNorms.filter((n) => n.parameter.toLowerCase().includes(q));
  }, [searchQuery]);
  const filteredVitaminNorms = useMemo(() => {
    if (!searchQuery) return vitaminNorms;
    const q = searchQuery.toLowerCase();
    return vitaminNorms.filter((n) => n.name.toLowerCase().includes(q));
  }, [searchQuery]);
  const filteredHormoneNorms = useMemo(() => {
    if (!searchQuery) return hormoneNorms;
    const q = searchQuery.toLowerCase();
    return hormoneNorms.filter((n) => n.name.toLowerCase().includes(q));
  }, [searchQuery]);
  const filteredGlossary = useMemo(() => {
    if (!searchQuery) return glossaryData;
    const q = searchQuery.toLowerCase();
    return glossaryData.filter(
      (g) =>
      g.term.toLowerCase().includes(q) ||
      g.definition[language].toLowerCase().includes(q)
    );
  }, [searchQuery, language]);
  const groupedGlossary = useMemo(() => {
    const groups: Record<string, GlossaryEntry[]> = {};
    filteredGlossary.forEach((entry) => {
      const letter = entry.term[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(entry);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredGlossary]);
  const genderLabel = (g: Gender) => t(`labRef.${g}`);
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
            <span className="text-white font-medium">{t('labRef.title')}</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
              <BeakerIcon className="w-6 h-6 text-teal-300" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {t('labRef.title')}
            </h1>
          </div>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            {language === 'uz' ?
            "Tibbiy tahlil ko'rsatkichlari, normal qiymatlar va ularning izohlari haqida to'liq ma'lumot." :
            language === 'ru' ?
            'Полная информация о показателях медицинских анализов, нормальных значениях и их интерпретации.' :
            'Complete information about medical test indicators, normal values, and their interpretation.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('common.search') + '...'}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400 shadow-sm" />

        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-6 scrollbar-hide">
          {tabs.map((tab) =>
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSearchQuery('');
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20' : 'bg-white text-gray-600 border border-gray-200 hover:border-teal-200 hover:text-teal-700'}`}>

              {tab.icon}
              {t(tab.labelKey)}
            </button>
          )}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* BLOOD NORMS */}
          {activeTab === 'blood' &&
          <motion.div
            key="blood"
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -12
            }}
            transition={{
              duration: 0.25
            }}>

              {/* Gender Filter */}
              <div className="flex items-center gap-2 mb-5">
                {(['male', 'female', 'children'] as Gender[]).map((g) =>
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${gender === g ? 'bg-navy-800 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-navy-300'}`}>

                    {genderLabel(g)}
                  </button>
              )}
              </div>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Parametr' :
                        language === 'ru' ?
                        'Параметр' :
                        'Parameter'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Birlik' :
                        language === 'ru' ?
                        'Единица' :
                        'Unit'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Normal qiymat' :
                        language === 'ru' ?
                        'Нормальное значение' :
                        'Normal Range'}{' '}
                          ({genderLabel(gender)})
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBloodNorms.map((norm, idx) =>
                    <tr
                      key={norm.parameter}
                      className={`border-b border-gray-50 ${idx % 2 === 1 ? 'bg-gray-50/50' : ''}`}>

                          <td className="px-5 py-3.5 font-medium text-gray-800">
                            {norm.parameter}
                          </td>
                          <td className="px-5 py-3.5 text-gray-500">
                            {norm.unit}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="inline-flex items-center px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-200">
                              {norm[gender]}
                            </span>
                          </td>
                        </tr>
                    )}
                    </tbody>
                  </table>
                </div>
                {filteredBloodNorms.length === 0 &&
              <div className="p-10 text-center text-gray-400 text-sm">
                    {language === 'uz' ?
                'Natija topilmadi' :
                language === 'ru' ?
                'Результатов не найдено' :
                'No results found'}
                  </div>
              }
              </div>
            </motion.div>
          }

          {/* VITAMIN NORMS */}
          {activeTab === 'vitamins' &&
          <motion.div
            key="vitamins"
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -12
            }}
            transition={{
              duration: 0.25
            }}>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Vitamin' :
                        language === 'ru' ?
                        'Витамин' :
                        'Vitamin'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Birlik' :
                        language === 'ru' ?
                        'Единица' :
                        'Unit'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Normal qiymat' :
                        language === 'ru' ?
                        'Нормальное значение' :
                        'Normal Range'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Tanqislik chegarasi' :
                        language === 'ru' ?
                        'Порог дефицита' :
                        'Deficiency Threshold'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredVitaminNorms.map((norm, idx) =>
                    <tr
                      key={norm.name}
                      className={`border-b border-gray-50 ${idx % 2 === 1 ? 'bg-gray-50/50' : ''}`}>

                          <td className="px-5 py-3.5 font-medium text-gray-800">
                            <div className="flex items-center gap-2">
                              {norm.name}
                              <button
                            className="text-gray-400 hover:text-teal-600 transition-colors"
                            title={
                            glossaryData.find((g) =>
                            g.term.includes(norm.name.split(' ')[0])
                            )?.definition[language] || ''
                            }>

                                <InfoIcon className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-gray-500">
                            {norm.unit}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="inline-flex items-center px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-200">
                              {norm.normalRange}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="inline-flex items-center px-3 py-1 bg-red-50 text-red-600 text-sm font-semibold rounded-lg border border-red-200">
                              {norm.deficiency}
                            </span>
                          </td>
                        </tr>
                    )}
                    </tbody>
                  </table>
                </div>
                {filteredVitaminNorms.length === 0 &&
              <div className="p-10 text-center text-gray-400 text-sm">
                    {language === 'uz' ?
                'Natija topilmadi' :
                language === 'ru' ?
                'Результатов не найдено' :
                'No results found'}
                  </div>
              }
              </div>
            </motion.div>
          }

          {/* HORMONE NORMS */}
          {activeTab === 'hormones' &&
          <motion.div
            key="hormones"
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -12
            }}
            transition={{
              duration: 0.25
            }}>

              <div className="flex items-center gap-2 mb-5">
                {(['male', 'female', 'children'] as Gender[]).map((g) =>
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${gender === g ? 'bg-navy-800 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-navy-300'}`}>

                    {genderLabel(g)}
                  </button>
              )}
              </div>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Gormon' :
                        language === 'ru' ?
                        'Гормон' :
                        'Hormone'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Birlik' :
                        language === 'ru' ?
                        'Единица' :
                        'Unit'}
                        </th>
                        <th className="text-left px-5 py-3.5 font-semibold text-gray-700">
                          {language === 'uz' ?
                        'Normal qiymat' :
                        language === 'ru' ?
                        'Нормальное значение' :
                        'Normal Range'}{' '}
                          ({genderLabel(gender)})
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHormoneNorms.map((norm, idx) =>
                    <tr
                      key={norm.name}
                      className={`border-b border-gray-50 ${idx % 2 === 1 ? 'bg-gray-50/50' : ''}`}>

                          <td className="px-5 py-3.5 font-medium text-gray-800">
                            {norm.name}
                          </td>
                          <td className="px-5 py-3.5 text-gray-500">
                            {norm.unit}
                          </td>
                          <td className="px-5 py-3.5">
                            {norm[gender] === '-' ?
                        <span className="text-gray-400 italic text-xs">
                                N/A
                              </span> :

                        <span className="inline-flex items-center px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-200">
                                {norm[gender]}
                              </span>
                        }
                          </td>
                        </tr>
                    )}
                    </tbody>
                  </table>
                </div>
                {filteredHormoneNorms.length === 0 &&
              <div className="p-10 text-center text-gray-400 text-sm">
                    {language === 'uz' ?
                'Natija topilmadi' :
                language === 'ru' ?
                'Результатов не найдено' :
                'No results found'}
                  </div>
              }
              </div>
            </motion.div>
          }

          {/* GLOSSARY */}
          {activeTab === 'glossary' &&
          <motion.div
            key="glossary"
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -12
            }}
            transition={{
              duration: 0.25
            }}>

              {groupedGlossary.length > 0 ?
            <div className="space-y-6">
                  {groupedGlossary.map(([letter, entries]) =>
              <div key={letter}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-9 h-9 rounded-lg bg-navy-800 text-white flex items-center justify-center font-bold text-sm">
                          {letter}
                        </span>
                        <div className="flex-1 h-px bg-gray-200" />
                      </div>
                      <div className="space-y-2">
                        {entries.map((entry) =>
                  <button
                    key={entry.term}
                    onClick={() =>
                    setExpandedGlossary(
                      expandedGlossary === entry.term ?
                      null :
                      entry.term
                    )
                    }
                    className="w-full text-left bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-shadow hover:shadow-md">

                            <div className="flex items-center justify-between px-5 py-3.5">
                              <span className="font-semibold text-gray-800 text-sm">
                                {entry.term}
                              </span>
                              <ChevronDownIcon
                        className={`w-4 h-4 text-gray-400 transition-transform ${expandedGlossary === entry.term ? 'rotate-180' : ''}`} />

                            </div>
                            <AnimatePresence>
                              {expandedGlossary === entry.term &&
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0
                        }}
                        animate={{
                          height: 'auto',
                          opacity: 1
                        }}
                        exit={{
                          height: 0,
                          opacity: 0
                        }}
                        transition={{
                          duration: 0.2
                        }}
                        className="overflow-hidden">

                                  <div className="px-5 pb-4 pt-0">
                                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-3">
                                      {entry.definition[language]}
                                    </p>
                                  </div>
                                </motion.div>
                      }
                            </AnimatePresence>
                          </button>
                  )}
                      </div>
                    </div>
              )}
                </div> :

            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 text-sm">
                  {language === 'uz' ?
              'Natija topilmadi' :
              language === 'ru' ?
              'Результатов не найдено' :
              'No results found'}
                </div>
            }
            </motion.div>
          }

          {/* DEVIATIONS */}
          {activeTab === 'deviations' &&
          <motion.div
            key="deviations"
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -12
            }}
            transition={{
              duration: 0.25
            }}>

              <div className="space-y-3">
                {deviationData.map((dev) =>
              <div
                key={dev.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">

                    <button
                  onClick={() =>
                  setExpandedDeviation(
                    expandedDeviation === dev.id ? null : dev.id
                  )
                  }
                  className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${dev.direction === 'high' ? 'hover:bg-red-50/50' : 'hover:bg-amber-50/50'}`}>

                      <div className="flex items-center gap-3">
                        <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${dev.direction === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>

                          {dev.direction === 'high' ?
                      <TrendingUpIcon className="w-5 h-5" /> :

                      <TrendingDownIcon className="w-5 h-5" />
                      }
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">
                            {dev.parameter}{' '}
                            <span
                          className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full ml-1 ${dev.direction === 'high' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>

                              {dev.direction === 'high' ?
                          language === 'uz' ?
                          '↑ Yuqori' :
                          language === 'ru' ?
                          '↑ Высокий' :
                          '↑ High' :
                          language === 'uz' ?
                          '↓ Past' :
                          language === 'ru' ?
                          '↓ Низкий' :
                          '↓ Low'}
                            </span>
                          </p>
                        </div>
                      </div>
                      <ChevronDownIcon
                    className={`w-4.5 h-4.5 text-gray-400 transition-transform flex-shrink-0 ${expandedDeviation === dev.id ? 'rotate-180' : ''}`} />

                    </button>
                    <AnimatePresence>
                      {expandedDeviation === dev.id &&
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1
                    }}
                    exit={{
                      height: 0,
                      opacity: 0
                    }}
                    transition={{
                      duration: 0.2
                    }}
                    className="overflow-hidden">

                          <div className="px-5 pb-5 space-y-3">
                            <div className="bg-gray-50 rounded-xl p-4">
                              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                {language === 'uz' ?
                          "Mumkin bo'lgan sabablar" :
                          language === 'ru' ?
                          'Возможные причины' :
                          'Possible Causes'}
                              </h4>
                              <p className="text-sm text-gray-700 leading-relaxed">
                                {dev.causes[language]}
                              </p>
                            </div>
                            <div
                        className={`rounded-xl p-4 ${dev.direction === 'high' ? 'bg-red-50 border border-red-100' : 'bg-amber-50 border border-amber-100'}`}>

                              <h4
                          className={`text-xs font-semibold uppercase tracking-wide mb-2 ${dev.direction === 'high' ? 'text-red-600' : 'text-amber-600'}`}>

                                {language === 'uz' ?
                          'Nima qilish kerak' :
                          language === 'ru' ?
                          'Что делать' :
                          'What to Do'}
                              </h4>
                              <p
                          className={`text-sm leading-relaxed ${dev.direction === 'high' ? 'text-red-700' : 'text-amber-700'}`}>

                                {dev.actions[language]}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                  }
                    </AnimatePresence>
                  </div>
              )}
              </div>

              {/* Disclaimer */}
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                <AlertTriangleIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 leading-relaxed">
                  {language === 'uz' ?
                "Bu ma'lumotlar faqat ma'lumot berish maqsadida taqdim etilgan. O'z-o'zini davolashga urinmang. Har doim shifokoringiz bilan maslahatlashing." :
                language === 'ru' ?
                'Эта информация предоставлена только в информационных целях. Не занимайтесь самолечением. Всегда консультируйтесь с врачом.' :
                'This information is provided for informational purposes only. Do not self-medicate. Always consult your doctor.'}
                </p>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </main>);

}
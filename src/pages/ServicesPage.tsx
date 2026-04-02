import React, { useState, Children, Component } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DropletsIcon,
  MicroscopeIcon,
  ActivityIcon,
  FlaskConicalIcon,
  DnaIcon,
  ShieldCheckIcon,
  HeartPulseIcon,
  SearchIcon,
  ChevronRightIcon,
  HomeIcon,
  XIcon,
  ClockIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  BanknoteIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services as serviceData } from '../data/mockData';
import { Language } from '../data/translations';
interface Trilingual {
  uz: string;
  ru: string;
  en: string;
}
const iconMap: Record<
  string,
  ComponentType<{
    className?: string;
  }>> =
{
  Droplets: DropletsIcon,
  Microscope: MicroscopeIcon,
  Activity: ActivityIcon,
  FlaskConical: FlaskConicalIcon,
  Dna: DnaIcon,
  ShieldCheck: ShieldCheckIcon,
  HeartPulse: HeartPulseIcon
};
const colorMap: Record<
  string,
  {
    bg: string;
    text: string;
    gradient: string;
    light: string;
  }> =
{
  Droplets: {
    bg: 'bg-red-50',
    text: 'text-red-600',
    gradient: 'from-red-500 to-red-600',
    light: 'bg-red-100'
  },
  Microscope: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    gradient: 'from-blue-500 to-blue-600',
    light: 'bg-blue-100'
  },
  Activity: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    gradient: 'from-purple-500 to-purple-600',
    light: 'bg-purple-100'
  },
  FlaskConical: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    gradient: 'from-amber-500 to-amber-600',
    light: 'bg-amber-100'
  },
  Dna: {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    gradient: 'from-teal-500 to-teal-600',
    light: 'bg-teal-100'
  },
  ShieldCheck: {
    bg: 'bg-green-50',
    text: 'text-green-600',
    gradient: 'from-green-500 to-green-600',
    light: 'bg-green-100'
  },
  HeartPulse: {
    bg: 'bg-pink-50',
    text: 'text-pink-600',
    gradient: 'from-pink-500 to-pink-600',
    light: 'bg-pink-100'
  }
};
interface ServiceDetail {
  included: Trilingual[];
  preparation: Trilingual;
  turnaround: Trilingual;
  priceRange: string;
}
const serviceDetails: Record<string, ServiceDetail> = {
  'svc-001': {
    included: [
    {
      uz: 'Hemoglobin darajasi',
      ru: 'Уровень гемоглобина',
      en: 'Hemoglobin level'
    },
    {
      uz: 'Eritrotsitlar soni',
      ru: 'Количество эритроцитов',
      en: 'Red blood cell count'
    },
    {
      uz: 'Leykotsitlar soni',
      ru: 'Количество лейкоцитов',
      en: 'White blood cell count'
    },
    {
      uz: 'Trombotsitlar',
      ru: 'Тромбоциты',
      en: 'Platelets'
    },
    {
      uz: 'ESR (erish tezligi)',
      ru: 'СОЭ',
      en: 'ESR (sedimentation rate)'
    }],

    preparation: {
      uz: 'Och qoringa, ertalab 7-10 orasida',
      ru: 'Натощак, утром с 7 до 10',
      en: 'Fasting, morning 7-10 AM'
    },
    turnaround: {
      uz: '2-4 soat',
      ru: '2-4 часа',
      en: '2-4 hours'
    },
    priceRange: '35,000 - 85,000 UZS'
  },
  'svc-002': {
    included: [
    {
      uz: 'COVID-19 PCR',
      ru: 'ПЦР COVID-19',
      en: 'COVID-19 PCR'
    },
    {
      uz: 'Gepatit B/C',
      ru: 'Гепатит B/C',
      en: 'Hepatitis B/C'
    },
    {
      uz: 'OITS testi',
      ru: 'Тест на ВИЧ',
      en: 'HIV test'
    },
    {
      uz: 'Tuberkulyoz',
      ru: 'Туберкулёз',
      en: 'Tuberculosis'
    }],

    preparation: {
      uz: 'Maxsus tayyorgarlik talab etilmaydi',
      ru: 'Специальная подготовка не требуется',
      en: 'No special preparation required'
    },
    turnaround: {
      uz: '24-48 soat',
      ru: '24-48 часов',
      en: '24-48 hours'
    },
    priceRange: '120,000 - 250,000 UZS'
  },
  'svc-003': {
    included: [
    {
      uz: 'TSH (tireotrop gormon)',
      ru: 'ТТГ',
      en: 'TSH'
    },
    {
      uz: 'T3, T4 erkin',
      ru: 'Т3, Т4 свободный',
      en: 'Free T3, T4'
    },
    {
      uz: 'Kortizol',
      ru: 'Кортизол',
      en: 'Cortisol'
    },
    {
      uz: 'Insulin',
      ru: 'Инсулин',
      en: 'Insulin'
    },
    {
      uz: 'Testosteron / Estradiol',
      ru: 'Тестостерон / Эстрадиол',
      en: 'Testosterone / Estradiol'
    }],

    preparation: {
      uz: 'Och qoringa, ertalab 8-10 orasida',
      ru: 'Натощак, утром с 8 до 10',
      en: 'Fasting, morning 8-10 AM'
    },
    turnaround: {
      uz: '1-2 kun',
      ru: '1-2 дня',
      en: '1-2 days'
    },
    priceRange: '80,000 - 200,000 UZS'
  },
  'svc-004': {
    included: [
    {
      uz: 'Glukoza',
      ru: 'Глюкоза',
      en: 'Glucose'
    },
    {
      uz: 'Xolesterin',
      ru: 'Холестерин',
      en: 'Cholesterol'
    },
    {
      uz: 'ALT / AST',
      ru: 'АЛТ / АСТ',
      en: 'ALT / AST'
    },
    {
      uz: 'Bilirubin',
      ru: 'Билирубин',
      en: 'Bilirubin'
    },
    {
      uz: 'Kreatinin',
      ru: 'Креатинин',
      en: 'Creatinine'
    }],

    preparation: {
      uz: 'Och qoringa, 8-12 soat ovqatlanmasdan',
      ru: 'Натощак, 8-12 часов без еды',
      en: 'Fasting, 8-12 hours without food'
    },
    turnaround: {
      uz: '3-6 soat',
      ru: '3-6 часов',
      en: '3-6 hours'
    },
    priceRange: '50,000 - 150,000 UZS'
  },
  'svc-005': {
    included: [
    {
      uz: 'BRCA1/BRCA2 mutatsiyalari',
      ru: 'Мутации BRCA1/BRCA2',
      en: 'BRCA1/BRCA2 mutations'
    },
    {
      uz: 'Factor V Leiden',
      ru: 'Фактор V Лейден',
      en: 'Factor V Leiden'
    },
    {
      uz: 'Kariotiplashtirish',
      ru: 'Кариотипирование',
      en: 'Karyotyping'
    },
    {
      uz: 'Farmakogenetika',
      ru: 'Фармакогенетика',
      en: 'Pharmacogenetics'
    }],

    preparation: {
      uz: 'Maxsus tayyorgarlik talab etilmaydi',
      ru: 'Специальная подготовка не требуется',
      en: 'No special preparation required'
    },
    turnaround: {
      uz: '7-14 kun',
      ru: '7-14 дней',
      en: '7-14 days'
    },
    priceRange: '500,000 - 2,000,000 UZS'
  },
  'svc-006': {
    included: [
    {
      uz: 'COVID-19 antigen testi',
      ru: 'Антиген-тест COVID-19',
      en: 'COVID-19 antigen test'
    },
    {
      uz: 'Antitanalar (IgG/IgM)',
      ru: 'Антитела (IgG/IgM)',
      en: 'Antibodies (IgG/IgM)'
    },
    {
      uz: 'Gripp A/B',
      ru: 'Грипп A/B',
      en: 'Influenza A/B'
    }],

    preparation: {
      uz: 'Maxsus tayyorgarlik talab etilmaydi',
      ru: 'Специальная подготовка не требуется',
      en: 'No special preparation required'
    },
    turnaround: {
      uz: '15 daqiqa - 24 soat',
      ru: '15 минут - 24 часа',
      en: '15 minutes - 24 hours'
    },
    priceRange: '50,000 - 180,000 UZS'
  },
  'svc-007': {
    included: [
    {
      uz: 'Umumiy qon tahlili',
      ru: 'Общий анализ крови',
      en: 'Complete blood count'
    },
    {
      uz: 'Biokimyoviy panel',
      ru: 'Биохимическая панель',
      en: 'Biochemical panel'
    },
    {
      uz: 'Gormonal tekshiruv',
      ru: 'Гормональное обследование',
      en: 'Hormonal screening'
    },
    {
      uz: 'Vitamin D',
      ru: 'Витамин D',
      en: 'Vitamin D'
    },
    {
      uz: 'EKG',
      ru: 'ЭКГ',
      en: 'ECG'
    }],

    preparation: {
      uz: 'Och qoringa, ertalab kelish tavsiya etiladi',
      ru: 'Натощак, рекомендуется прийти утром',
      en: 'Fasting, morning visit recommended'
    },
    turnaround: {
      uz: '1-2 kun',
      ru: '1-2 дня',
      en: '1-2 days'
    },
    priceRange: '250,000 - 800,000 UZS'
  }
};
export function ServicesPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const tri = (obj: Trilingual) => obj[language];
  const filteredServices = serviceData.filter((svc) => {
    const title = t(svc.titleKey).toLowerCase();
    const desc = t(svc.descKey).toLowerCase();
    const q = searchQuery.toLowerCase();
    return title.includes(q) || desc.includes(q);
  });
  const selectedSvc = selectedService ?
  serviceData.find((s) => s.id === selectedService) :
  null;
  const selectedDetail = selectedService ?
  serviceDetails[selectedService] :
  null;
  return (
    <main id="main-content" className="w-full min-h-screen bg-white">
      {/* Hero */}
      <section className="relative px-4 py-16 overflow-hidden text-white bg-gradient-to-br from-navy-800 via-navy-800 to-teal-900">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.nav
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="flex items-center gap-2 mb-6 text-sm text-slate-300"
            aria-label="Breadcrumb">

            <Link
              to="/"
              className="flex items-center gap-1 transition-colors hover:text-white">

              <HomeIcon className="w-3.5 h-3.5" />
              {t('nav.home')}
            </Link>
            <ChevronRightIcon className="w-3.5 h-3.5" />
            <span className="font-medium text-white">{t('nav.services')}</span>
          </motion.nav>
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="mb-3 text-3xl font-bold sm:text-4xl">

            {t('services.title')}
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}
            className="max-w-2xl text-lg text-slate-300">

            {t('services.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Search */}
      <section className="px-4 py-8 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('common.search') + '...'}
              className="w-full py-3 pl-12 pr-4 text-sm transition-colors border border-gray-200 rounded-xl bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400"
              aria-label={t('common.search')} />

          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {
                opacity: 0
              },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredServices.map((svc) => {
              const IconComp = iconMap[svc.icon] || HeartPulseIcon;
              const colors = colorMap[svc.icon] || colorMap.HeartPulse;
              const detail = serviceDetails[svc.id];
              return (
                <motion.div
                  key={svc.id}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 20
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.4
                      }
                    }
                  }}>

                  <button
                    onClick={() => setSelectedService(svc.id)}
                    className="w-full p-6 text-left transition-all duration-200 bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md hover:border-gray-200 group focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                    aria-label={`${t(svc.titleKey)} - ${t('services.learnMore')}`}>

                    <div
                      className={`w-13 h-13 rounded-xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>

                      <IconComp className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-teal-700">
                      {t(svc.titleKey)}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-500">
                      {t(svc.descKey)}
                    </p>
                    {detail &&
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <ClockIcon className="w-3.5 h-3.5" />
                          {tri(detail.turnaround)}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-medium text-teal-600">
                          {t('services.learnMore')}
                          <ChevronRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    }
                  </button>
                </motion.div>);

            })}
          </motion.div>

          {filteredServices.length === 0 &&
          <div className="py-16 text-center">
              <SearchIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500">
                {language === 'uz' ?
              'Hech narsa topilmadi' :
              language === 'ru' ?
              'Ничего не найдено' :
              'Nothing found'}
              </p>
            </div>
          }
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSvc && selectedDetail &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}>

            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            transition={{
              duration: 0.25
            }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedSvc.titleKey)}>

              {(() => {
              const IconComp = iconMap[selectedSvc.icon] || HeartPulseIcon;
              const colors = colorMap[selectedSvc.icon] || colorMap.HeartPulse;
              return (
                <>
                    {/* Header */}
                    <div
                    className={`p-6 bg-gradient-to-r ${colors.gradient} text-white relative`}>

                      <button
                      onClick={() => setSelectedService(null)}
                      className="absolute flex items-center justify-center w-8 h-8 transition-colors rounded-full top-4 right-4 bg-white/20 backdrop-blur hover:bg-white/30"
                      aria-label={t('common.cancel')}>

                        <XIcon className="w-4 h-4" />
                      </button>
                      <div className="flex items-center justify-center mb-4 w-14 h-14 rounded-xl bg-white/20 backdrop-blur">
                        <IconComp className="text-white w-7 h-7" />
                       
                      </div>
                      <h2 className="text-xl font-bold">
                        {t(selectedSvc.titleKey)}
                      </h2>
                      <p className="mt-1 text-sm text-white/80">
                        {t(selectedSvc.descKey)}
                      </p>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                      {/* What's included */}
                      <div>
                        <h3 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-900">
                          <CheckCircleIcon className="w-4 h-4 text-green-500" />
                          {language === 'uz' ?
                        'Nimalar kiradi' :
                        language === 'ru' ?
                        'Что включено' :
                        "What's Included"}
                        </h3>
                        <ul className="space-y-2">
                          {selectedDetail.included.map((item, i) =>
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-sm text-gray-600">

                              <div
                            className={`w-1.5 h-1.5 rounded-full ${colors.light}`} />

                              {tri(item)}
                            </li>
                        )}
                        </ul>
                      </div>

                      {/* Preparation */}
                      <div>
                        <h3 className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-900">
                          <AlertCircleIcon className="w-4 h-4 text-amber-500" />
                          {language === 'uz' ?
                        'Tayyorgarlik' :
                        language === 'ru' ?
                        'Подготовка' :
                        'Preparation'}
                        </h3>
                        <p className="p-3 text-sm text-gray-600 rounded-lg bg-amber-50">
                          {tri(selectedDetail.preparation)}
                        </p>
                      </div>

                      {/* Turnaround & Price */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-gray-50">
                          <div className="flex items-center gap-2 mb-1">
                            <ClockIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-xs font-medium text-gray-500">
                              {language === 'uz' ?
                            'Natija muddati' :
                            language === 'ru' ?
                            'Срок результата' :
                            'Turnaround'}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {tri(selectedDetail.turnaround)}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-gray-50">
                          <div className="flex items-center gap-2 mb-1">
                            <BanknoteIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-xs font-medium text-gray-500">
                              {language === 'uz' ?
                            'Narx' :
                            language === 'ru' ?
                            'Цена' :
                            'Price'}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedDetail.priceRange}
                          </p>
                        </div>
                      </div>

                      {/* CTA */}
                      {/* <Link
                      to="/checkout"
                      className="block w-full px-4 py-3 font-semibold text-center text-white transition-colors bg-teal-600 shadow-sm hover:bg-teal-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2">

                        {language === 'uz' ?
                      "Buyurtma berish" :
                      language === 'ru' ?
                      'Разместить заказ' :
                      'Place an order'}
                      </Link> */}



                        <Link
                          to="/checkout"
                          onClick={() => {
                            if (selectedSvc && selectedDetail) {
                              localStorage.setItem(
                                "checkout",
                                JSON.stringify({
                                  name: t(selectedSvc.titleKey),
                                  description: t(selectedSvc.descKey),
                                  price: selectedDetail.priceRange
                                })
                              );
                            }
                          }}
                          className="block w-full px-4 py-3 font-semibold text-center text-white transition-colors bg-teal-600 shadow-sm hover:bg-teal-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                        >
                          {language === 'uz' ? "Buyurtma berish" : language === 'ru' ? 'Разместить заказ' : 'Place an order'}
                        </Link>
                    </div>
                  </>);

            })()}
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </main>);

}
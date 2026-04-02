import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  ZapIcon,
  GlobeIcon,
  LockIcon,
  UsersIcon,
  BuildingIcon,
  FileTextIcon,
  AwardIcon,
  HeartPulseIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  HomeIcon,
  ScaleIcon,
  BookOpenIcon,
  HandshakeIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../data/translations';
interface Trilingual {
  uz: string;
  ru: string;
  en: string;
}
function useTri(language: Language) {
  return (obj: Trilingual) => obj[language];
}
const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};
const staggerContainer = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15
    }
  }
};
const staggerItem = {
  hidden: {
    opacity: 0,
    y: 20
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
export function AboutPage() {
  const { t, language } = useLanguage();
  const tri = useTri(language);
  const pageTitle: Trilingual = {
    uz: 'Portal haqida',
    ru: 'О портале',
    en: 'About the Portal'
  };
  const features = [
  {
    icon: ShieldCheckIcon,
    title: {
      uz: 'Xavfsiz',
      ru: 'Безопасно',
      en: 'Secure'
    },
    desc: {
      uz: "Barcha ma'lumotlar shifrlangan holda saqlanadi va HIPAA/GDPR standartlariga mos",
      ru: 'Все данные хранятся в зашифрованном виде и соответствуют стандартам HIPAA/GDPR',
      en: 'All data is stored encrypted and compliant with HIPAA/GDPR standards'
    },
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: ZapIcon,
    title: {
      uz: 'Tez',
      ru: 'Быстро',
      en: 'Fast'
    },
    desc: {
      uz: "Natijalar real vaqtda yangilanadi va bir necha soniyada ko'rsatiladi",
      ru: 'Результаты обновляются в реальном времени и отображаются за секунды',
      en: 'Results update in real-time and display within seconds'
    },
    color: 'bg-amber-50 text-amber-600'
  },
  {
    icon: CheckCircleIcon,
    title: {
      uz: 'Ishonchli',
      ru: 'Надёжно',
      en: 'Reliable'
    },
    desc: {
      uz: "99.9% uptime kafolati va doimiy monitoring tizimi bilan ta'minlangan",
      ru: 'Гарантия 99.9% uptime и постоянная система мониторинга',
      en: '99.9% uptime guarantee with constant monitoring system'
    },
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: GlobeIcon,
    title: {
      uz: 'Qulay',
      ru: 'Удобно',
      en: 'Accessible'
    },
    desc: {
      uz: 'Istalgan qurilmadan, istalgan joydan foydalanish imkoniyati. 3 tilda mavjud',
      ru: 'Доступ с любого устройства, из любой точки. Доступно на 3 языках',
      en: 'Access from any device, anywhere. Available in 3 languages'
    },
    color: 'bg-purple-50 text-purple-600'
  }];

  const legalDocs = [
  {
    title: {
      uz: "O'zbekiston Respublikasi \"Fuqarolarning sog'lig'ini saqlash to'g'risida\"gi qonuni",
      ru: 'Закон Республики Узбекистан «Об охране здоровья граждан»',
      en: "Law of the Republic of Uzbekistan 'On Protection of Citizens' Health'"
    },
    date: '2019-12-15'
  },
  {
    title: {
      uz: "\"Shaxsga doir ma'lumotlar to'g'risida\"gi qonun",
      ru: 'Закон «О персональных данных»',
      en: "Law 'On Personal Data'"
    },
    date: '2019-07-02'
  },
  {
    title: {
      uz: '"Elektron hukumat to\'g\'risida"gi qaror',
      ru: 'Постановление «Об электронном правительстве»',
      en: "Resolution 'On E-Government'"
    },
    date: '2020-04-28'
  },
  {
    title: {
      uz: "Tibbiy laboratoriya xizmatlari standartlari (O'zDSt 3456:2023)",
      ru: 'Стандарты медицинских лабораторных услуг (ОзДСт 3456:2023)',
      en: 'Medical Laboratory Services Standards (UzDSt 3456:2023)'
    },
    date: '2023-01-10'
  },
  {
    title: {
      uz: '"Raqamli sog\'liqni saqlash" dasturi',
      ru: 'Программа «Цифровое здравоохранение»',
      en: "'Digital Healthcare' Program"
    },
    date: '2023-06-15'
  }];

  const certificates = [
  {
    name: 'ISO 15189:2022',
    desc: {
      uz: 'Tibbiy laboratoriyalar — Sifat va kompetentsiya talablari',
      ru: 'Медицинские лаборатории — Требования к качеству и компетентности',
      en: 'Medical laboratories — Requirements for quality and competence'
    },
    icon: AwardIcon,
    color: 'from-blue-500 to-blue-600'
  },
  {
    name: 'HIPAA',
    desc: {
      uz: "Sog'liqni saqlash ma'lumotlarini himoya qilish standarti",
      ru: 'Стандарт защиты медицинской информации',
      en: 'Health Information Protection Standard'
    },
    icon: ShieldCheckIcon,
    color: 'from-teal-500 to-teal-600'
  },
  {
    name: 'GDPR',
    desc: {
      uz: "Umumiy ma'lumotlarni himoya qilish reglamenti",
      ru: 'Общий регламент защиты данных',
      en: 'General Data Protection Regulation'
    },
    icon: LockIcon,
    color: 'from-purple-500 to-purple-600'
  },
  {
    name: 'SSL/TLS',
    desc: {
      uz: "256-bit shifrlash bilan xavfsiz ma'lumot uzatish",
      ru: 'Безопасная передача данных с 256-битным шифрованием',
      en: 'Secure data transmission with 256-bit encryption'
    },
    icon: LockIcon,
    color: 'from-green-500 to-green-600'
  }];

  const partners = [
  {
    name: {
      uz: "Jahon sog'liqni saqlash tashkiloti (WHO)",
      ru: 'Всемирная организация здравоохранения (ВОЗ)',
      en: 'World Health Organization (WHO)'
    },
    desc: {
      uz: "Xalqaro sog'liqni saqlash standartlari",
      ru: 'Международные стандарты здравоохранения',
      en: 'International health standards'
    }
  },
  {
    name: {
      uz: 'UNICEF',
      ru: 'ЮНИСЕФ',
      en: 'UNICEF'
    },
    desc: {
      uz: "Bolalar sog'lig'i dasturlari",
      ru: 'Программы детского здоровья',
      en: "Children's health programs"
    }
  },
  {
    name: {
      uz: 'Yevropa Ittifoqi',
      ru: 'Европейский Союз',
      en: 'European Union'
    },
    desc: {
      uz: 'Texnik yordam va moliyalashtirish',
      ru: 'Техническая помощь и финансирование',
      en: 'Technical assistance and funding'
    }
  },
  {
    name: {
      uz: 'GIZ (Germaniya)',
      ru: 'GIZ (Германия)',
      en: 'GIZ (Germany)'
    },
    desc: {
      uz: "Raqamli sog'liqni saqlash loyihalari",
      ru: 'Проекты цифрового здравоохранения',
      en: 'Digital healthcare projects'
    }
  },
  {
    name: {
      uz: 'KOICA (Koreya)',
      ru: 'KOICA (Корея)',
      en: 'KOICA (Korea)'
    },
    desc: {
      uz: "Laboratoriya jihozlari va ta'lim",
      ru: 'Лабораторное оборудование и обучение',
      en: 'Laboratory equipment and training'
    }
  }];

  return (
    <main id="main-content" className="min-h-screen w-full bg-white">
      {/* Hero / Breadcrumb */}
      <section className="bg-gradient-to-br from-navy-800 via-navy-800 to-teal-900 text-white py-16 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.nav
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="flex items-center gap-2 text-sm text-slate-300 mb-6"
            aria-label="Breadcrumb">

            <Link
              to="/"
              className="flex items-center gap-1 hover:text-white transition-colors">

              <HomeIcon className="w-3.5 h-3.5" />
              {t('nav.home')}
            </Link>
            <ChevronRightIcon className="w-3.5 h-3.5" />
            <span className="text-white font-medium">{tri(pageTitle)}</span>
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
            className="text-3xl sm:text-4xl font-bold mb-3">

            {tri(pageTitle)}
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
            className="text-slate-300 max-w-2xl text-lg">

            {tri({
              uz: "UzMed Results tizimi haqida batafsil ma'lumot, huquqiy asoslar va xalqaro hamkorlar",
              ru: 'Подробная информация о системе UzMed Results, правовые основы и международные партнёры',
              en: 'Detailed information about UzMed Results system, legal basis, and international partners'
            })}
          </motion.p>
        </div>
      </section>

      {/* About the System */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                <HeartPulseIcon className="w-5 h-5 text-teal-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tri({
                  uz: 'Tizim haqida',
                  ru: 'О системе',
                  en: 'About the System'
                })}
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-3xl mb-10">
              {tri({
                uz: "UzMed Results — O'zbekiston Respublikasi Sog'liqni saqlash vazirligi tomonidan qo'llab-quvvatlanadigan zamonaviy laboratoriya natijalarini onlayn ko'rish tizimi. Tizim fuqarolar, shifokorlar va davlat organlari uchun laboratoriya natijalarini xavfsiz va tez ko'rish imkoniyatini beradi. 2024-yildan beri faoliyat yuritib, mamlakatning barcha 14 viloyatidagi 156 ta laboratoriyani birlashtirgan.",
                ru: 'UzMed Results — современная система онлайн-просмотра лабораторных результатов, поддерживаемая Министерством здравоохранения Республики Узбекистан. Система обеспечивает безопасный и быстрый доступ к лабораторным результатам для граждан, врачей и государственных органов. Работает с 2024 года, объединяя 156 лабораторий во всех 14 регионах страны.',
                en: 'UzMed Results is a modern online laboratory results viewing system supported by the Ministry of Health of the Republic of Uzbekistan. The system provides secure and fast access to laboratory results for citizens, doctors, and government agencies. Operating since 2024, it connects 156 laboratories across all 14 regions of the country.'
              })}
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {features.map((feature, i) =>
            <motion.div
              key={i}
              variants={staggerItem}
              className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div
                className={`w-11 h-11 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>

                  <feature.icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tri(feature.title)}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {tri(feature.desc)}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* About the Ministry */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-navy-800/10 flex items-center justify-center">
                <BuildingIcon className="w-5 h-5 text-navy-800" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tri({
                  uz: 'Vazirlik haqida',
                  ru: 'О Министерстве',
                  en: 'About the Ministry'
                })}
              </h2>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-3">
                <p className="text-gray-600 leading-relaxed mb-4">
                  {tri({
                    uz: "O'zbekiston Respublikasi Sog'liqni saqlash vazirligi — mamlakatda sog'liqni saqlash sohasidagi davlat siyosatini amalga oshiruvchi asosiy organ. Vazirlik tibbiy xizmatlar sifatini nazorat qilish, sog'liqni saqlash tizimini modernizatsiya qilish va xalqaro standartlarni joriy etish bo'yicha faoliyat yuritadi.",
                    ru: 'Министерство здравоохранения Республики Узбекистан — основной орган, осуществляющий государственную политику в сфере здравоохранения. Министерство занимается контролем качества медицинских услуг, модернизацией системы здравоохранения и внедрением международных стандартов.',
                    en: 'The Ministry of Health of the Republic of Uzbekistan is the main body implementing state policy in healthcare. The Ministry oversees medical service quality control, healthcare system modernization, and implementation of international standards.'
                  })}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {tri({
                    uz: 'UzMed Results tizimi vazirlikning "Raqamli sog\'liqni saqlash" dasturi doirasida ishlab chiqilgan bo\'lib, fuqarolarga tibbiy xizmatlardan foydalanishni osonlashtirish maqsadida yaratilgan.',
                    ru: 'Система UzMed Results разработана в рамках программы «Цифровое здравоохранение» министерства с целью упрощения доступа граждан к медицинским услугам.',
                    en: "UzMed Results was developed under the Ministry's 'Digital Healthcare' program to simplify citizens' access to medical services."
                  })}
                </p>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-uz-blue to-uz-green flex items-center justify-center">
                      <span className="text-2xl">🇺🇿</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {t('footer.govSeal')}
                      </p>
                      <p className="text-xs text-gray-500">
                        Tashkent, Uzbekistan
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <GlobeIcon className="w-4 h-4 text-gray-400" />
                      <span>www.ssv.uz</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UsersIcon className="w-4 h-4 text-gray-400" />
                      <span>
                        {tri({
                          uz: '35+ million fuqaro',
                          ru: '35+ млн граждан',
                          en: '35+ million citizens'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Legal Basis */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                <ScaleIcon className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tri({
                  uz: 'Huquqiy asoslar',
                  ru: 'Правовые основы',
                  en: 'Legal Basis'
                })}
              </h2>
            </div>

            <div className="space-y-3">
              {legalDocs.map((doc, i) =>
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  x: -20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: i * 0.08
                }}
                className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white">

                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileTextIcon className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 leading-snug">
                      {tri(doc.title)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{doc.date}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <AwardIcon className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tri({
                  uz: 'Sertifikatlar va standartlar',
                  ru: 'Сертификаты и стандарты',
                  en: 'Certificates & Standards'
                })}
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {certificates.map((cert, i) =>
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center">

                  <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center mx-auto mb-4 shadow-lg shadow-black/10`}>

                    <cert.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {tri(cert.desc)}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* International Partners */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-50px'
            }}>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                <HandshakeIcon className="w-5 h-5 text-teal-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tri({
                  uz: 'Xalqaro hamkorlar',
                  ru: 'Международные партнёры',
                  en: 'International Partners'
                })}
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {partners.map((partner, i) =>
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">

                  <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <GlobeIcon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                      {tri(partner.name)}
                    </h3>
                    <p className="text-xs text-gray-500">{tri(partner.desc)}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>);

}
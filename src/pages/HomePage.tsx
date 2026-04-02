import React, { useEffect, useState, useRef, Children, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  ArrowRightIcon,
  UserPlusIcon,
  FlaskConicalIcon,
  FileCheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DropletsIcon,
  MicroscopeIcon,
  ActivityIcon,
  DnaIcon,
  ShieldCheckIcon,
  HeartPulseIcon,
  TestTubesIcon,
  UsersIcon,
  BuildingIcon,
  MapIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { stats, newsItems, faqItems } from '../data/mockData';
import bgImage from '../assets/bhb-bg.png'

// Animated counter hook
function useCounter(
end: number,
duration: number = 2000,
startOnView: boolean = true)
{
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
    }
  }, [isInView, hasStarted]);
  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    let animationFrame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);
  return {
    count,
    ref
  };
}
function formatNumber(num: number): string {
  if (num >= 1000) {
    return num.toLocaleString();
  }
  return num.toString();
}
// Service icon mapper
function ServiceIcon({
  name,
  className



}: {name: string;className?: string;}) {
  const icons: Record<string, React.ReactNode> = {
    Droplets: <DropletsIcon className={className} />,
    Microscope: <MicroscopeIcon className={className} />,
    Activity: <ActivityIcon className={className} />,
    FlaskConical: <FlaskConicalIcon className={className} />,
    Dna: <DnaIcon className={className} />,
    ShieldCheck: <ShieldCheckIcon className={className} />,
    HeartPulse: <HeartPulseIcon className={className} />
  };
  return <>{icons[name] || <FlaskConicalIcon className={className} />}</>;
}
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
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
export function HomePage() {
  const { language, t } = useLanguage();
  return (
    <main id="main-content" className="w-full">
      <HeroSection t={t} />
      <StatsSection t={t} />
      <ServicesSection t={t} />
      <HowItWorksSection t={t} />
      <NewsSection t={t} language={language} />
      <FaqSection t={t} language={language} />
      <CtaSection t={t} />
    </main>);

}

// ─── Hero Section ────────────────────────────────────────────
function HeroSection({ t }: { t: (key: string) => string }) {
  const [searchCode, setSearchCode] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleSearch = () => {
    if (searchCode.trim()) {
      setSearchResult(searchCode);
      setTimeout(() => setSearchResult(null), 3000);
    }
  };

  return (
    <section className="relative overflow-hidden">

      {/* 🔥 BACKGROUND IMAGE QO‘SHILDI */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${bgImage})`
        }}
      />

      {/* Sizning eski gradient overlay joyida qoldirildi */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl mx-auto text-center"
        >

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-300">
              {formatNumber(stats.dailyTests)}+{' '}
              {t('stats.dailyTests').toLowerCase()}
            </span>
          </motion.div>

          <h1 className="mb-5 text-3xl font-extrabold leading-tight text-teal-400 sm:text-4xl lg:text-5xl xl:text-6xl">
            {t('hero.title')}
          </h1>

          <p className="max-w-2xl mx-auto mb-8 text-base leading-relaxed text-teal-300 sm:text-lg">
            {t('hero.subtitle')}
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="max-w-xl mx-auto"
          >

            <div className="flex items-center overflow-hidden bg-white shadow-2xl rounded-xl shadow-black/20">
              <div className="flex items-center flex-1 px-4">
                <SearchIcon className="flex-shrink-0 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full px-3 py-4 text-sm text-gray-800 placeholder-gray-400 bg-transparent sm:text-base focus:outline-none"
                  aria-label={t('hero.searchPlaceholder')}
                />
              </div>

              <button
                onClick={handleSearch}
                className="flex-shrink-0 px-5 py-4 text-sm font-semibold text-white transition-colors bg-teal-600 sm:px-7 hover:bg-teal-700 sm:text-base focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-inset"
              >
                {t('hero.searchButton')}
              </button>
            </div>

            <p className="text-xs text-white/70 mt-2.5">
              {t('hero.searchHint')}
            </p>

            {/* Search result feedback */}
            <AnimatePresence>
              {searchResult && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-3 px-4 py-2.5 bg-white/15 backdrop-blur-sm rounded-lg border border-white/20"
                >
                  <p className="text-sm text-white">
                    🔍 {t('common.search')}: <strong>{searchResult}</strong> —{' '}
                    {t('common.loading')}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 60L1440 60L1440 30C1440 30 1200 0 720 0C240 0 0 30 0 30L0 60Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
// ─── Stats Section ───────────────────────────────────────────
function StatsSection({ t }: {t: (key: string) => string;}) {
  const dailyTests = useCounter(stats.dailyTests);
  const totalUsers = useCounter(stats.totalUsers);
  const laboratories = useCounter(stats.laboratories);
  const regions = useCounter(stats.regions);
  return (
    <section className="relative z-10 py-6 -mt-4">
      <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div
            ref={dailyTests.ref}
            className="p-5 text-center bg-white border border-gray-100 shadow-md rounded-xl">

            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-lg bg-teal-50">
              <TestTubesIcon className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-2xl font-bold sm:text-3xl text-navy-800">
              {formatNumber(dailyTests.count)}
            </p>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {t('stats.dailyTests')}
            </p>
          </div>

          <div
            ref={totalUsers.ref}
            className="p-5 text-center bg-white border border-gray-100 shadow-md rounded-xl">

            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-lg bg-blue-50">
              <UsersIcon className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold sm:text-3xl text-navy-800">
              {formatNumber(totalUsers.count)}
            </p>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {t('stats.totalUsers')}
            </p>
          </div>

          <div
            ref={laboratories.ref}
            className="p-5 text-center bg-white border border-gray-100 shadow-md rounded-xl">

            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-lg bg-green-50">
              <BuildingIcon className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold sm:text-3xl text-navy-800">
              {formatNumber(laboratories.count)}
            </p>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {t('stats.laboratories')}
            </p>
          </div>

          <div
            ref={regions.ref}
            className="p-5 text-center bg-white border border-gray-100 shadow-md rounded-xl">

            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-lg bg-purple-50">
              <MapIcon className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-bold sm:text-3xl text-navy-800">
              {formatNumber(regions.count-2)}
            </p>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {t('stats.regions')}
            </p>
          </div>
        </div>
      </div>
    </section>);

}
// ─── Services Section ────────────────────────────────────────
function ServicesSection({ t }: {t: (key: string) => string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  const serviceData = [
  {
    icon: 'Droplets',
    titleKey: 'services.bloodTest',
    descKey: 'services.bloodTestDesc',
    color: 'bg-red-50 text-red-600'
  },
  {
    icon: 'Microscope',
    titleKey: 'services.pcr',
    descKey: 'services.pcrDesc',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: 'Activity',
    titleKey: 'services.hormonal',
    descKey: 'services.hormonalDesc',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: 'FlaskConical',
    titleKey: 'services.biochemical',
    descKey: 'services.biochemicalDesc',
    color: 'bg-amber-50 text-amber-600'
  },
  {
    icon: 'Dna',
    titleKey: 'services.genetic',
    descKey: 'services.geneticDesc',
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    icon: 'ShieldCheck',
    titleKey: 'services.covid',
    descKey: 'services.covidDesc',
    color: 'bg-teal-50 text-teal-600'
  }];

  return (
    <section className="py-16 lg:py-24 bg-gray-50" ref={ref}>
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="mb-12 text-center">

          <motion.h2
            variants={itemVariants}
            className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-navy-800">

            {t('services.title')}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-gray-500">

            {t('services.subtitle')}
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {serviceData.map((service) =>
          <motion.div key={service.titleKey} variants={itemVariants}>
              <Link
              to="/services"
              className="block p-6 transition-all duration-300 bg-white border border-gray-100 shadow-sm group rounded-xl hover:shadow-lg hover:border-teal-200 hover:-translate-y-1">

                <div
                className={`w-12 h-12 rounded-xl ${service.color.split(' ')[0]} flex items-center justify-center mb-4`}>

                  <ServiceIcon
                  name={service.icon}
                  className={`w-6 h-6 ${service.color.split(' ')[1]}`} />

                </div>
                <h3 className="mb-2 text-lg font-semibold transition-colors text-navy-800 group-hover:text-teal-700">
                  {t(service.titleKey)}
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-gray-500">
                  {t(service.descKey)}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 transition-all group-hover:gap-2">
                  {t('services.learnMore')}
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}
// ─── How It Works Section ────────────────────────────────────
function HowItWorksSection({ t }: {t: (key: string) => string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  return (
    <section className="py-16 bg-white lg:py-24" ref={ref}>
      <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center mb-14">

          <motion.h2
            variants={itemVariants}
            className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-navy-800">

            {t('howItWorks.title')}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="max-w-xl mx-auto text-gray-500">

            {t('howItWorks.subtitle')}
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="relative">

          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-teal-200 via-teal-400 to-teal-200" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {/* Step 1 */}
            <motion.div
              variants={itemVariants}
              className="relative text-center">

              <div className="relative z-10 flex items-center justify-center mx-auto mb-5 bg-teal-600 shadow-lg w-14 h-14 rounded-2xl shadow-teal-200">
                <UserPlusIcon className="text-white w-7 h-7" />
              </div>
              <div className="absolute flex items-center justify-center w-8 h-8 -mt-1 -ml-8 text-xs font-bold text-teal-700 -translate-x-1/2 bg-teal-100 rounded-full top-3 left-1/2 md:ml-0 md:-mt-2 md:left-auto md:right-2 md:translate-x-0">
                1
              </div>
              <h3 className="mb-2 text-lg font-semibold text-navy-800">
                {t('howItWorks.step1Title')}
              </h3>
              <p className="max-w-xs mx-auto text-sm leading-relaxed text-gray-500">
                {t('howItWorks.step1Desc')}
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              variants={itemVariants}
              className="relative text-center">

              <div className="relative z-10 flex items-center justify-center mx-auto mb-5 shadow-lg w-14 h-14 rounded-2xl bg-navy-800 shadow-navy-200">
                <FlaskConicalIcon className="text-white w-7 h-7" />
              </div>
              <div className="absolute flex items-center justify-center w-8 h-8 -mt-1 -ml-8 text-xs font-bold -translate-x-1/2 rounded-full top-3 left-1/2 bg-navy-100 text-navy-700 md:ml-0 md:-mt-2 md:left-auto md:right-2 md:translate-x-0">
                2
              </div>
              <h3 className="mb-2 text-lg font-semibold text-navy-800">
                {t('howItWorks.step2Title')}
              </h3>
              <p className="max-w-xs mx-auto text-sm leading-relaxed text-gray-500">
                {t('howItWorks.step2Desc')}
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              variants={itemVariants}
              className="relative text-center">

              <div className="relative z-10 flex items-center justify-center mx-auto mb-5 bg-green-600 shadow-lg w-14 h-14 rounded-2xl shadow-green-200">
                <FileCheckIcon className="text-white w-7 h-7" />
              </div>
              <div className="absolute flex items-center justify-center w-8 h-8 -mt-1 -ml-8 text-xs font-bold text-green-700 -translate-x-1/2 bg-green-100 rounded-full top-3 left-1/2 md:ml-0 md:-mt-2 md:left-auto md:right-2 md:translate-x-0">
                3
              </div>
              <h3 className="mb-2 text-lg font-semibold text-navy-800">
                {t('howItWorks.step3Title')}
              </h3>
              <p className="max-w-xs mx-auto text-sm leading-relaxed text-gray-500">
                {t('howItWorks.step3Desc')}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>);

}
// ─── News Section ────────────────────────────────────────────
function NewsSection({
  t,
  language



}: {t: (key: string) => string;language: string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  const latestNews = newsItems.slice(0, 3);
  const categoryColors: Record<string, string> = {
    health: 'bg-green-100 text-green-700',
    statistics: 'bg-blue-100 text-blue-700',
    announcement: 'bg-amber-100 text-amber-700',
    research: 'bg-purple-100 text-purple-700'
  };
  return (
    <section className="py-16 lg:py-24 bg-gray-50" ref={ref}>
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}>

          <div className="flex items-end justify-between mb-10">
            <div>
              <motion.h2
                variants={itemVariants}
                className="mb-2 text-2xl font-bold sm:text-3xl lg:text-4xl text-navy-800">

                {t('news.title')}
              </motion.h2>
              <motion.p variants={itemVariants} className="text-gray-500">
                {t('news.subtitle')}
              </motion.p>
            </div>
            <motion.div variants={itemVariants}>
              <Link
                to="/news"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors">

                {t('news.viewAll')}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestNews.map((item) =>
            <motion.article key={item.id} variants={itemVariants}>
                <Link
                to="/news"
                className="block overflow-hidden transition-all duration-300 bg-white border border-gray-100 shadow-sm group rounded-xl hover:shadow-lg hover:-translate-y-1">

                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                    src={item.image}
                    alt={item.title[language as keyof typeof item.title]}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    loading="lazy" />

                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2.5 mb-3">
                      <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[item.category]}`}>

                        {t(`news.category.${item.category}`)}
                      </span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="mb-2 text-base font-semibold transition-colors text-navy-800 group-hover:text-teal-700 line-clamp-2">
                      {item.title[language as keyof typeof item.title]}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500 line-clamp-2">
                      {item.excerpt[language as keyof typeof item.excerpt]}
                    </p>
                  </div>
                </Link>
              </motion.article>
            )}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600">

              {t('news.viewAll')}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>);

}
// ─── FAQ Section ─────────────────────────────────────────────
function FaqSection({
  t,
  language



}: {t: (key: string) => string;language: string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredFaqs = faqItems.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const question =
    item.question[language as keyof typeof item.question].toLowerCase();
    const answer =
    item.answer[language as keyof typeof item.answer].toLowerCase();
    return question.includes(q) || answer.includes(q);
  });
  return (
    <section className="py-16 bg-white lg:py-24" ref={ref}>
      <div className="max-w-3xl px-4 mx-auto sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}>

          <motion.div variants={itemVariants} className="mb-10 text-center">
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl text-navy-800">
              {t('faq.title')}
            </h2>
            <p className="mb-6 text-gray-500">{t('faq.subtitle')}</p>

            {/* FAQ Search */}
            <div className="relative max-w-md mx-auto">
              <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('faq.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-gray-50"
                aria-label={t('faq.searchPlaceholder')} />

            </div>
          </motion.div>

          <motion.div variants={containerVariants} className="space-y-3">
            {filteredFaqs.map((item) =>
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="overflow-hidden border border-gray-200 rounded-xl">

                <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="flex items-center justify-between w-full px-5 py-4 text-left transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500"
                aria-expanded={openId === item.id}>

                  <span className="pr-4 text-sm font-medium sm:text-base text-navy-800">
                    {item.question[language as keyof typeof item.question]}
                  </span>
                  {openId === item.id ?
                <ChevronUpIcon className="flex-shrink-0 w-5 h-5 text-teal-600" /> :

                <ChevronDownIcon className="flex-shrink-0 w-5 h-5 text-gray-400" />
                }
                </button>

                <AnimatePresence>
                  {openId === item.id &&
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
                    duration: 0.25,
                    ease: 'easeInOut'
                  }}
                  className="overflow-hidden">

                      <div className="px-5 pt-0 pb-4">
                        <p className="text-sm leading-relaxed text-gray-600">
                          {item.answer[language as keyof typeof item.answer]}
                        </p>
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
              </motion.div>
            )}

            {filteredFaqs.length === 0 &&
            <p className="py-8 text-sm text-center text-gray-400">
                {t('dashboard.noResults')}
              </p>
            }
          </motion.div>
        </motion.div>
      </div>
    </section>);

}
// ─── CTA Section ─────────────────────────────────────────────
function CtaSection({ t }: {t: (key: string) => string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  return (
    <section className="py-16 lg:py-20" ref={ref}>
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={
          isInView ?
          {
            opacity: 1,
            y: 0
          } :
          {}
          }
          transition={{
            duration: 0.6
          }}
          className="relative overflow-hidden rounded-2xl animated-gradient medical-pattern">

          <div className="relative px-6 text-center py-14 sm:px-12 sm:py-20">
            <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              {t('cta.title')}
            </h2>
            <p className="max-w-xl mx-auto mb-8 text-base text-white/80 sm:text-lg">
              {t('cta.subtitle')}
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-navy-800 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-600">

              {t('cta.button')}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>);

}







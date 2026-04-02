import React, { useMemo, useState, Children, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  ChevronRightIcon,
  HomeIcon,
  CalendarIcon,
  XIcon,
  TagIcon,
  ClockIcon,
  ArrowRightIcon,
  NewspaperIcon } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { newsItems, type NewsItem } from '../data/mockData';
import { Language } from '../data/translations';
type Category = 'all' | 'health' | 'statistics' | 'announcement' | 'research';
const categoryColors: Record<
  string,
  {
    bg: string;
    text: string;
    dot: string;
  }> =
{
  health: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    dot: 'bg-green-500'
  },
  statistics: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    dot: 'bg-blue-500'
  },
  announcement: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    dot: 'bg-amber-500'
  },
  research: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    dot: 'bg-purple-500'
  }
};
function formatDate(dateStr: string, lang: Language): string {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  const locale = lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US';
  return date.toLocaleDateString(locale, options);
}
export function NewsPage() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const tri = (obj: {uz: string;ru: string;en: string;}) => obj[language];
  const categories: {
    key: Category;
    labelKey: string;
  }[] = [
  {
    key: 'all',
    labelKey: 'common.viewAll'
  },
  {
    key: 'health',
    labelKey: 'news.category.health'
  },
  {
    key: 'statistics',
    labelKey: 'news.category.statistics'
  },
  {
    key: 'announcement',
    labelKey: 'news.category.announcement'
  },
  {
    key: 'research',
    labelKey: 'news.category.research'
  }];

  const filteredNews = useMemo(() => {
    return newsItems.filter((item) => {
      const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
      !q ||
      tri(item.title).toLowerCase().includes(q) ||
      tri(item.excerpt).toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, language]);
  const visibleNews = filteredNews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNews.length;
  // Get popular tags (categories with counts)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    newsItems.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);
  // Recent news for sidebar
  const recentNews = newsItems.slice(0, 4);
  return (
    <main id="main-content" className="min-h-screen w-full bg-white">
      {/* Hero */}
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
            <span className="text-white font-medium">{t('nav.news')}</span>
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

            {t('news.title')}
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

            {t('news.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 px-4 border-b border-gray-100 sticky top-[65px] bg-white/95 backdrop-blur-md z-30">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Category tabs */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 flex-shrink-0"
            role="tablist"
            aria-label="News categories">

            {categories.map((cat) =>
            <button
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key);
                setVisibleCount(6);
              }}
              role="tab"
              aria-selected={activeCategory === cat.key}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat.key ? 'bg-teal-50 text-teal-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>

                {cat.key === 'all' ? t(cat.labelKey) : t(cat.labelKey)}
              </button>
            )}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-xs ml-auto">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('common.search') + '...'}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400 transition-colors"
              aria-label={t('common.search')} />

          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
          {/* News Grid */}
          <div className="flex-1">
            {visibleNews.length > 0 ?
            <>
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
                      staggerChildren: 0.07
                    }
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  {visibleNews.map((item) => {
                  const catColor =
                  categoryColors[item.category] || categoryColors.health;
                  return (
                    <motion.article
                      key={item.id}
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
                        onClick={() => setSelectedNews(item)}
                        className="w-full text-left rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden hover:shadow-md hover:border-gray-200 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                        aria-label={tri(item.title)}>

                          <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                            <img
                            src={item.image}
                            alt=""
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy" />

                          </div>
                          <div className="p-5">
                            <div className="flex items-center gap-3 mb-3">
                              <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${catColor.bg} ${catColor.text}`}>

                                <span
                                className={`w-1.5 h-1.5 rounded-full ${catColor.dot}`} />

                                {t(`news.category.${item.category}`)}
                              </span>
                              <span className="text-xs text-gray-400 flex items-center gap-1">
                                <CalendarIcon className="w-3 h-3" />
                                {formatDate(item.date, language)}
                              </span>
                            </div>
                            <h3 className="text-base font-semibold text-gray-900 mb-2 leading-snug group-hover:text-teal-700 transition-colors line-clamp-2">
                              {tri(item.title)}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                              {tri(item.excerpt)}
                            </p>
                            <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-teal-600">
                              {t('news.readMore')}
                              <ArrowRightIcon className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </button>
                      </motion.article>);

                })}
                </motion.div>

                {/* Load More */}
                {hasMore &&
              <div className="text-center mt-10">
                    <button
                  onClick={() => setVisibleCount((c) => c + 4)}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                      {language === 'uz' ?
                  "Ko'proq ko'rsatish" :
                  language === 'ru' ?
                  'Показать ещё' :
                  'Load More'}
                      {` (${filteredNews.length - visibleCount})`}
                    </button>
                  </div>
              }
              </> :

            <div className="text-center py-16">
                <NewspaperIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'uz' ?
                'Yangiliklar topilmadi' :
                language === 'ru' ?
                'Новости не найдены' :
                'No news found'}
                </p>
              </div>
            }
          </div>

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0 space-y-6">
            {/* Popular Tags */}
            <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <TagIcon className="w-4 h-4 text-gray-400" />
                {language === 'uz' ?
                'Kategoriyalar' :
                language === 'ru' ?
                'Категории' :
                'Categories'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryCounts).map(([cat, count]) => {
                  const catColor = categoryColors[cat] || categoryColors.health;
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat as Category);
                        setVisibleCount(6);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${activeCategory === cat ? `${catColor.bg} ${catColor.text}` : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>

                      {t(`news.category.${cat}`)}
                      <span className="text-[10px] opacity-60">({count})</span>
                    </button>);

                })}
              </div>
            </div>

            {/* Recent News */}
            <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ClockIcon className="w-4 h-4 text-gray-400" />
                {language === 'uz' ?
                "So'nggi yangiliklar" :
                language === 'ru' ?
                'Последние новости' :
                'Recent News'}
              </h3>
              <div className="space-y-3">
                {recentNews.map((item) =>
                <button
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="w-full text-left flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group">

                    <img
                    src={item.image}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    loading="lazy" />

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-900 leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">
                        {tri(item.title)}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1">
                        {formatDate(item.date, language)}
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* News Detail Modal */}
      <AnimatePresence>
        {selectedNews &&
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
          onClick={() => setSelectedNews(null)}>

            <motion.article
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
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={tri(selectedNews.title)}>

              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
                <img
                src={selectedNews.image}
                alt=""
                className="w-full h-full object-cover" />

                <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur flex items-center justify-center hover:bg-black/60 transition-colors text-white"
                aria-label={t('common.cancel')}>

                  <XIcon className="w-4.5 h-4.5" />
                </button>
                {/* Category badge */}
                {(() => {
                const catColor =
                categoryColors[selectedNews.category] ||
                categoryColors.health;
                return (
                  <span
                    className={`absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${catColor.bg} ${catColor.text}`}>

                      {t(`news.category.${selectedNews.category}`)}
                    </span>);

              })()}
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <CalendarIcon className="w-4 h-4" />
                  {formatDate(selectedNews.date, language)}
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                  {tri(selectedNews.title)}
                </h2>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {tri(selectedNews.excerpt)}
                </p>

                {/* Extended content (simulated) */}
                <div className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    {language === 'uz' ?
                  "Bu yangilik haqida batafsil ma'lumot tez kunda qo'shiladi. UzMed Results tizimi doimo yangilanib boradi va sizga eng so'nggi ma'lumotlarni taqdim etadi." :
                  language === 'ru' ?
                  'Подробная информация об этой новости будет добавлена в ближайшее время. Система UzMed Results постоянно обновляется и предоставляет вам самую актуальную информацию.' :
                  'Detailed information about this news will be added soon. The UzMed Results system is constantly updated to provide you with the latest information.'}
                  </p>
                  <p>
                    {language === 'uz' ?
                  "Batafsil ma'lumot uchun biz bilan bog'laning yoki rasmiy kanallarimizni kuzatib boring." :
                  language === 'ru' ?
                  'Для получения подробной информации свяжитесь с нами или следите за нашими официальными каналами.' :
                  'For more details, contact us or follow our official channels.'}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                  onClick={() => setSelectedNews(null)}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors">

                    ← {t('common.backToHome')}
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        }
      </AnimatePresence>
    </main>);

}
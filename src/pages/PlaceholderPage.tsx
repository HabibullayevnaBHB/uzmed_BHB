import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
interface PlaceholderPageProps {
  titleKey: string;
}
export function PlaceholderPage({ titleKey }: PlaceholderPageProps) {
  const { t } = useLanguage();
  return (
    <main
      id="main-content"
      className="w-full min-h-[60vh] flex items-center justify-center bg-gray-50">

      <div className="text-center px-4 py-16">
        <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-6">
          <ClockIcon className="w-8 h-8 text-teal-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-3">
          {t(titleKey)}
        </h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          {t('common.pageComingSoon')}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2">

          <ArrowLeftIcon className="w-4 h-4" />
          {t('common.backToHome')}
        </Link>
      </div>
    </main>);

}
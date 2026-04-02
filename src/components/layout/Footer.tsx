import React from 'react';
import { Link } from 'react-router-dom';
import {
  SendIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  ShieldCheckIcon } from
'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="text-gray-300 bg-navy-800" role="contentinfo">
      {/* Main footer */}
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* About Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="flex items-center justify-center bg-teal-600 rounded-lg shadow-md w-9 h-9">
                <span className="text-lg" role="img" aria-hidden="true">
                  <img src="/src/assets/Gemini_Generated_Image_z3u2s1z3u2s1z3u2.png" alt="" />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight text-white">
                  UzMed
                </span>
                <span className="text-[10px] font-medium text-teal-400 uppercase tracking-widest leading-none">
                  Results
                </span>
              </div>
            </Link>
            <p className="mb-5 text-sm leading-relaxed text-gray-400">
              {t('footer.about')}
            </p>

            {/* Government seal */}
            <div className="flex items-center gap-2.5 p-3 bg-navy-900/50 rounded-lg border border-navy-700/50">
              <ShieldCheckIcon className="flex-shrink-0 w-8 h-8 text-teal-500" />
              <div>
                <p className="text-xs font-semibold text-gray-300">
                  {t('footer.govSeal')}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-3 h-2 rounded-sm bg-uz-blue" />
                  <span className="w-3 h-2 bg-white rounded-sm" />
                  <span className="w-3 h-2 rounded-sm bg-uz-green" />
                  <span className="w-3 h-2 rounded-sm bg-uz-red" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.news')}
                </Link>
              </li>
              <li>
                <Link
                  to="/lab-reference"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.labReference')}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('nav.login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              {t('footer.services')}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.bloodTest')}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.pcr')}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.hormonal')}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.biochemical')}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.genetic')}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('services.preventive')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
              {t('footer.contactInfo')}
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  {t('contact.address')}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="flex-shrink-0 w-4 h-4 text-teal-500" />
                <a
                  href="tel:+998711234567"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('contact.phone')}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="flex-shrink-0 w-4 h-4 text-teal-500" />
                <a
                  href="mailto:info@uzmed.uz"
                  className="text-sm text-gray-400 transition-colors hover:text-teal-400">

                  {t('contact.emailAddress')}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <ClockIcon className="flex-shrink-0 w-4 h-4 text-teal-500" />
                <span className="text-sm text-gray-400">
                  {t('contact.workingHours')}
                </span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://t.me/Elara_04"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-colors rounded-lg w-9 h-9 bg-navy-700 hover:bg-teal-600"
                aria-label="Telegram">

                <SendIcon className="w-4 h-4 text-gray-300" />
              </a>
              <a
                href="https://instagram.com/uzmed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-colors rounded-lg w-9 h-9 bg-navy-700 hover:bg-teal-600"
                aria-label="Instagram">

                <InstagramIcon className="w-4 h-4 text-gray-300" />
              </a>
              <a
                href="https://facebook.com/uzmed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-colors rounded-lg w-9 h-9 bg-navy-700 hover:bg-teal-600"
                aria-label="Facebook">

                <FacebookIcon className="w-4 h-4 text-gray-300" />
              </a>
              <a
                href="https://youtube.com/uzmed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-colors rounded-lg w-9 h-9 bg-navy-700 hover:bg-teal-600"
                aria-label="YouTube">

                <YoutubeIcon className="w-4 h-4 text-gray-300" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-700/50">
        <div className="px-4 py-5 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-gray-500">{t('footer.copyright')}</p>
            <div className="flex items-center gap-4">
              <Link
                to="/privacy"
                className="text-xs text-gray-500 transition-colors hover:text-teal-400">

                {t('footer.privacy')}
              </Link>
              <span className="text-gray-700">·</span>
              <Link
                to="/terms"
                className="text-xs text-gray-500 transition-colors hover:text-teal-400">

                {t('footer.terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>);

}
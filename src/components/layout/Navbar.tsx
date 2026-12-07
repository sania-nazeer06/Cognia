import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';
import { useCognia } from '../../context/CogniaContext';
import { SUPPORTED_LANGUAGES } from '../../i18n/config';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { setLanguage } = useCognia();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-surface-container-high/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shadow-sm group-hover:scale-105 transition-transform">
            <MaterialIcon name="psychology_alt" size={26} />
          </div>
          <div>
            <span className="font-headline text-headline-sm text-primary font-bold tracking-tight block">
              {t('common.brand')}
            </span>
            <span className="font-sans text-xs text-secondary font-medium -mt-1 block">
              {t('common.tagline')}
            </span>
          </div>
        </NavLink>

        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <a href="#features" className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
            {t('nav.features')}
          </a>
          <a href="#how-it-works" className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
            {t('nav.how_it_works')}
          </a>
          <NavLink to="/games" className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
            {t('nav.mind_games')}
          </NavLink>
          <NavLink to="/caregiver" className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
            {t('nav.caregiver_portal')}
          </NavLink>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          {/* Language selector in Navbar */}
          <div className="flex items-center bg-surface-container-lowest rounded-xl shadow-2xs px-2.5 py-1.5 gap-1.5 border border-outline-variant/40">
            <MaterialIcon name="translate" size={18} className="text-secondary" />
            <select
              value={i18n.language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent font-sans text-xs text-on-surface focus:outline-none cursor-pointer pr-1 font-semibold"
              aria-label={t('common.language_selector')}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-on-surface bg-surface font-sans">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <NavLink
            to="/login"
            className="px-4 py-2 rounded-xl border border-outline-variant hover:bg-surface-container font-sans text-sm font-bold text-primary transition-colors"
          >
            {t('nav.sign_in')}
          </NavLink>
          <NavLink
            to="/elder"
            className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-sans text-sm font-bold shadow-xs hover:shadow transition-all"
          >
            {t('nav.open_elder_view')}
          </NavLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-primary hover:bg-surface-container"
          aria-label="Toggle navigation"
        >
          <MaterialIcon name={mobileOpen ? 'close' : 'menu'} size={28} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-surface-container-high px-6 py-5 flex flex-col gap-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
            <span className="text-xs font-bold text-secondary">{t('common.language_selector')}:</span>
            <select
              value={i18n.language}
              onChange={(e) => setLanguage(e.target.value)}
              className="p-1 rounded bg-surface border border-outline-variant text-xs font-semibold text-on-surface"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <a
            href="#features"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-base font-semibold text-on-surface py-1"
          >
            {t('nav.features')}
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-base font-semibold text-on-surface py-1"
          >
            {t('nav.how_it_works')}
          </a>
          <NavLink
            to="/games"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-base font-semibold text-on-surface py-1"
          >
            {t('nav.mind_games')}
          </NavLink>
          <NavLink
            to="/caregiver"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-base font-semibold text-on-surface py-1"
          >
            {t('nav.caregiver_portal')}
          </NavLink>

          <div className="pt-3 border-t border-surface-container-high flex flex-col gap-3">
            <NavLink
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-xl border border-outline-variant text-center font-bold text-primary"
            >
              {t('nav.sign_in')}
            </NavLink>
            <NavLink
              to="/elder"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-xl bg-primary text-on-primary text-center font-bold"
            >
              {t('nav.open_elder_view')}
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

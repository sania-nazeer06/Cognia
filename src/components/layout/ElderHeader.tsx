import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';
import { useCognia } from '../../context/CogniaContext';
import { useSpeech } from '../../hooks/useSpeech';
import { SUPPORTED_LANGUAGES } from '../../i18n/config';

export const ElderHeader: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { language, setLanguage } = useCognia();
  const { isSpeaking, toggle } = useSpeech();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const localeMap: Record<string, string> = {
    en: 'en-US',
    hi: 'hi-IN',
    te: 'te-IN',
    ta: 'ta-IN',
  };

  const today = new Intl.DateTimeFormat(localeMap[language] || 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const handleVoiceHelp = () => {
    toggle(t('elder.speech.page_narration', { completed: 3, total: 5 }));
  };

  return (
    <>
      <header className="fixed top-0 left-0 md:left-72 right-0 h-20 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 px-4 sm:px-6 md:px-gutter border-b border-surface-container-high/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-11 h-11 rounded-xl bg-surface-container-low flex items-center justify-center text-primary"
            aria-label="Toggle menu"
          >
            <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} size={26} />
          </button>

          <div className="flex flex-col justify-center">
            <h1 className="font-headline text-headline-sm text-primary font-semibold tracking-tight">
              {t('elder.greeting')}
            </h1>
            <div className="font-sans text-body-sm text-on-surface-variant hidden sm:block">
              {today}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Selector Dropdown */}
          <div className="flex items-center bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(33,39,38,0.04)] px-3 min-h-[48px] gap-2 border border-outline-variant/30">
            <MaterialIcon name="translate" size={22} className="text-secondary" />
            <select
              value={i18n.language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent font-sans text-title-md text-on-surface focus:outline-none cursor-pointer pr-1 font-semibold"
              aria-label={t('common.language_selector')}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-on-surface bg-surface font-sans">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Voice Help Button */}
          <button
            type="button"
            onClick={handleVoiceHelp}
            className={`min-h-[48px] px-3.5 sm:px-4 rounded-xl flex items-center gap-2 transition-all shadow-xs cursor-pointer ${
              isSpeaking
                ? 'bg-tertiary text-on-tertiary animate-pulse font-bold'
                : 'bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed'
            }`}
            title={t('common.voice_help')}
          >
            <MaterialIcon name={isSpeaking ? 'volume_up' : 'record_voice_over'} size={24} />
            <span className="font-sans text-title-md hidden lg:inline">
              {isSpeaking ? t('common.listening') : t('common.voice_help')}
            </span>
          </button>

          {/* User Avatar */}
          <NavLink
            to="/elder"
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-xs"
            title={t('elder.user_name')}
          >
            <MaterialIcon name="person" size={22} />
          </NavLink>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-inverse-surface/40 backdrop-blur-xs flex">
          <div className="w-72 bg-surface-container-lowest h-full p-6 flex flex-col justify-between shadow-xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between pb-4 border-b border-surface-container-high">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">
                    <MaterialIcon name="psychology_alt" size={24} />
                  </div>
                  <div className="font-headline text-headline-sm text-primary font-bold">
                    {t('common.brand')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg hover:bg-surface-container"
                >
                  <MaterialIcon name="close" size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                <NavLink
                  to="/elder"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container font-medium text-on-surface"
                >
                  <MaterialIcon name="cottage" size={24} /> {t('nav.home')}
                </NavLink>
                <NavLink
                  to="/games"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container font-medium text-on-surface"
                >
                  <MaterialIcon name="extension" size={24} /> {t('nav.games')}
                </NavLink>
                <NavLink
                  to="/games/memory-match"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container font-medium text-on-surface"
                >
                  <MaterialIcon name="filter_vintage" size={24} /> {t('nav.memory_match')}
                </NavLink>
                <NavLink
                  to="/games/pattern-recall"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container font-medium text-on-surface"
                >
                  <MaterialIcon name="graphic_eq" size={24} /> {t('nav.pattern_recall')}
                </NavLink>
                <NavLink
                  to="/caregiver"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container font-medium text-on-surface"
                >
                  <MaterialIcon name="diversity_1" size={24} /> {t('nav.caregiver_connect')}
                </NavLink>
              </nav>
            </div>

            <NavLink
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container font-bold text-on-surface"
            >
              <MaterialIcon name="logout" size={20} /> {t('common.sign_out')}
            </NavLink>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </>
  );
};

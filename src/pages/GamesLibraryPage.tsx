import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ElderSidebar } from '../components/layout/ElderSidebar';
import { ElderHeader } from '../components/layout/ElderHeader';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useSpeech } from '../hooks/useSpeech';

export const GamesLibraryPage: React.FC = () => {
  const { t } = useTranslation();
  const { isSpeaking, toggle } = useSpeech();
  const [filter, setFilter] = useState<'all' | 'easy' | 'medium'>('all');

  const handleHearGames = () => {
    toggle(t('games.speech.library_overview'));
  };

  return (
    <div className="min-h-screen bg-surface">
      <AccessibilityBar />
      <ElderSidebar />
      <ElderHeader />

      <div className="md:pl-72 pt-20">
        <main className="w-full px-4 sm:px-6 md:px-gutter py-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/60 text-secondary text-xs font-bold uppercase mb-2">
                <MaterialIcon name="extension" size={16} />
                <span>{t('games.hub_tag')}</span>
              </div>
              <h1 className="font-headline text-headline-lg text-primary font-bold">
                {t('games.title')}
              </h1>
              <p className="font-sans text-body-lg text-on-surface-variant mt-1">
                {t('games.subtitle')}
              </p>
            </div>

            <button
              type="button"
              onClick={handleHearGames}
              className={`min-h-[48px] px-5 rounded-xl flex items-center gap-2.5 shadow-sm transition-all cursor-pointer ${
                isSpeaking
                  ? 'bg-tertiary text-on-tertiary animate-pulse font-bold'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              <MaterialIcon name={isSpeaking ? 'pause_circle' : 'volume_up'} size={24} />
              <span className="font-sans text-title-md font-bold">
                {isSpeaking ? t('common.listening') : t('games.hear_instructions')}
              </span>
            </button>
          </div>

          {/* Difficulty Filter Pills */}
          <div className="flex items-center gap-2.5 mb-8 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
              }`}
            >
              {t('games.all_exercises')}
            </button>
            <button
              type="button"
              onClick={() => setFilter('easy')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                filter === 'easy'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
              }`}
            >
              {t('games.easy_filter')}
            </button>
            <button
              type="button"
              onClick={() => setFilter('medium')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                filter === 'medium'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
              }`}
            >
              {t('games.medium_filter')}
            </button>
          </div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* GAME 1: MEMORY MATCH */}
            <article className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="relative h-52 w-full bg-surface-container">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP0XXsM85rMW-YkRZDBPLNHu64HqDXojPcLvf2ZWTUWjE8v2ZUfR5Qr0bfuWoinO3jXinDteqoIJT3nEZf9QwgBlfzYYNJQBIQx5t00GK6-g"
                    alt="Nostalgic vintage memory matching card game layout"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold flex items-center gap-1 shadow-sm">
                    <MaterialIcon name="filter_vintage" size={16} />
                    <span>{t('games.memory_match_catalog.tag')}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-1">
                    {t('games.memory_match_catalog.title')}
                  </h3>
                  <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                    {t('games.memory_match_catalog.category')}
                  </div>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    {t('games.memory_match_catalog.desc')}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <NavLink
                  to="/games/memory-match"
                  className="min-h-[52px] w-full px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center justify-between font-sans text-title-md font-bold shadow-xs transition-colors"
                >
                  <span>{t('common.play_now')}</span>
                  <MaterialIcon name="play_arrow" size={26} />
                </NavLink>
              </div>
            </article>

            {/* GAME 2: PATTERN RECALL */}
            <article className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="relative h-52 w-full bg-gradient-to-br from-secondary-container via-surface-container to-primary-fixed/40 flex items-center justify-center">
                  <svg className="w-28 h-28 text-primary" fill="none" viewBox="0 0 120 120">
                    <circle className="opacity-40" cx="60" cy="60" r="48" stroke="currentColor" strokeDasharray="6 6" strokeWidth="3" />
                    <circle cx="36" cy="46" fill="#2F6560" r="14" />
                    <circle cx="84" cy="46" fill="#4D6449" r="14" />
                    <circle cx="60" cy="84" fill="#124D48" r="16" />
                    <path className="opacity-50" d="M36 46L60 84L84 46" stroke="currentColor" strokeWidth="2" />
                    <circle cx="60" cy="60" fill="#FFDEAB" r="6" />
                  </svg>
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold flex items-center gap-1 shadow-sm">
                    <MaterialIcon name="graphic_eq" size={16} />
                    <span>{t('games.pattern_recall_catalog.tag')}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-1">
                    {t('games.pattern_recall_catalog.title')}
                  </h3>
                  <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                    {t('games.pattern_recall_catalog.category')}
                  </div>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    {t('games.pattern_recall_catalog.desc')}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <NavLink
                  to="/games/pattern-recall"
                  className="min-h-[52px] w-full px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center justify-between font-sans text-title-md font-bold shadow-xs transition-colors"
                >
                  <span>{t('common.play_now')}</span>
                  <MaterialIcon name="play_arrow" size={26} />
                </NavLink>
              </div>
            </article>

            {/* GAME 3: SPOT THE DIFFERENCE */}
            <article className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="relative h-52 w-full bg-surface-container">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe91NSWSR-XR4siDoG-yM0M5FCdDp1cROEUR3je9nGJdUMT2FptSvf6neyjFmrKWLci3StZoHDQa7eXEEC9zEh0DLtYiVfbw-dBO9msApK_gFnQyQQ3gUM3gSWduV4zXxasieUzdSpKoZT7POL-_Ct-H40BYNuppE3LxQKSwzK8hUyFO4M8U9fS3crF-oFIpvdd3blhnpJbvRUgHyadsptsuFOLlu-ZHnmiE46_ZBmdC3uYJehg2BA"
                    alt="Courtyard Veranda drawing"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface-container-high text-primary text-xs font-bold flex items-center gap-1 shadow-sm">
                    <MaterialIcon name="search" size={16} />
                    <span>{t('games.spot_diff_catalog.tag')}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-1">
                    {t('games.spot_diff_catalog.title')}
                  </h3>
                  <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                    {t('games.spot_diff_catalog.category')}
                  </div>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    {t('games.spot_diff_catalog.desc')}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => alert(t('games.spot_diff_catalog.ready_alert'))}
                  className="min-h-[52px] w-full px-6 rounded-xl bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed flex items-center justify-between font-sans text-title-md font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <span>{t('games.spot_diff_catalog.btn')}</span>
                  <MaterialIcon name="zoom_in" size={26} />
                </button>
              </div>
            </article>
          </div>

          {/* COMPANION ASSISTANCE BANNER */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center shrink-0">
                <MaterialIcon name="support_agent" size={32} />
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-primary font-bold">
                  {t('games.need_companion')}
                </h3>
                <p className="font-sans text-body-sm text-on-surface-variant mt-0.5">
                  {t('games.need_companion_sub')}
                </p>
              </div>
            </div>

            <NavLink
              to="/elder"
              className="px-6 py-3 rounded-xl bg-surface-container-high hover:bg-surface-variant text-on-surface font-sans text-title-md font-semibold transition-colors shrink-0"
            >
              {t('common.return_home')}
            </NavLink>
          </div>
        </main>
      </div>
    </div>
  );
};

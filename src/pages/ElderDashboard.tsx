import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ElderSidebar } from '../components/layout/ElderSidebar';
import { ElderHeader } from '../components/layout/ElderHeader';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useCognia } from '../context/CogniaContext';
import { useSpeech } from '../hooks/useSpeech';

export const ElderDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { activities, toggleActivity, nextReminder, markReminderDone } = useCognia();
  const { isSpeaking, toggle, speak } = useSpeech();

  const completedCount = activities.filter((a) => a.completed).length;
  const progressPercent = Math.round((completedCount / activities.length) * 100);

  const getActivityTitle = (id: string, defaultTitle: string) => {
    switch (id) {
      case '1':
        return t('elder.activities.stroll');
      case '2':
        return t('elder.activities.match');
      case '3':
        return t('elder.activities.hydration');
      case '4':
        return t('elder.activities.tea');
      case '5':
        return t('elder.activities.story');
      default:
        return defaultTitle;
    }
  };

  const handleHearPage = () => {
    toggle(
      t('elder.speech.page_narration', {
        completed: completedCount,
        total: activities.length,
      })
    );
  };

  const handleHearReminder = () => {
    speak(
      `${t('elder.next_reminder')}: ${t('elder.reminder_item.title')}. ${t(
        'elder.reminder_item.desc'
      )}`
    );
  };

  return (
    <div className="min-h-screen bg-surface">
      <AccessibilityBar />
      <ElderSidebar />
      <ElderHeader />

      {/* Main Content Area */}
      <div className="md:pl-72 pt-20">
        <main className="w-full px-4 sm:px-6 md:px-gutter py-8 max-w-7xl mx-auto">
          {/* LARGE WELCOME VOICE BANNER */}
          <section className="relative overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md p-6 sm:p-8 lg:p-10 mb-10 border border-outline-variant/30">
            <div className="absolute -right-12 -top-12 w-96 h-96 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute right-1/4 -bottom-16 w-80 h-80 bg-primary-fixed/30 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container w-fit">
                  <MaterialIcon name="spa" size={20} className="text-primary" />
                  <span className="font-sans text-label-lg text-primary tracking-wide font-bold">
                    {t('elder.today_focus')}
                  </span>
                </div>

                <h1 className="font-headline text-headline-lg lg:text-3xl text-primary font-bold leading-tight">
                  {t('elder.banner_title')}
                </h1>

                <p className="font-sans text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                  {t('elder.banner_sub')}
                </p>

                {/* Big Voice Assistance CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleHearPage}
                    className={`min-h-[56px] px-7 rounded-xl flex items-center gap-3 transition-all transform active:scale-98 cursor-pointer shadow-md ${
                      isSpeaking
                        ? 'bg-tertiary text-on-tertiary font-bold animate-pulse'
                        : 'bg-primary text-on-primary hover:bg-primary-container'
                    }`}
                  >
                    <MaterialIcon name={isSpeaking ? 'pause_circle' : 'volume_up'} size={28} />
                    <div className="text-left">
                      <div className="font-sans text-title-md leading-tight font-bold">
                        {isSpeaking ? t('common.listening') : t('common.hear_this_page')}
                      </div>
                      <div className="font-sans text-body-sm opacity-90">
                        {isSpeaking ? t('common.click_to_pause') : t('common.press_to_listen')}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 text-secondary bg-secondary-container/50 px-4 py-3 rounded-xl">
                    <MaterialIcon name="record_voice_over" size={22} />
                    <span className="font-sans text-body-md font-semibold">
                      {t('elder.warm_audio_ready')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Peaceful Garden Illustration (Stitch CDN) */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-sm bg-surface-container border-2 border-surface-container-lowest">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWnGBEgrL0Y9d8ZIYkdugn6VKOkgjMk-hArxgv-LlQq0hjW4vn2UrVmMFRnYYa8mMpNbDWkNi0lLrFCXpZrOX5PMjYHt464JCagPVCEaMR9bi98C6ZGDWPMHjnsN-NCmXjRBYTxWRusGTE6cPTTAeHoUHnI5amOlXIsbffQSVG1a-OwNpW-PYTShkAlbhpa0FQU7jviE_MQ8--TSssll5ODQh0XwfIQecYfmAC9SOJRefA9ZbdRGnY"
                    alt="A serene morning sunlit veranda garden filled with blooming jasmine, potted ferns, and soft morning dew"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent flex items-end p-5">
                    <div className="flex items-center gap-2 text-on-primary">
                      <MaterialIcon name="sunny" size={24} />
                      <span className="font-sans text-title-md font-semibold">
                        {t('elder.peaceful_garden')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION HEADER FOR ACTIVITIES */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3.5 h-7 rounded-full bg-primary" />
              <h2 className="font-headline text-headline-md text-on-surface font-bold">
                {t('elder.daily_mind_games')}
              </h2>
            </div>
            <span className="font-sans text-body-md text-secondary font-medium hidden sm:inline">
              {t('elder.recommended_games')}
            </span>
          </div>

          {/* THREE MAIN GAME CARDS (Primary Visual Focus) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Card 1: Memory Match */}
            <article className="flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group border border-outline-variant/30">
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-5 bg-surface-container-high">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjHi5u6zYzHnvqX4ZuXqDDiQn13Ps_oHKW_VVIBFFlZEQjkN1DZuBtNXOHWRJBRToHCzZ4LdxwqzgIzqU_zWRvJW7UzMSoBawGGwOQr-qHMqgC3IBu-QwzR6W0tBMVLD_Hd3E6RsnuWmGBvhLhVsNmH4zS-gC_GQ-a5PN-NS8am5EOyEFzB0Y1oNGQ2ZAM3-PQEW2off0IQKV_SSKUJKyFixhVcPk7ZW0uYDy3SM-H5QFxt_odq_7D"
                    alt="Vintage botanical illustrations of soft tea roses and lavender sprigs"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-sans text-label-lg font-bold flex items-center gap-1.5 shadow-sm">
                    <MaterialIcon name="visibility" size={18} />
                    <span>{t('elder.memory_match_card.tag')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-secondary mb-1">
                  <MaterialIcon name="filter_vintage" size={22} />
                  <span className="font-sans text-label-lg uppercase tracking-wide font-bold">
                    {t('elder.memory_match_card.flower_pairings')}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                  {t('elder.memory_match_card.title')}
                </h3>
                <p className="font-sans text-title-md text-primary font-medium mb-3">
                  {t('elder.memory_match_card.subtitle')}
                </p>
                <p className="font-sans text-body-md text-on-surface-variant leading-relaxed mb-6">
                  {t('elder.memory_match_card.desc')}
                </p>
              </div>

              <div className="pt-2">
                <NavLink
                  to="/games/memory-match"
                  className="min-h-[52px] w-full px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center justify-between shadow-sm transition-colors text-center"
                >
                  <span className="font-sans text-title-md font-bold">{t('common.play_now')}</span>
                  <MaterialIcon name="arrow_forward" size={24} />
                </NavLink>
              </div>
            </article>

            {/* Card 2: Spot the Difference */}
            <article className="flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group border border-outline-variant/30">
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-5 bg-surface-container-high">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe91NSWSR-XR4siDoG-yM0M5FCdDp1cROEUR3je9nGJdUMT2FptSvf6neyjFmrKWLci3StZoHDQa7eXEEC9zEh0DLtYiVfbw-dBO9msApK_gFnQyQQ3gUM3gSWduV4zXxasieUzdSpKoZT7POL-_Ct-H40BYNuppE3LxQKSwzK8hUyFO4M8U9fS3crF-oFIpvdd3blhnpJbvRUgHyadsptsuFOLlu-ZHnmiE46_ZBmdC3uYJehg2BA"
                    alt="Two side-by-side delicate veranda drawings showing an open tea table"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-surface-container-high text-primary font-sans text-label-lg font-bold flex items-center gap-1.5 shadow-sm">
                    <MaterialIcon name="search" size={18} />
                    <span>{t('elder.spot_diff_card.tag')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-secondary mb-1">
                  <MaterialIcon name="deck" size={22} />
                  <span className="font-sans text-label-lg uppercase tracking-wide font-bold">
                    {t('elder.spot_diff_card.courtyard_scenes')}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                  {t('elder.spot_diff_card.title')}
                </h3>
                <p className="font-sans text-title-md text-primary font-medium mb-3">
                  {t('elder.spot_diff_card.subtitle')}
                </p>
                <p className="font-sans text-body-md text-on-surface-variant leading-relaxed mb-6">
                  {t('elder.spot_diff_card.desc')}
                </p>
              </div>

              <div className="pt-2">
                <NavLink
                  to="/games"
                  className="min-h-[52px] w-full px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center justify-between shadow-sm transition-colors text-center"
                >
                  <span className="font-sans text-title-md font-bold">{t('common.play_now')}</span>
                  <MaterialIcon name="arrow_forward" size={24} />
                </NavLink>
              </div>
            </article>

            {/* Card 3: Pattern Recall */}
            <article className="flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group border border-outline-variant/30">
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-5 bg-surface-container-high">
                  <div className="w-full h-full bg-gradient-to-br from-secondary-container via-surface-container to-primary-fixed/40 p-4 flex items-center justify-center relative">
                    {/* SVG Chimes Motif from Stitch design */}
                    <svg className="w-28 h-28 text-primary" fill="none" viewBox="0 0 120 120">
                      <circle className="opacity-40" cx="60" cy="60" r="48" stroke="currentColor" strokeDasharray="6 6" strokeWidth="3" />
                      <circle cx="36" cy="46" fill="#2F6560" r="14" />
                      <circle cx="84" cy="46" fill="#4D6449" r="14" />
                      <circle cx="60" cy="84" fill="#124D48" r="16" />
                      <path className="opacity-50" d="M36 46L60 84L84 46" stroke="currentColor" strokeWidth="2" />
                      <circle cx="60" cy="60" fill="#FFDEAB" r="6" />
                    </svg>
                    <div className="absolute bottom-2 text-center text-primary font-sans text-body-sm font-semibold">
                      {t('elder.pattern_recall_card.harmonic_tones')}
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-sans text-label-lg font-bold flex items-center gap-1.5 shadow-sm">
                    <MaterialIcon name="music_note" size={18} />
                    <span>{t('elder.pattern_recall_card.tag')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-secondary mb-1">
                  <MaterialIcon name="graphic_eq" size={22} />
                  <span className="font-sans text-label-lg uppercase tracking-wide font-bold">
                    {t('elder.pattern_recall_card.sound_sequences')}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                  {t('elder.pattern_recall_card.title')}
                </h3>
                <p className="font-sans text-title-md text-primary font-medium mb-3">
                  {t('elder.pattern_recall_card.subtitle')}
                </p>
                <p className="font-sans text-body-md text-on-surface-variant leading-relaxed mb-6">
                  {t('elder.pattern_recall_card.desc')}
                </p>
              </div>

              <div className="pt-2">
                <NavLink
                  to="/games/pattern-recall"
                  className="min-h-[52px] w-full px-6 rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center justify-between shadow-sm transition-colors text-center"
                >
                  <span className="font-sans text-title-md font-bold">{t('common.play_now')}</span>
                  <MaterialIcon name="arrow_forward" size={24} />
                </NavLink>
              </div>
            </article>
          </div>

          {/* LOWER BENTO GRID: Today's Progress & Next Reminder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* 1. Today's Activities Card */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-md flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center">
                      <MaterialIcon name="task_alt" size={24} />
                    </div>
                    <h3 className="font-sans text-title-md text-on-surface font-bold">
                      {t('elder.today_activities')}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-sans text-label-md font-semibold">
                    {t('elder.done_percent', { percent: progressPercent })}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-sans text-numeric-stat text-primary font-bold">
                    {completedCount}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface-variant">
                    {t('elder.completed_counter', { completed: completedCount, total: activities.length })}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-surface-container h-3.5 rounded-full overflow-hidden mb-6">
                  <div
                    className="bg-secondary h-full rounded-full transition-all duration-700"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Interactive Checklist */}
                <div className="flex flex-col gap-2.5 mb-6">
                  {activities.map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => toggleActivity(act.id)}
                      className={`flex items-center justify-between p-3 rounded-xl transition-all text-left cursor-pointer ${
                        act.completed
                          ? 'bg-surface-container-low text-on-surface-variant'
                          : 'bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <MaterialIcon
                          name={act.completed ? 'check_circle' : 'radio_button_unchecked'}
                          size={24}
                          className={act.completed ? 'text-secondary' : 'text-outline'}
                        />
                        <span
                          className={`font-sans text-body-md font-medium ${
                            act.completed ? 'line-through opacity-70' : 'text-on-surface'
                          }`}
                        >
                          {getActivityTitle(act.id, act.title)}
                        </span>
                      </div>
                      {act.timeLabel && (
                        <span className="text-xs font-semibold text-outline">
                          {act.timeLabel}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary-container/40 text-on-secondary-container flex items-center gap-3">
                <MaterialIcon name="sentiment_very_satisfied" size={24} className="text-secondary" />
                <p className="font-sans text-body-md font-semibold text-primary">
                  {t('elder.praise_banner')}
                </p>
              </div>
            </div>

            {/* 2. Next Reminder Card */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-md flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center">
                      <MaterialIcon name="schedule" size={24} />
                    </div>
                    <h3 className="font-sans text-title-md text-on-surface font-bold">
                      {t('elder.next_reminder')}
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-sans text-label-md font-semibold ${
                      nextReminder.completed
                        ? 'bg-secondary-fixed text-on-secondary-fixed'
                        : 'bg-tertiary-fixed text-on-tertiary-fixed'
                    }`}
                  >
                    {nextReminder.completed ? t('common.completed') : t('common.upcoming')}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-surface-container-low mb-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-lowest shadow-xs flex items-center justify-center text-primary shrink-0">
                    <MaterialIcon name={nextReminder.icon} size={30} />
                  </div>
                  <div>
                    <div className="font-sans text-label-md text-secondary font-bold uppercase tracking-wider">
                      {t('elder.reminder_item.scheduled_time')}
                    </div>
                    <h4 className="font-sans text-title-md text-on-surface font-bold mt-0.5">
                      {t('elder.reminder_item.title')}
                    </h4>
                    <p className="font-sans text-body-md text-on-surface-variant mt-1 leading-relaxed">
                      {t('elder.reminder_item.desc')}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-surface-container flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-on-surface-variant font-sans text-body-sm">
                    <MaterialIcon name="notifications_active" size={20} className="text-secondary" />
                    <span>{t('elder.chime_scheduled', { time: nextReminder.time })}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleHearReminder}
                    className="text-primary hover:underline font-sans text-title-md font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <MaterialIcon name="volume_up" size={20} />
                    <span>{t('elder.listen')}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={markReminderDone}
                  disabled={nextReminder.completed}
                  className={`min-h-[52px] w-full px-5 rounded-xl font-sans text-title-md font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer ${
                    nextReminder.completed
                      ? 'bg-secondary text-on-secondary cursor-default'
                      : 'bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed'
                  }`}
                >
                  <MaterialIcon name={nextReminder.completed ? 'done_all' : 'check'} size={24} />
                  <span>
                    {nextReminder.completed ? t('elder.completed_done') : t('elder.mark_done')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

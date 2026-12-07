import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useSpeech } from '../hooks/useSpeech';

export const LandingPage: React.FC = () => {
  const { t } = useTranslation();
  const { isSpeaking, toggle } = useSpeech();

  const handleHearLanding = () => {
    toggle(t('landing.hear_landing_speech'));
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <AccessibilityBar />
      <Navbar />

      <main className="flex-1 pt-24">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Subtle Ambient Blobs */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-10 -bottom-20 w-80 h-80 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container/60 text-secondary w-fit font-sans text-xs font-bold uppercase tracking-wider">
                <MaterialIcon name="spa" size={18} />
                <span>{t('landing.hero_badge')}</span>
              </div>

              <h1 className="font-headline text-display-lg lg:text-[3.25rem] text-primary font-bold leading-tight tracking-tight">
                {t('landing.hero_title')}{' '}
                <span className="italic font-normal">{t('landing.hero_title_highlight')}</span>
              </h1>

              <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                {t('landing.hero_sub')}
              </p>

              {/* Spoken Narration Button */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleHearLanding}
                  className={`min-h-[56px] px-6 rounded-xl flex items-center gap-3 transition-all shadow-md cursor-pointer ${
                    isSpeaking
                      ? 'bg-tertiary text-on-tertiary animate-pulse'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <MaterialIcon name={isSpeaking ? 'pause_circle' : 'volume_up'} size={28} />
                  <div className="text-left">
                    <div className="font-sans text-title-md font-bold leading-tight">
                      {isSpeaking ? t('common.listening') : t('common.hear_this_page')}
                    </div>
                    <div className="font-sans text-xs opacity-90">
                      {isSpeaking ? t('common.click_to_pause') : t('common.press_to_listen')}
                    </div>
                  </div>
                </button>

                <NavLink
                  to="/elder"
                  className="min-h-[56px] px-6 rounded-xl bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed flex items-center gap-2 font-sans text-title-md font-bold shadow-xs transition-colors"
                >
                  <span>{t('nav.open_elder_view')}</span>
                  <MaterialIcon name="arrow_forward" size={22} />
                </NavLink>

                <NavLink
                  to="/caregiver"
                  className="min-h-[56px] px-6 rounded-xl border border-outline-variant hover:bg-surface-container font-sans text-title-md font-semibold text-primary transition-colors flex items-center gap-2"
                >
                  <MaterialIcon name="space_dashboard" size={22} />
                  <span>{t('nav.caregiver_portal')}</span>
                </NavLink>
              </div>

              <div className="flex items-center gap-6 pt-4 text-xs font-semibold text-on-surface-variant flex-wrap">
                <div className="flex items-center gap-1.5">
                  <MaterialIcon name="check_circle" size={18} className="text-secondary" />
                  <span>{t('landing.no_rush')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MaterialIcon name="check_circle" size={18} className="text-secondary" />
                  <span>{t('landing.large_controls')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MaterialIcon name="check_circle" size={18} className="text-secondary" />
                  <span>{t('landing.languages_available')}</span>
                </div>
              </div>
            </div>

            {/* HERO PHOTOGRAPHY FROM STITCH */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-xl border-4 border-surface-container-lowest bg-surface-container">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVXTah4rkrw5xQXHjtpZNKtwLpPmHWeyCbDRsYRUeWVHTrnp_C-apgImSn-UNwVQQWo3dgEpBD-jZE0sXp6lP4Fc2oQfXKbkK3vnxu1lGt68gLGcDakqcw0q_E6e7MbluiAFZbboPXFZiV4zy2JTkIH4OuuVxkAnBvpbTD2EdTECRZUpj-m8xcoaqXSiG67ZoFPZ8nOoz-YQ7WqahuiuiEbScRFLWNaW-YgoVd6nDPs6TqOVtBvAiY"
                  alt="Elderly Indian mother and adult daughter smiling warmly while interacting together on a tablet"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-on-primary">
                    <div className="font-headline text-lg font-bold">{t('landing.image_quote_title')}</div>
                    <p className="font-sans text-xs opacity-90 mt-1">
                      {t('landing.image_quote_sub')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE PILLARS SECTION */}
        <section id="features" className="py-16 bg-surface-container-low/50 border-y border-surface-container-high/60 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-secondary text-xs font-bold uppercase mb-3">
                <MaterialIcon name="favorite" size={16} />
                <span>{t('landing.features_badge')}</span>
              </div>
              <h2 className="font-headline text-headline-lg text-primary font-bold">
                {t('landing.features_title')}
              </h2>
              <p className="font-sans text-body-md text-on-surface-variant mt-2">
                {t('landing.features_sub')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center mb-4">
                    <MaterialIcon name="filter_vintage" size={26} />
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                    {t('landing.pillars.games_title')}
                  </h3>
                  <p className="font-sans text-body-sm text-on-surface-variant leading-relaxed">
                    {t('landing.pillars.games_desc')}
                  </p>
                </div>
                <NavLink to="/games" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                  <span>{t('landing.pillars.explore_games')}</span>
                  <MaterialIcon name="arrow_forward" size={16} />
                </NavLink>
              </div>

              {/* Feature 2 */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center mb-4">
                    <MaterialIcon name="record_voice_over" size={26} />
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                    {t('landing.pillars.voice_title')}
                  </h3>
                  <p className="font-sans text-body-sm text-on-surface-variant leading-relaxed">
                    {t('landing.pillars.voice_desc')}
                  </p>
                </div>
                <div className="mt-4 text-xs font-bold text-secondary">
                  {t('landing.pillars.voice_sub')}
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center mb-4">
                    <MaterialIcon name="local_cafe" size={26} />
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                    {t('landing.pillars.reminders_title')}
                  </h3>
                  <p className="font-sans text-body-sm text-on-surface-variant leading-relaxed">
                    {t('landing.pillars.reminders_desc')}
                  </p>
                </div>
                <div className="mt-4 text-xs font-bold text-primary">
                  {t('landing.pillars.reminders_sub')}
                </div>
              </div>

              {/* Feature 4 */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed font-bold flex items-center justify-center mb-4">
                    <MaterialIcon name="diversity_1" size={26} />
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-2">
                    {t('landing.pillars.telemetry_title')}
                  </h3>
                  <p className="font-sans text-body-sm text-on-surface-variant leading-relaxed">
                    {t('landing.pillars.telemetry_desc')}
                  </p>
                </div>
                <NavLink to="/caregiver" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-tertiary hover:underline">
                  <span>{t('landing.pillars.view_telemetry')}</span>
                  <MaterialIcon name="arrow_forward" size={16} />
                </NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* MANIFESTO SECTION */}
        <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
          <div className="bg-surface-container-lowest rounded-2xl p-8 lg:p-12 shadow-md border border-outline-variant/40">
            <div className="w-16 h-16 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center mx-auto mb-6">
              <MaterialIcon name="sentiment_satisfied" size={36} />
            </div>
            <h2 className="font-headline text-headline-lg text-primary font-bold mb-4">
              {t('landing.manifesto_quote')}
            </h2>
            <p className="font-sans text-body-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
              {t('landing.manifesto_sub')}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <NavLink
                to="/elder"
                className="px-8 py-3.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-sans text-title-md font-bold shadow-md transition-all"
              >
                {t('landing.experience_btn')}
              </NavLink>
              <NavLink
                to="/login"
                className="px-8 py-3.5 rounded-xl bg-surface-container-high hover:bg-surface-variant text-on-surface font-sans text-title-md font-bold transition-colors"
              >
                {t('landing.register_btn')}
              </NavLink>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

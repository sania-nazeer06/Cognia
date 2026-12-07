import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-surface-container-low border-t border-surface-container-high py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">
              <MaterialIcon name="psychology_alt" size={24} />
            </div>
            <div>
              <span className="font-headline text-lg text-primary font-bold">{t('common.brand')}</span>
              <span className="block font-sans text-xs text-secondary font-medium -mt-1">
                {t('common.every_memory_matters')}
              </span>
            </div>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-md leading-relaxed">
            {t('landing.manifesto_quote')} {t('landing.manifesto_sub')}
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-primary font-bold">
            <MaterialIcon name="support_agent" size={18} />
            <span>{t('common.helpline')}</span>
          </div>
        </div>

        <div>
          <h4 className="font-headline text-sm text-on-surface font-bold uppercase tracking-wider mb-4">
            {t('nav.mind_games')}
          </h4>
          <ul className="space-y-2 text-sm text-on-surface-variant">
            <li>
              <NavLink to="/elder" className="hover:text-primary transition-colors">
                {t('nav.home')}
              </NavLink>
            </li>
            <li>
              <NavLink to="/games" className="hover:text-primary transition-colors">
                {t('nav.mind_games')}
              </NavLink>
            </li>
            <li>
              <NavLink to="/games/memory-match" className="hover:text-primary transition-colors">
                {t('nav.memory_match')}
              </NavLink>
            </li>
            <li>
              <NavLink to="/games/pattern-recall" className="hover:text-primary transition-colors">
                {t('nav.pattern_recall')}
              </NavLink>
            </li>
            <li>
              <NavLink to="/caregiver" className="hover:text-primary transition-colors">
                {t('nav.caregiver_portal')}
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-sm text-on-surface font-bold uppercase tracking-wider mb-4">
            {t('common.senior_comfort_mode')}
          </h4>
          <ul className="space-y-2 text-sm text-on-surface-variant">
            <li className="flex items-center gap-2">
              <MaterialIcon name="record_voice_over" size={16} className="text-secondary" />
              <span>{t('elder.warm_audio_ready')}</span>
            </li>
            <li className="flex items-center gap-2">
              <MaterialIcon name="offline_pin" size={16} className="text-secondary" />
              <span>{t('caregiver.mesh_sub')}</span>
            </li>
            <li className="flex items-center gap-2">
              <MaterialIcon name="translate" size={16} className="text-secondary" />
              <span>{t('landing.languages_available')}</span>
            </li>
            <li className="flex items-center gap-2">
              <MaterialIcon name="verified_user" size={16} className="text-secondary" />
              <span>{t('auth.feature_privacy')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-surface-container-high/60 flex flex-col sm:flex-row items-center justify-between text-xs text-on-surface-variant gap-4">
        <div>{t('common.all_rights_reserved')}</div>
        <div className="flex gap-6">
          <span className="hover:underline cursor-pointer">{t('common.terms_of_care')}</span>
          <span className="hover:underline cursor-pointer">{t('common.privacy_guarantee')}</span>
          <span className="hover:underline cursor-pointer">{t('common.accessibility_statement')}</span>
        </div>
      </div>
    </footer>
  );
};

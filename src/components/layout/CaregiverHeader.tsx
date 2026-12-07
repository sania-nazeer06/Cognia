import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';
import { useCognia } from '../../context/CogniaContext';
import { SUPPORTED_LANGUAGES } from '../../i18n/config';

export const CaregiverHeader: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { setLanguage } = useCognia();

  return (
    <header className="fixed top-0 left-0 md:left-72 right-0 h-18 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 px-4 sm:px-6 md:px-gutter border-b border-surface-container-high/40 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container/60 text-secondary text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span>{t('caregiver.mesh_header')}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Language selector */}
        <div className="flex items-center bg-surface-container-lowest rounded-xl shadow-2xs px-2.5 py-1 gap-1.5 border border-outline-variant/30">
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
          to="/elder"
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 hover:bg-surface-container text-xs font-bold text-primary transition-colors shadow-2xs"
        >
          <MaterialIcon name="elderly" size={18} />
          <span>{t('caregiver.senior_view')}</span>
        </NavLink>

        <NavLink
          to="/login"
          className="w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-variant flex items-center justify-center text-on-surface"
          title={t('common.sign_out')}
        >
          <MaterialIcon name="logout" size={18} />
        </NavLink>
      </div>
    </header>
  );
};

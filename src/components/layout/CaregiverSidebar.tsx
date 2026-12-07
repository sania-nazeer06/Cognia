import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';

export const CaregiverSidebar: React.FC = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/caregiver', label: t('nav.overview_telemetry'), icon: 'space_dashboard' },
    { to: '/elder', label: t('nav.loved_ones'), icon: 'elderly' },
    { to: '/games', label: t('nav.exercises_catalog'), icon: 'extension' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-surface-container-low shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between pt-6 pb-6 border-r border-surface-container-high/60 hidden md:flex">
      <div className="flex flex-col gap-6">
        <div className="px-6">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-sm group-hover:scale-105 transition-transform">
              <MaterialIcon name="psychology" size={28} />
            </div>
            <div>
              <div className="font-headline text-headline-sm text-primary font-bold tracking-tight">
                {t('common.care_brand')}
              </div>
              <p className="font-sans text-label-md text-secondary tracking-normal font-medium">
                {t('common.every_memory_matters')}
              </p>
            </div>
          </NavLink>
        </div>

        {/* Patient Switcher */}
        <div className="px-4">
          <div className="p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-sm">
                MR
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-secondary font-bold">
                  {t('elder.active_senior')}
                </div>
                <div className="font-sans text-sm font-bold text-on-surface">
                  {t('caregiver.patient_name')}
                </div>
              </div>
            </div>
            <MaterialIcon name="unfold_more" size={20} className="text-outline" />
          </div>
        </div>

        <nav className="flex flex-col gap-2 px-4" aria-label="Caregiver Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/caregiver'}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 min-h-[50px] rounded-xl transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary font-bold shadow-[0_2px_8px_rgba(33,39,38,0.08)]'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`
              }
            >
              <MaterialIcon name={item.icon} size={22} />
              <span className="font-sans text-sm font-semibold">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-4">
        <NavLink
          to="/elder"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-primary-container text-on-primary hover:bg-primary font-bold text-sm shadow-xs transition-colors text-center"
        >
          <MaterialIcon name="visibility" size={20} />
          <span>{t('nav.switch_senior_mode')}</span>
        </NavLink>
      </div>
    </aside>
  );
};

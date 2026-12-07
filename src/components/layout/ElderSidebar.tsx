import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MaterialIcon } from '../common/MaterialIcon';

export const ElderSidebar: React.FC = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/elder', label: t('nav.home'), icon: 'cottage' },
    { to: '/games', label: t('nav.games'), icon: 'extension' },
    { to: '/games/memory-match', label: t('nav.memory_match'), icon: 'filter_vintage' },
    { to: '/games/pattern-recall', label: t('nav.pattern_recall'), icon: 'graphic_eq' },
    { to: '/caregiver', label: t('nav.caregiver_connect'), icon: 'diversity_1' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-surface-container-low shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between pt-6 pb-6 border-r border-surface-container-high/60 hidden md:flex">
      <div className="flex flex-col gap-6">
        <div className="px-6">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shadow-sm group-hover:scale-105 transition-transform">
              <MaterialIcon name="psychology_alt" size={28} />
            </div>
            <div>
              <div className="font-headline text-headline-sm text-primary tracking-tight font-semibold">
                {t('common.brand')}
              </div>
              <p className="font-sans text-label-md text-secondary tracking-normal font-medium">
                {t('common.every_memory_matters')}
              </p>
            </div>
          </NavLink>
        </div>

        <nav className="flex flex-col gap-2 px-4" aria-label="Elder Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/elder'}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 min-h-[52px] rounded-xl transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary font-bold shadow-[0_2px_8px_rgba(33,39,38,0.08)]'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`
              }
            >
              <MaterialIcon name={item.icon} size={24} />
              <span className="font-sans text-title-md">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-4">
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-[0_2px_8px_rgba(33,39,38,0.04)] flex items-center justify-between gap-3 border border-outline-variant/30">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <MaterialIcon name="sentiment_satisfied" size={28} />
            </div>
            <div>
              <div className="font-sans text-title-md text-on-surface font-semibold">
                {t('elder.user_name')}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                <span className="font-sans text-body-sm text-on-surface-variant">
                  {t('elder.gentle_day')}
                </span>
              </div>
            </div>
          </div>
          <NavLink
            to="/login"
            title={t('common.sign_out')}
            className="w-10 h-10 rounded-xl bg-surface-container-high hover:bg-surface-variant text-on-surface flex items-center justify-center transition-colors"
          >
            <MaterialIcon name="logout" size={20} />
          </NavLink>
        </div>
      </div>
    </aside>
  );
};

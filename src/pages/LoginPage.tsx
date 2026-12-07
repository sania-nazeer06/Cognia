import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useCognia } from '../context/CogniaContext';
import { SUPPORTED_LANGUAGES } from '../i18n/config';
import { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { setLanguage } = useCognia();
  const navigate = useNavigate();

  const [isLoginTab, setIsLoginTab] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>('elder');
  const [identifier, setIdentifier] = useState('auntie.meera@cognia.care');
  const [otpOrPassword, setOtpOrPassword] = useState('••••••••');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(t('auth.signing_in'));
    setTimeout(() => {
      if (selectedRole === 'elder') {
        navigate('/elder');
      } else {
        navigate('/caregiver');
      }
    }, 600);
  };

  const handleQuickDemoElder = () => {
    setSelectedRole('elder');
    setIdentifier('auntie.meera@cognia.care');
    navigate('/elder');
  };

  const handleQuickDemoCaregiver = () => {
    setSelectedRole('caregiver');
    setIdentifier('priya.raman@family.cognia.care');
    navigate('/caregiver');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <AccessibilityBar />

      <header className="h-16 px-6 border-b border-surface-container-high/60 flex items-center justify-between bg-surface/90">
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">
            <MaterialIcon name="psychology_alt" size={24} />
          </div>
          <span className="font-headline text-headline-sm text-primary font-bold">
            {t('common.brand')}
          </span>
        </NavLink>

        <div className="flex items-center gap-3">
          {/* Language selector in Auth Header */}
          <div className="flex items-center bg-surface-container-lowest rounded-xl shadow-2xs px-2.5 py-1 gap-1.5 border border-outline-variant/40">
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
            to="/"
            className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
          >
            <MaterialIcon name="arrow_back" size={18} />
            <span>{t('common.back_to_home')}</span>
          </NavLink>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 items-center gap-8">
        {/* LEFT SHOWCASE: Authentic Elder Photography */}
        <div className="lg:col-span-6 hidden lg:flex flex-col justify-between h-full max-h-[640px] rounded-3xl overflow-hidden relative shadow-lg bg-surface-container border border-outline-variant/30">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA_LoxnBBf_IZ-UmV-E_VPhS82Jn5iuhe6hX-KEhbkfZMXDPL_8gIdv1jwPF-Px2X3GFSgzc3O79NgM38S9ojWntSiZs18VZTI5wFwz5dSY8Exy943VxbU5GWhFz67PyVAYSwQsSrFJixDn7FU62zQW0-ixBx7jsI8K0AzuiafYmMc8ICoDBeWZqJXbdTaENhTaa7UjDtfWHJRhDJNOeTqJqcjhFWBVpI4qQ9ktOHhf0KNuFYZzqXw"
            alt="Warm and realistic portrait photography of a joyful elderly Indian grandfather with silver hair sitting in a naturally lit room with a tablet"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />

          <div className="relative z-10 p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest/80 text-primary text-xs font-bold uppercase backdrop-blur-xs">
              <MaterialIcon name="spa" size={16} />
              <span>{t('common.every_memory_matters')}</span>
            </div>
          </div>

          <div className="relative z-10 p-8 text-on-primary">
            <h2 className="font-headline text-headline-lg font-bold leading-tight">
              {t('auth.journey_starts')}
            </h2>
            <p className="font-sans text-sm opacity-90 mt-2 max-w-md leading-relaxed">
              {t('auth.journey_quote')}
            </p>
            <div className="mt-6 pt-4 border-t border-on-primary/20 flex items-center gap-4 text-xs flex-wrap">
              <span>{t('auth.feature_multilingual')}</span>
              <span>{t('auth.feature_single_tap')}</span>
              <span>{t('auth.feature_privacy')}</span>
            </div>
          </div>
        </div>

        {/* RIGHT AUTHENTICATION PANEL */}
        <div className="lg:col-span-6 w-full max-w-lg mx-auto bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-md border border-outline-variant/40">
          {/* Tabs */}
          <div className="flex border-b border-surface-container-high mb-6">
            <button
              type="button"
              onClick={() => setIsLoginTab(true)}
              className={`flex-1 py-3 font-headline text-base font-bold transition-all border-b-2 -mb-[2px] cursor-pointer ${
                isLoginTab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {t('auth.log_in_tab')}
            </button>
            <button
              type="button"
              onClick={() => setIsLoginTab(false)}
              className={`flex-1 py-3 font-headline text-base font-bold transition-all border-b-2 -mb-[2px] cursor-pointer ${
                !isLoginTab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {t('auth.sign_up_tab')}
            </button>
          </div>

          <div className="mb-6">
            <h2 className="font-headline text-headline-md text-on-surface font-bold">
              {isLoginTab ? t('auth.welcome_back') : t('auth.begin_cognia')}
            </h2>
            <p className="font-sans text-body-sm text-on-surface-variant mt-1">
              {t('auth.auth_sub')}
            </p>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <label className="block font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
              {t('auth.who_logging')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('elder');
                  setIdentifier('auntie.meera@cognia.care');
                }}
                className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                  selectedRole === 'elder'
                    ? 'border-primary bg-primary-container/10 text-primary font-bold shadow-xs ring-2 ring-primary/20'
                    : 'border-outline-variant/50 hover:bg-surface-container-low text-on-surface-variant'
                }`}
              >
                <MaterialIcon name="elderly" size={28} />
                <span className="font-sans text-sm">{t('auth.senior_elder')}</span>
                <span className="text-[10px] text-secondary font-medium">{t('auth.senior_desc')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('caregiver');
                  setIdentifier('priya.raman@family.cognia.care');
                }}
                className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                  selectedRole === 'caregiver'
                    ? 'border-primary bg-primary-container/10 text-primary font-bold shadow-xs ring-2 ring-primary/20'
                    : 'border-outline-variant/50 hover:bg-surface-container-low text-on-surface-variant'
                }`}
              >
                <MaterialIcon name="diversity_1" size={28} />
                <span className="font-sans text-sm">{t('auth.family_caregiver')}</span>
                <span className="text-[10px] text-secondary font-medium">{t('auth.caregiver_desc')}</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block font-sans text-xs font-bold text-on-surface-variant mb-1">
                {t('auth.phone_email_label')}
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-outline">
                  <MaterialIcon name="mail" size={20} />
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  placeholder="Enter phone or email"
                  className="w-full min-h-[52px] pl-11 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-sans text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-sans text-xs font-bold text-on-surface-variant">
                  {t('auth.password_otp_label')}
                </label>
                <span className="text-xs text-primary font-medium hover:underline cursor-pointer">
                  {t('auth.forgot_password')}
                </span>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-outline">
                  <MaterialIcon name="lock" size={20} />
                </span>
                <input
                  type="password"
                  value={otpOrPassword}
                  onChange={(e) => setOtpOrPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full min-h-[52px] pl-11 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-sans text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
            </div>

            {statusMessage && (
              <div className="p-3 rounded-xl bg-secondary-container text-on-secondary-container text-xs font-bold text-center">
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              className="min-h-[52px] w-full mt-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-sans text-title-md font-bold shadow-md transition-all cursor-pointer"
            >
              {isLoginTab
                ? selectedRole === 'elder'
                  ? t('auth.login_btn_elder')
                  : t('auth.login_btn_caregiver')
                : t('auth.create_account_btn')}
            </button>
          </form>

          {/* Quick Demo Access Bar */}
          <div className="mt-6 pt-6 border-t border-surface-container-high">
            <div className="text-center font-sans text-xs text-on-surface-variant font-semibold mb-3">
              {t('auth.quick_demo_access')}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleQuickDemoElder}
                className="py-2.5 px-3 rounded-xl bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MaterialIcon name="cottage" size={18} />
                <span>{t('auth.open_elder_btn')}</span>
              </button>
              <button
                type="button"
                onClick={handleQuickDemoCaregiver}
                className="py-2.5 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MaterialIcon name="space_dashboard" size={18} />
                <span>{t('auth.open_caregiver_btn')}</span>
              </button>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 text-center text-xs text-on-surface-variant">
            <span>{t('auth.voice_help_signin')} </span>
            <span className="text-primary font-bold hover:underline cursor-pointer">
              {t('auth.call_helpline')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

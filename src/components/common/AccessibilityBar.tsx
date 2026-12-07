import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAccessibility } from '../../context/AccessibilityContext';
import { MaterialIcon } from './MaterialIcon';

export const AccessibilityBar: React.FC = () => {
  const { t } = useTranslation();
  const { fontScale, setFontScale, voiceGuidanceEnabled, setVoiceGuidanceEnabled } = useAccessibility();

  return (
    <div className="bg-surface-container-low border-b border-surface-container-high px-4 py-1.5 flex items-center justify-between text-xs text-on-surface-variant">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-semibold text-primary flex items-center gap-1">
          <MaterialIcon name="accessibility_new" size={16} />
          {t('common.senior_comfort_mode')}
        </span>
        <span className="hidden sm:inline">{t('common.text_size')}</span>
        <div className="inline-flex rounded-lg bg-surface p-0.5 border border-surface-container-high">
          <button
            type="button"
            onClick={() => setFontScale('normal')}
            className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
              fontScale === 'normal' ? 'bg-primary text-on-primary font-bold shadow-xs' : 'hover:bg-surface-container'
            }`}
          >
            {t('common.font_normal')}
          </button>
          <button
            type="button"
            onClick={() => setFontScale('large')}
            className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
              fontScale === 'large' ? 'bg-primary text-on-primary font-bold shadow-xs' : 'hover:bg-surface-container'
            }`}
          >
            {t('common.font_large')}
          </button>
          <button
            type="button"
            onClick={() => setFontScale('xlarge')}
            className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
              fontScale === 'xlarge' ? 'bg-primary text-on-primary font-bold shadow-xs' : 'hover:bg-surface-container'
            }`}
          >
            {t('common.font_xlarge')}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setVoiceGuidanceEnabled(!voiceGuidanceEnabled)}
          className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
            voiceGuidanceEnabled ? 'bg-secondary-container text-on-secondary-container font-medium' : 'text-outline hover:text-on-surface'
          }`}
          title="Toggle speech read-aloud support"
        >
          <MaterialIcon name={voiceGuidanceEnabled ? 'volume_up' : 'volume_off'} size={16} />
          <span>{voiceGuidanceEnabled ? t('common.voice_guidance_on') : t('common.voice_off')}</span>
        </button>
      </div>
    </div>
  );
};

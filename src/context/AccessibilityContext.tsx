import React, { createContext, useContext, useState, useEffect } from 'react';
import { FontScale } from '../types';

interface AccessibilityContextType {
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  voiceGuidanceEnabled: boolean;
  setVoiceGuidanceEnabled: (enabled: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    return (localStorage.getItem('cognia_font_scale') as FontScale) || 'normal';
  });

  const [voiceGuidanceEnabled, setVoiceGuidanceEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('cognia_voice_guidance') !== 'false';
  });

  const setFontScale = (scale: FontScale) => {
    setFontScaleState(scale);
    localStorage.setItem('cognia_font_scale', scale);
  };

  const setVoiceGuidanceEnabled = (enabled: boolean) => {
    setVoiceGuidanceEnabledState(enabled);
    localStorage.setItem('cognia_voice_guidance', String(enabled));
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-scale-normal', 'font-scale-large', 'font-scale-xlarge');
    root.classList.add(`font-scale-${fontScale}`);
  }, [fontScale]);

  return (
    <AccessibilityContext.Provider
      value={{
        fontScale,
        setFontScale,
        voiceGuidanceEnabled,
        setVoiceGuidanceEnabled,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};


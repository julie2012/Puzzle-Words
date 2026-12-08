import React, { useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { ScreenRoute } from './HomeScreen';

interface SettingsScreenProps {
  navigate: (route: ScreenRoute) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigate }) => {
  const {
    state,
    toggleSound,
    toggleMusic,
    toggleDarkMode,
    setLanguage,
    resetProgress,
  } = useGame();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const t = TRANSLATIONS[state.settings.language];

  return (
    <div className="flex flex-col justify-between flex-1 py-1">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap(state.settings.sound);
            navigate({ name: 'home' });
          }}
          aria-label="Back"
          className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>
            chevron_left
          </span>
        </button>

        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-6 py-1 gloss-btn">
          <h1 className="font-headline text-[28px] leading-[34px] text-white tracking-wide whitespace-nowrap">
            {t.settings}
          </h1>
        </div>

        <span
          className="material-symbols-outlined text-light-secondary drop-shadow"
          style={{ fontSize: '38px', fontVariationSettings: "'FILL' 1" }}
        >
          settings
        </span>
      </header>

      {/* Settings Panel */}
      <section
        aria-label="Game settings"
        className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-4 shadow-xl flex flex-col gap-3 my-auto z-20"
      >
        {/* Sound Toggle Row */}
        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-light-on-surface"
              style={{ fontSize: '26px', fontVariationSettings: "'FILL' 1" }}
            >
              volume_up
            </span>
            <span className="font-title text-[19px] text-light-on-surface">{t.sound}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.sound}
            aria-label="Toggle Sound"
            onClick={toggleSound}
            className={`relative inline-flex items-center w-14 h-8 rounded-full p-1 border-2 border-white shadow-inner transition-colors duration-100 ${
              state.settings.sound
                ? 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom'
                : 'bg-locked-stone'
            }`}
          >
            <span
              data-switch-knob="true"
              className={`w-6 h-6 rounded-full bg-white shadow transition-transform duration-100 ${
                state.settings.sound ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Music Toggle Row */}
        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: '26px', fontVariationSettings: "'FILL' 1" }}
            >
              music_note
            </span>
            <span className="font-title text-[19px] text-light-on-surface">{t.music}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.music}
            aria-label="Toggle Music"
            onClick={toggleMusic}
            className={`relative inline-flex items-center w-14 h-8 rounded-full p-1 border-2 border-white shadow-inner transition-colors duration-100 ${
              state.settings.music
                ? 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom'
                : 'bg-locked-stone'
            }`}
          >
            <span
              data-switch-knob="true"
              className={`w-6 h-6 rounded-full bg-white shadow transition-transform duration-100 ${
                state.settings.music ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Dark Mode Toggle Row */}
        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-light-secondary"
              style={{ fontSize: '26px', fontVariationSettings: "'FILL' 1" }}
            >
              dark_mode
            </span>
            <span className="font-title text-[19px] text-light-on-surface">{t.darkMode}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.darkMode}
            aria-label="Toggle Dark Mode"
            onClick={toggleDarkMode}
            className={`relative inline-flex items-center w-14 h-8 rounded-full p-1 border-2 border-white shadow-inner transition-colors duration-100 ${
              state.settings.darkMode
                ? 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom'
                : 'bg-locked-stone'
            }`}
          >
            <span
              data-switch-knob="true"
              className={`w-6 h-6 rounded-full bg-white shadow transition-transform duration-100 ${
                state.settings.darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Language Selector Row */}
        <div className="relative flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-light-on-surface" style={{ fontSize: '26px' }}>
              language
            </span>
            <span className="font-title text-[19px] text-light-on-surface">{t.language}</span>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap(state.settings.sound);
                setLangMenuOpen((o) => !o);
              }}
              aria-expanded={langMenuOpen}
              className="inline-flex items-center gap-1 bg-light-surface-container border border-pink-border rounded-full px-3 py-1 text-light-on-surface shadow-sm active:scale-95 transition-transform"
            >
              <span className="font-label text-[15px] whitespace-nowrap">
                {state.settings.language}
              </span>
              <span className="material-symbols-outlined text-light-primary" style={{ fontSize: '20px' }}>
                arrow_drop_down
              </span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border-2 border-pink-border rounded-[16px] shadow-xl py-1 z-30">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setLanguage(lang);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 font-label text-[14px] transition-colors flex items-center justify-between ${
                      state.settings.language === lang
                        ? 'bg-light-surface-container text-light-primary'
                        : 'text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{lang}</span>
                    {state.settings.language === lang && (
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                        check
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Reset Progress Row */}
        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-light-primary" style={{ fontSize: '24px' }}>
              restart_alt
            </span>
            <span className="font-title text-[16px] text-light-on-surface">{t.progress}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!confirmReset) {
                soundEngine.playTap(state.settings.sound);
                setConfirmReset(true);
                window.setTimeout(() => setConfirmReset(false), 3000);
              } else {
                resetProgress();
                setConfirmReset(false);
              }
            }}
            className={`rounded-full px-3 py-1 font-label text-[13px] border transition-colors whitespace-nowrap ${
              confirmReset
                ? 'bg-light-primary text-white border-white'
                : 'bg-light-surface-container text-light-primary border-pink-border'
            }`}
          >
            {confirmReset ? t.tapToConfirm : t.reset}
          </button>
        </div>
      </section>

      {/* Bottom Meadow Accent */}
      <footer
        aria-hidden="true"
        className="flex items-center justify-between px-2 pt-2 text-white opacity-90 z-10"
      >
        <span
          className="material-symbols-outlined text-gold-bright"
          style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined text-white"
          style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined text-gold-bright"
          style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
        >
          local_florist
        </span>
      </footer>
    </div>
  );
};

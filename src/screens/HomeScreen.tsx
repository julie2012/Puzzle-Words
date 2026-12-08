import React from 'react';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';

export type ScreenRoute =
  | { name: 'home' }
  | { name: 'select-level' }
  | { name: 'gameplay'; levelId: number | 'daily'; dailyDay?: number }
  | { name: 'great-job' }
  | { name: 'game-over' }
  | { name: 'instructions' }
  | { name: 'settings' }
  | { name: 'daily' }
  | { name: 'achievements' }
  | { name: 'shop'; returnTo?: ScreenRoute };

interface HomeScreenProps {
  navigate: (route: ScreenRoute) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigate }) => {
  const { state, readyTrophyCount } = useGame();
  const t = TRANSLATIONS[state.settings.language];

  const go = (route: ScreenRoute) => {
    soundEngine.playTap(state.settings.sound);
    navigate(route);
  };

  return (
    <div className="flex flex-col justify-between flex-1">
      {/* Top Logo & Tagline */}
      <header className="flex flex-col items-center text-center gap-2 pt-1 z-10">
        <div className="flex items-center justify-center gap-2 animate-float">
          <span
            className="material-symbols-outlined text-gold-deep animate-twinkle"
            style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span
            className="material-symbols-outlined text-gold-deep"
            style={{ fontSize: '38px', fontVariationSettings: "'FILL' 1" }}
          >
            crown
          </span>
          <span
            className="material-symbols-outlined text-gold-deep animate-twinkle"
            style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1", animationDelay: '0.7s' }}
          >
            star
          </span>
        </div>

      </header>

      {/* Center Unboxed Storybook Title */}
      <section className="flex flex-col items-center justify-center my-4 z-10 relative">
        <div className="relative flex flex-col items-center text-center animate-float-slow select-none">
          {/* Decorative Theme Accents (Puzzle Piece & Golden Sparkles) */}
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-gold-bright drop-shadow-md absolute -top-5 -left-6 -rotate-12 animate-twinkle"
            style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}
          >
            extension
          </span>
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-gold-bright drop-shadow-md absolute -top-3 -right-5 rotate-12 animate-twinkle"
            style={{ fontSize: '26px', fontVariationSettings: "'FILL' 1", animationDelay: '0.6s' }}
          >
            auto_awesome
          </span>
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-pink-gloss-top drop-shadow-md absolute -bottom-3 -right-6 rotate-12 animate-twinkle"
            style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1", animationDelay: '1.1s' }}
          >
            extension
          </span>

          <h1 className="font-display font-bold flex flex-col items-center leading-[0.88] tracking-wide">
            <span className="relative inline-block -rotate-2 text-[68px] sm:text-[76px]">
              <span aria-hidden="true" className="hero-title-stroke">
                Puzzle
              </span>
              <span className="absolute inset-0 bg-gradient-to-b from-[#9E63FF] via-[#712AE2] to-[#4C1D95] dark:from-[#EFE2FF] dark:via-[#CBB2FF] dark:to-[#9366F5] bg-clip-text text-transparent">
                Puzzle
              </span>
            </span>

            <span className="relative inline-block rotate-1 -mt-1 text-[72px] sm:text-[80px]">
              <span aria-hidden="true" className="hero-title-stroke-pink">
                Words
              </span>
              <span className="absolute inset-0 bg-gradient-to-b from-[#FF75B5] via-[#D81B7A] to-[#A20055] dark:from-[#FFC2DF] dark:via-[#FF75B5] dark:to-[#D81B7A] bg-clip-text text-transparent">
                Words
              </span>
            </span>
          </h1>
        </div>
      </section>

      {/* Primary Action Buttons */}
      <nav
        aria-label="Main menu"
        className="flex flex-col items-center gap-3 pb-3 z-10 w-full max-w-xs mx-auto"
      >
        <button
          type="button"
          onClick={() => go({ name: 'select-level' })}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn gloss-sheen hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
          >
            play_arrow
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.play}</span>
        </button>

        <button
          type="button"
          onClick={() => go({ name: 'instructions' })}
          className="w-11/12 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
          >
            menu_book
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.instructions}</span>
        </button>

        <button
          type="button"
          onClick={() => go({ name: 'settings' })}
          className="w-10/12 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
          >
            settings
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.settings}</span>
        </button>

        {/* Quick Feature Links: Daily Puzzle & Trophies */}
        <div className="grid grid-cols-2 gap-2 w-full pt-1">
          <button
            type="button"
            onClick={() => go({ name: 'daily' })}
            className="flex items-center justify-center gap-1.5 bg-white border-2 border-pink-border rounded-full px-3 py-2 text-light-primary shadow-md active:translate-y-0.5 transition-transform"
          >
            <span
              className="material-symbols-outlined text-gold-deep"
              style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
            >
              calendar_today
            </span>
            <span className="font-label text-[13px] whitespace-nowrap">{t.daily}</span>
          </button>

          <button
            type="button"
            onClick={() => go({ name: 'achievements' })}
            className="relative flex items-center justify-center gap-1.5 bg-white border-2 border-pink-border rounded-full px-3 py-2 text-light-primary shadow-md active:translate-y-0.5 transition-transform"
          >
            <span
              className="material-symbols-outlined text-gold-deep"
              style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
            <span className="font-label text-[13px] whitespace-nowrap">{t.trophies}</span>
            {readyTrophyCount > 0 && (
              <span
                aria-label={`${readyTrophyCount} trophies ready to collect`}
                className="ml-0.5 bg-gold-bright text-light-on-surface border border-gold-deep rounded-full px-1.5 text-[11px] font-label font-bold tabular-nums animate-pulse-glow"
              >
                {readyTrophyCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Bottom Meadow Accent */}
      <div
        aria-hidden="true"
        className="flex items-center justify-between px-2 pt-1 text-white opacity-90 z-10"
      >
        <span
          className="material-symbols-outlined text-gold-bright animate-sway"
          style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined text-white animate-sway"
          style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1", animationDelay: '0.4s' }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined text-gold-bright animate-sway"
          style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1", animationDelay: '0.8s' }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined text-white animate-sway"
          style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1", animationDelay: '1.2s' }}
        >
          local_florist
        </span>
      </div>
    </div>
  );
};

import React from 'react';
import { DESIGN_IMAGES } from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { StoryImage } from '../components/StoryImage';
import { ScreenRoute } from './HomeScreen';

interface GameOverScreenProps {
  navigate: (route: ScreenRoute) => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ navigate }) => {
  const { state } = useGame();
  const t = TRANSLATIONS[state.settings.language];

  const handleHome = () => {
    soundEngine.playTap(state.settings.sound);
    navigate({ name: 'home' });
  };

  const handleRetry = () => {
    soundEngine.playTap(state.settings.sound);
    navigate({
      name: 'gameplay',
      levelId: state.lastResult.levelId,
      dailyDay: state.lastResult.dailyDay,
    });
  };

  return (
    <div className="flex flex-col justify-between items-center flex-1 text-center py-2">
      {/* Top Ribbon */}
      <header className="flex items-center justify-center gap-3 pt-1 z-10 w-full">
        <span
          className="material-symbols-outlined text-gold-bright animate-twinkle"
          style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-6 py-2 gloss-btn">
          <h1 className="font-display text-[32px] leading-[36px] text-white tracking-wide whitespace-nowrap">
            {t.gameOver}
          </h1>
        </div>
        <span
          className="material-symbols-outlined text-gold-bright animate-twinkle"
          style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1", animationDelay: '0.6s' }}
        >
          star
        </span>
      </header>

      {/* Sad Character Illustration */}
      <section className="w-full max-w-xs z-10">
        <div className="rounded-[32px] overflow-hidden border-4 border-white shadow-xl bg-white animate-float-slow">
          <StoryImage
            src={DESIGN_IMAGES.sadGirl}
            alt="Sad little girl resting her chin in her hands"
            className="w-full h-56 object-cover"
            fallbackEmoji="🥺"
            fallbackLabel="Try Again!"
          />
        </div>
      </section>

      {/* Score Summary Card */}
      <article className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] px-6 py-4 shadow-xl flex flex-col items-center gap-2 w-full max-w-xs z-10">
        <p className="font-title text-[20px] text-light-on-surface">{t.yourScore}</p>
        <div className="flex items-center justify-center gap-2">
          <span
            className="material-symbols-outlined text-gold-deep"
            style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span className="font-display text-[36px] text-light-on-surface tabular-nums">
            {state.score}
          </span>
        </div>
      </article>

      {/* Action Buttons */}
      <footer className="grid grid-cols-2 gap-3 w-full max-w-xs pb-2 z-10">
        <button
          type="button"
          onClick={handleHome}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
          >
            home
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.home}</span>
        </button>

        <button
          type="button"
          onClick={handleRetry}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: '22px' }}>
            refresh
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.tryAgain}</span>
        </button>
      </footer>
    </div>
  );
};

import React from 'react';
import { DESIGN_IMAGES, TOTAL_STORY_LEVELS } from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { StoryImage } from '../components/StoryImage';
import { ScreenRoute } from './HomeScreen';

interface GreatJobScreenProps {
  navigate: (route: ScreenRoute) => void;
}

export const GreatJobScreen: React.FC<GreatJobScreenProps> = ({ navigate }) => {
  const { state } = useGame();
  const t = TRANSLATIONS[state.settings.language];
  const { lastResult } = state;

  const handleNext = () => {
    soundEngine.playTap(state.settings.sound);
    if (lastResult.levelId === 'daily') {
      navigate({ name: 'daily' });
      return;
    }
    const nextNum = Number(lastResult.levelId) + 1;
    if (nextNum <= TOTAL_STORY_LEVELS) {
      navigate({ name: 'gameplay', levelId: nextNum });
    } else {
      navigate({ name: 'select-level' });
    }
  };

  const confettiPieces = [
    { left: '8%', color: 'bg-gold-bright', delay: '0s', duration: '2.4s' },
    { left: '20%', color: 'bg-pink-gloss-top', delay: '0.4s', duration: '2.7s' },
    { left: '34%', color: 'bg-meadow-light', delay: '0.2s', duration: '2.3s' },
    { left: '50%', color: 'bg-sky-top', delay: '0.6s', duration: '2.8s' },
    { left: '66%', color: 'bg-gold-deep', delay: '0.15s', duration: '2.5s' },
    { left: '80%', color: 'bg-pink-border', delay: '0.5s', duration: '2.6s' },
    { left: '91%', color: 'bg-gold-bright', delay: '0.3s', duration: '2.4s' },
  ];

  return (
    <div className="flex flex-col justify-between items-center flex-1 text-center py-2 relative">
      {/* Falling celebration sparkles */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-64 overflow-hidden pointer-events-none z-0">
        {confettiPieces.map((piece, idx) => (
          <span
            key={idx}
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
            className={`absolute top-0 w-2.5 h-2.5 rounded-sm ${piece.color} animate-confetti-fall`}
          />
        ))}
      </div>

      {/* Celebration Ribbon & Stars */}
      <header className="flex flex-col items-center gap-3 pt-1 z-10">
        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-6 py-2 gloss-btn animate-pop-in">
          <h1 className="font-display text-[32px] leading-[36px] text-white tracking-wide">
            {t.greatJob}
          </h1>
        </div>

        <div className="flex items-end justify-center gap-2 drop-shadow-md">
          {[1, 2, 3].map((starNum) => {
            const active = starNum <= lastResult.stars;
            return (
              <span
                key={starNum}
                className={`material-symbols-outlined ${
                  starNum === 2 ? '-translate-y-2' : ''
                } ${active ? 'text-gold-bright animate-star-pop' : 'text-white/75'}`}
                style={{
                  fontSize: starNum === 2 ? '64px' : '48px',
                  fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0",
                  animationDelay: active ? `${(starNum - 1) * 140}ms` : undefined,
                }}
              >
                star
              </span>
            );
          })}
        </div>
      </header>

      {/* Word Found & Coin Reward */}
      <section aria-label="Level rewards" className="flex flex-col items-center gap-2 z-10">
        <p className="font-title text-[16px] text-light-on-surface">{t.youFoundWord}</p>

        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-6 py-2 gloss-btn">
          <span className="font-headline text-[24px] text-white tracking-widest">
            {lastResult.word}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white border-2 border-gold-deep rounded-full px-4 py-1 shadow-md mt-1">
          <span
            className="material-symbols-outlined text-gold-deep"
            style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
          >
            monetization_on
          </span>
          <span className="font-title text-[20px] text-light-on-surface tabular-nums">
            +{lastResult.coinsEarned}
          </span>
        </div>

        {lastResult.newlyEligibleTrophies.length > 0 && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap(state.settings.sound);
              navigate({ name: 'achievements' });
            }}
            className="inline-flex items-center gap-1.5 bg-gold-bright text-light-on-surface border-2 border-white rounded-full px-4 py-1 shadow-md animate-pop-in active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
            <span className="font-label text-[13px] font-bold">
              Trophy Ready: {lastResult.newlyEligibleTrophies[0]} — Collect!
            </span>
          </button>
        )}
      </section>

      {/* Cheering Characters */}
      <section className="w-full max-w-xs z-10 my-2">
        <div className="rounded-[32px] overflow-hidden border-4 border-white shadow-xl bg-white animate-float-slow">
          <StoryImage
            src={DESIGN_IMAGES.cheerGirlBunny}
            alt="Happy girl and bunny cheering with hearts"
            className="w-full h-48 object-cover"
            fallbackEmoji="🎉"
            fallbackLabel={t.greatJob}
          />
        </div>
      </section>

      {/* Primary Next Level CTA */}
      <footer className="w-full max-w-xs pb-2 z-10">
        <button
          type="button"
          onClick={handleNext}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn gloss-sheen hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-100"
        >
          <span className="font-headline text-[24px] whitespace-nowrap">
            {lastResult.levelId === 'daily'
              ? t.dailyPuzzle
              : lastResult.levelId === TOTAL_STORY_LEVELS
                ? t.selectLevel
                : t.nextLevel}
          </span>
          <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: '28px' }}>
            chevron_right
          </span>
        </button>
      </footer>
    </div>
  );
};

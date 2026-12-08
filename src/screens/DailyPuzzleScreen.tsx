import React from 'react';
import {
  DAILY_DAY_NAMES,
  DESIGN_IMAGES,
  getTodayWeekdayIndex,
} from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { StoryImage } from '../components/StoryImage';
import { ScreenRoute } from './HomeScreen';

interface DailyPuzzleScreenProps {
  navigate: (route: ScreenRoute) => void;
}

const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export const DailyPuzzleScreen: React.FC<DailyPuzzleScreenProps> = ({ navigate }) => {
  const { state } = useGame();
  const t = TRANSLATIONS[state.settings.language];
  const todayIdx = getTodayWeekdayIndex();
  const todayName = DAILY_DAY_NAMES[todayIdx];

  const go = (route: ScreenRoute) => {
    soundEngine.playTap(state.settings.sound);
    navigate(route);
  };

  const missedDaysCount = state.streakDays
    .slice(0, todayIdx)
    .filter((done) => !done).length;

  const firstMissedIdx = state.streakDays
    .slice(0, todayIdx)
    .findIndex((done) => !done);

  const primaryTargetDay = !state.streakDays[todayIdx]
    ? todayIdx
    : firstMissedIdx !== -1
      ? firstMissedIdx
      : todayIdx;

  return (
    <div className="flex flex-col justify-between flex-1 gap-3 py-1">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={() => go({ name: 'home' })}
          aria-label="Home"
          className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            home
          </span>
        </button>

        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-6 py-1 gloss-btn">
          <h1 className="font-headline text-[28px] leading-[34px] text-white tracking-wide whitespace-nowrap">
            {t.dailyPuzzle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => go({ name: 'shop', returnTo: { name: 'daily' } })}
          aria-label="Open Coin Shop"
          className="flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-3 py-1 shadow-md active:scale-95 transition-transform"
        >
          <span
            className="material-symbols-outlined text-gold-bright"
            style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
          >
            monetization_on
          </span>
          <span className="font-label text-[16px] text-white tabular-nums">{state.coins}</span>
        </button>
      </header>

      {/* 7-Day Streak Card */}
      <section
        aria-label="Daily streak"
        className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-4 shadow-lg flex flex-col gap-2.5 z-10"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span
              className="material-symbols-outlined text-gold-deep"
              style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <h2 className="font-title text-[20px] text-light-on-surface tabular-nums">
              {state.streakCount}-Day Streak!
            </h2>
          </div>
          <span className="font-label text-[13px] bg-light-primary text-white rounded-full px-3 py-1 whitespace-nowrap">
            +25 Coins
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEK_LABELS.map((day, idx) => {
            const done = state.streakDays[idx];
            const isToday = idx === todayIdx;
            const isMissedPast = idx < todayIdx && !done;
            const isSunday = idx === 6;
            const dayFullName = DAILY_DAY_NAMES[idx];

            if (done) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => go({ name: 'gameplay', levelId: 'daily', dailyDay: idx })}
                  aria-label={`${dayFullName} completed — replay`}
                  title={`${dayFullName}: Completed (tap to replay)`}
                  className="flex flex-col items-center gap-1 bg-white border border-pink-border rounded-[8px] py-1.5 shadow-sm active:scale-95 transition-transform"
                >
                  <span className="font-body text-[12px] text-light-on-surface-variant">{day}</span>
                  <span
                    className="material-symbols-outlined text-gold-deep"
                    style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                </button>
              );
            }

            if (isToday) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => go({ name: 'gameplay', levelId: 'daily', dailyDay: idx })}
                  aria-label={`Play today's ${dayFullName} puzzle`}
                  title={`Today (${dayFullName}) — tap to play`}
                  className="flex flex-col items-center gap-1 bg-light-primary text-white border-2 border-white rounded-[8px] py-1.5 shadow-md animate-pulse-glow active:scale-95 transition-transform"
                >
                  <span className="font-body text-[12px] font-bold">{day}</span>
                  <span
                    className="material-symbols-outlined text-gold-bright"
                    style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </button>
              );
            }

            if (isMissedPast) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => go({ name: 'gameplay', levelId: 'daily', dailyDay: idx })}
                  aria-label={`Catch up on missed ${dayFullName} puzzle`}
                  title={`Missed ${dayFullName} — tap to catch up!`}
                  className="flex flex-col items-center gap-1 bg-amber-50 dark:bg-[#3A2230] border-2 border-gold-deep rounded-[8px] py-1.5 shadow-sm active:scale-95 transition-transform"
                >
                  <span className="font-body text-[12px] text-light-primary font-bold">{day}</span>
                  <span
                    className="material-symbols-outlined text-gold-deep"
                    style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
                  >
                    replay
                  </span>
                </button>
              );
            }

            return (
              <div
                key={idx}
                aria-label={`${dayFullName} upcoming`}
                className="flex flex-col items-center gap-1 bg-light-surface-container border border-pink-border rounded-[8px] py-1.5 opacity-75"
              >
                <span className="font-body text-[12px] text-light-on-surface-variant">{day}</span>
                {isSunday ? (
                  <span
                    className="material-symbols-outlined text-gold-deep"
                    style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
                  >
                    featured_seasonal_and_gifts
                  </span>
                ) : (
                  <span
                    className="material-symbols-outlined text-light-outline"
                    style={{ fontSize: '18px' }}
                  >
                    circle
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <p className="font-body text-[12px] text-light-on-surface-variant text-center">
          Today is <span className="text-light-primary font-bold">{todayName}</span>
          {missedDaysCount > 0
            ? ' · Tap any highlighted past day (M–S) to catch up!'
            : state.streakCount >= 7
              ? ' · All 7 days complete!'
              : ' · Come back each day to fill your streak!'}
        </p>
      </section>

      {/* Today's Mystery Gift */}
      <section aria-label="Today's bonus" className="flex flex-col items-center gap-2 z-10">
        <div className="w-44 h-44 bg-white border-4 border-pink-border rounded-[24px] overflow-hidden shadow-xl animate-float">
          <StoryImage
            src={DESIGN_IMAGES.dailyGiftBox}
            alt="Daily mystery puzzle gift box"
            className="w-full h-full object-cover scale-110"
            fallbackEmoji="🎁"
          />
        </div>
        <p className="font-body text-[13px] text-light-on-surface bg-white border border-pink-border rounded-full px-4 py-1.5 shadow-sm text-center">
          {state.streakCount >= 7
            ? '7-Day Streak complete! Check Trophies to collect!'
            : t.dailyBonusNote}
        </p>
      </section>

      {/* Primary Play CTA */}
      <footer className="w-full max-w-xs mx-auto pb-2 z-10">
        <button
          type="button"
          onClick={() =>
            go({ name: 'gameplay', levelId: 'daily', dailyDay: primaryTargetDay })
          }
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn gloss-sheen hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
          >
            play_arrow
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">
            {!state.streakDays[todayIdx]
              ? `Play ${todayName} Puzzle`
              : firstMissedIdx !== -1
                ? `Catch Up: ${DAILY_DAY_NAMES[firstMissedIdx]}`
                : t.playDailyPuzzle}
          </span>
        </button>
      </footer>
    </div>
  );
};

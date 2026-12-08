import React, { useState } from 'react';
import { CastleMapScene } from '../components/CastleMapScene';
import {
  STORY_LEVELS,
  TOTAL_STORY_LEVELS,
} from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { ScreenRoute } from './HomeScreen';

interface SelectLevelScreenProps {
  navigate: (route: ScreenRoute) => void;
}

const LEVELS_PER_PAGE = 6;
const TOTAL_PAGES = Math.ceil(TOTAL_STORY_LEVELS / LEVELS_PER_PAGE); // 34 pages (200 levels)

export const SelectLevelScreen: React.FC<SelectLevelScreenProps> = ({ navigate }) => {
  const { state } = useGame();
  const t = TRANSLATIONS[state.settings.language];

  const currentPageIndex = Math.floor((state.unlockedMaxLevel - 1) / LEVELS_PER_PAGE);
  const [pageIndex, setPageIndex] = useState<number>(currentPageIndex);
  const [jumpOpen, setJumpOpen] = useState(false);

  const go = (route: ScreenRoute) => {
    soundEngine.playTap(state.settings.sound);
    navigate(route);
  };

  const startIdx = pageIndex * LEVELS_PER_PAGE;
  const pageLevels = STORY_LEVELS.slice(startIdx, startIdx + LEVELS_PER_PAGE);
  const rangeStart = startIdx + 1;
  const rangeEnd = Math.min(TOTAL_STORY_LEVELS, startIdx + LEVELS_PER_PAGE);

  const rows = [
    pageLevels.slice(0, 2),
    pageLevels.slice(2, 4),
    pageLevels.slice(4, 6),
  ].filter((row) => row.length > 0);

  const changePage = (nextPage: number) => {
    soundEngine.playTap(state.settings.sound);
    setPageIndex(Math.max(0, Math.min(TOTAL_PAGES - 1, nextPage)));
    setJumpOpen(false);
  };

  return (
    <div className="flex flex-col justify-between flex-1 relative">

      {/* Top HUD Bar */}
      <header className="relative z-10 flex items-center justify-between gap-2">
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

        <div className="flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full pl-2 pr-1 py-1 shadow-md">
          <span
            className="material-symbols-outlined text-gold-bright"
            style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
          >
            monetization_on
          </span>
          <span className="font-label text-[16px] text-white tabular-nums px-1">
            {state.coins}
          </span>
          <button
            type="button"
            onClick={() => go({ name: 'shop', returnTo: { name: 'select-level' } })}
            aria-label="Add coins"
            className="w-7 h-7 rounded-full bg-white text-light-primary inline-flex items-center justify-center shadow active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              add
            </span>
          </button>
        </div>
      </header>

      {/* Ribbon Title */}
      <div className="relative z-10 flex flex-col items-center justify-center my-1 gap-1.5">
        <div className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-7 bg-light-primary rounded-full shadow-sm"
          />
          <div className="relative z-10 min-w-[248px] inline-flex items-center justify-center bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-10 py-2 gloss-btn">
            <h1 className="font-headline text-[28px] leading-none text-white tracking-wide whitespace-nowrap text-center">
              {t.selectLevel}
            </h1>
          </div>
        </div>

        {/* Page / Chapter Navigator across all 200 levels */}
        <div className="flex items-center gap-1.5 relative">
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => changePage(pageIndex - 1)}
            aria-label="Previous levels"
            className="w-8 h-8 rounded-full bg-white border-2 border-pink-border text-light-primary inline-flex items-center justify-center shadow disabled:opacity-45 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap(state.settings.sound);
              setJumpOpen((o) => !o);
            }}
            className="inline-flex items-center gap-1 bg-white border-2 border-pink-border rounded-full px-3.5 py-1 shadow text-light-primary font-label text-[13px] tabular-nums active:scale-95 transition-transform"
          >
            <span>
              {rangeStart}–{rangeEnd} / {TOTAL_STORY_LEVELS}
            </span>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              arrow_drop_down
            </span>
          </button>

          <button
            type="button"
            disabled={pageIndex === TOTAL_PAGES - 1}
            onClick={() => changePage(pageIndex + 1)}
            aria-label="Next levels"
            className="w-8 h-8 rounded-full bg-white border-2 border-pink-border text-light-primary inline-flex items-center justify-center shadow disabled:opacity-45 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
              chevron_right
            </span>
          </button>

          {pageIndex !== currentPageIndex && (
            <button
              type="button"
              onClick={() => changePage(currentPageIndex)}
              className="ml-1 bg-gold-bright border-2 border-white rounded-full px-2.5 py-1 font-label text-[11px] font-bold text-light-on-surface shadow active:scale-95 transition-transform whitespace-nowrap"
            >
              Lv {state.unlockedMaxLevel}
            </button>
          )}

          {/* Quick Jump Grid across 200 levels */}
          {jumpOpen && (
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-72 max-h-60 overflow-y-auto bg-white border-2 border-pink-border rounded-[20px] shadow-2xl p-2.5 z-40 grid grid-cols-3 gap-1.5">
              {Array.from({ length: TOTAL_PAGES }, (_, idx) => {
                const s = idx * LEVELS_PER_PAGE + 1;
                const e = Math.min(TOTAL_STORY_LEVELS, (idx + 1) * LEVELS_PER_PAGE);
                const hasUnlocked = s <= state.unlockedMaxLevel;
                const isCurrent = idx === pageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => changePage(idx)}
                    className={`rounded-full px-2 py-1.5 font-label text-[11px] tabular-nums border transition-colors ${
                      isCurrent
                        ? 'bg-light-primary text-white border-light-primary'
                        : hasUnlocked
                          ? 'bg-light-surface-container-low text-light-primary border-pink-border'
                          : 'bg-gray-100 dark:bg-[#24151D] text-light-outline border-gray-200 dark:border-pink-border/40'
                    }`}
                  >
                    {s}–{e}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Castle & Winding Level Map */}
      <section
        aria-label="Level progression"
        className="relative z-10 flex-1 -mx-4 px-4 flex flex-col justify-between pt-32 sm:pt-36 pb-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <CastleMapScene />
        </div>

        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="relative z-10 grid grid-cols-2 items-start">
            {row.map((level, colIdx) => {
              const lvlNum = Number(level.id);
              const isUnlocked = lvlNum <= state.unlockedMaxLevel;
              const isCurrentFrontier = lvlNum === state.unlockedMaxLevel;
              const earnedStars = state.levelStars[lvlNum] || 0;

              return (
                <div
                  key={level.id}
                  className={`flex flex-col items-center gap-1 ${colIdx === 1 ? 'mt-9 sm:mt-10' : ''}`}
                >
                  {isUnlocked ? (
                    <>
                      <div className="flex items-center gap-0.5 drop-shadow">
                        {[1, 2, 3].map((starIdx) => (
                          <span
                            key={starIdx}
                            className={`material-symbols-outlined ${
                              starIdx <= earnedStars ? 'text-gold-bright' : 'text-white'
                            }`}
                            style={{
                              fontSize: starIdx === 2 ? '24px' : '20px',
                              fontVariationSettings:
                                starIdx <= earnedStars ? "'FILL' 1" : "'FILL' 0",
                            }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => go({ name: 'gameplay', levelId: lvlNum })}
                        aria-label={`Play Level ${lvlNum}`}
                        className={`w-20 h-16 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 gloss-btn flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0.5 transition-transform ${
                          isCurrentFrontier
                            ? 'border-gold-bright ring-4 ring-gold-bright/70 animate-pulse-glow'
                            : 'border-white'
                        }`}
                      >
                        <span className="font-headline text-[24px] text-white tabular-nums">
                          {lvlNum}
                        </span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-0.5 text-white opacity-80">
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                          star
                        </span>
                        <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>
                          star
                        </span>
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                          star
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled
                        aria-label={`Level ${lvlNum} locked`}
                        className="w-20 h-16 rounded-full bg-locked-stone border-2 border-white stone-btn flex flex-col items-center justify-center cursor-not-allowed"
                      >
                        <span
                          className="material-symbols-outlined text-gold-bright leading-none"
                          style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
                        >
                          lock
                        </span>
                        <span className="font-headline text-[13px] text-white/90 leading-none tabular-nums">
                          {lvlNum}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </section>

      {/* Bottom Back Button & Progress Count */}
      <footer className="relative z-10 flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={() => go({ name: 'home' })}
          aria-label="Back"
          className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
            chevron_left
          </span>
        </button>

        <div className="bg-white/95 border-2 border-pink-border rounded-full px-3.5 py-1 shadow-sm">
          <span className="font-label text-[12px] text-light-primary tabular-nums">
            {state.completedLevels.length} / {TOTAL_STORY_LEVELS} Solved
          </span>
        </div>
      </footer>
    </div>
  );
};

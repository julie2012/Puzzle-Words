import React, { useEffect, useRef, useState } from 'react';
import { JigsawBoard } from '../components/JigsawBoard';
import { WordWheel } from '../components/WordWheel';
import {
  getDailyLevelForDay,
  getStoryLevel,
  getTodayWeekdayIndex,
} from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useWebAudio } from '../hooks/useWebAudio';
import { AchievementItem, useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { ScreenRoute } from './HomeScreen';

interface GameplayScreenProps {
  levelId: number | 'daily';
  dailyDay?: number;
  navigate: (route: ScreenRoute) => void;
}

interface TrophyCelebrationState {
  trophies: AchievementItem[];
  startX: number;
  startY: number;
  flyX: number;
  flyY: number;
}

export const GameplayScreen: React.FC<GameplayScreenProps> = ({
  levelId,
  dailyDay,
  navigate,
}) => {
  const {
    state,
    achievements,
    readyTrophyCount,
    spendCoins,
    consumeBooster,
    completeLevel,
    recordGameOver,
  } = useGame();
  const t = TRANSLATIONS[state.settings.language];
  const { playSuccess } = useWebAudio(state.settings.sound);

  const resolvedDailyDay =
    levelId === 'daily' ? (dailyDay ?? getTodayWeekdayIndex()) : undefined;

  const level =
    levelId === 'daily'
      ? getDailyLevelForDay(resolvedDailyDay ?? 0)
      : getStoryLevel(levelId);

  const [puzzleSolved, setPuzzleSolved] = useState(false);
  const [statusMessage, setStatusMessage] = useState(t.assembleFirst);
  const [lives, setLives] = useState(3);
  const [usedHint, setUsedHint] = useState(false);
  const [puzzleShake, setPuzzleShake] = useState(0);
  const [trophyCelebration, setTrophyCelebration] =
    useState<TrophyCelebrationState | null>(null);
  const [trophyImpact, setTrophyImpact] = useState(false);

  const screenRef = useRef<HTMLDivElement | null>(null);
  const boardOriginRef = useRef<HTMLDivElement | null>(null);
  const trophyTargetRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearCelebrationTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    clearCelebrationTimers();
    setPuzzleSolved(false);
    setStatusMessage(t.assembleFirst);
    setLives(3);
    setUsedHint(false);
    setPuzzleShake(0);
    setTrophyCelebration(null);
    setTrophyImpact(false);
    return () => clearCelebrationTimers();
  }, [levelId, resolvedDailyDay, t.assembleFirst]);

  const handlePuzzleSolved = () => {
    setPuzzleSolved(true);
    setStatusMessage(t.puzzleSolved);
  };

  const handleHint = (): { ok: boolean; source: 'booster' | 'coins' | 'none' } => {
    if (state.boosters.revealLetter > 0) {
      consumeBooster('revealLetter');
      setUsedHint(true);
      setStatusMessage('Used Reveal Letter booster!');
      return { ok: true, source: 'booster' };
    }
    if (spendCoins(10)) {
      setUsedHint(true);
      setStatusMessage('Letter revealed (-10 coins)');
      return { ok: true, source: 'coins' };
    }
    setStatusMessage('Need 10 coins for a hint!');
    return { ok: false, source: 'none' };
  };

  const handleUseAutoSolve = (): boolean => {
    if (consumeBooster('autoSolvePiece')) {
      setStatusMessage('Auto-placed 2 puzzle pieces!');
      return true;
    }
    return false;
  };

  const startTrophyCelebration = (newlyEarned: AchievementItem[]) => {
    const screenRect = screenRef.current?.getBoundingClientRect();
    const originRect = boardOriginRef.current?.getBoundingClientRect();
    const targetRect = trophyTargetRef.current?.getBoundingClientRect();

    let startX = 180;
    let startY = 220;
    let flyX = 100;
    let flyY = -180;

    if (screenRect && originRect && targetRect) {
      startX = originRect.left + originRect.width / 2 - screenRect.left;
      startY = originRect.top + originRect.height / 2 - screenRect.top;
      const targetX = targetRect.left + targetRect.width / 2 - screenRect.left;
      const targetY = targetRect.top + targetRect.height / 2 - screenRect.top;
      flyX = targetX - startX;
      flyY = targetY - startY;
    }

    setTrophyCelebration({
      trophies: newlyEarned,
      startX,
      startY,
      flyX,
      flyY,
    });
    setStatusMessage(`Trophy Unlocked: ${newlyEarned[0].title}!`);

    const impactTimer = window.setTimeout(() => {
      setTrophyImpact(true);
      soundEngine.playCoin(state.settings.sound);
    }, 980);

    const navTimer = window.setTimeout(() => {
      navigate({ name: 'great-job' });
    }, 1780);

    timersRef.current = [impactTimer, navTimer];
  };

  const handleSubmit = (guess: string) => {
    if (trophyCelebration) return;

    if (!puzzleSolved) {
      soundEngine.playError(state.settings.sound);
      setPuzzleShake((n) => n + 1);
      setStatusMessage(t.assembleFirst);
      return;
    }

    if (guess.length < level.word.length) {
      soundEngine.playError(state.settings.sound);
      setStatusMessage(`Fill all ${level.word.length} letters!`);
      return;
    }

    if (guess === level.word) {
      playSuccess();
      const starsEarned = usedHint || lives < 3 ? (lives === 1 ? 1 : 2) : 3;
      const newlyEarned = completeLevel(
        level.id,
        level.word,
        starsEarned,
        level.rewardCoins,
        usedHint,
        resolvedDailyDay
      );

      if (newlyEarned.length > 0) {
        startTrophyCelebration(newlyEarned);
      } else {
        navigate({ name: 'great-job' });
      }
      return;
    }

    const remaining = lives - 1;
    if (remaining <= 0) {
      recordGameOver(level.id, level.word, resolvedDailyDay);
      navigate({ name: 'game-over' });
    } else {
      soundEngine.playError(state.settings.sound);
      setLives(remaining);
      setStatusMessage(`Oops! ${remaining} ${remaining === 1 ? 'try' : 'tries'} left.`);
    }
  };

  const collectedTrophiesCount = achievements.filter((a) => a.collected).length;

  return (
    <div ref={screenRef} className="flex flex-col justify-between flex-1 gap-2 relative">
      {/* Top HUD Bar */}
      <header className="flex items-center justify-between gap-1.5 z-10">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap(state.settings.sound);
            navigate({ name: 'home' });
          }}
          aria-label="Home"
          className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100 shrink-0"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            home
          </span>
        </button>

        <div className="bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-4 py-1 gloss-btn">
          <h1 className="font-title text-[18px] text-white whitespace-nowrap">{level.title}</h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Trophy Collection Target UI */}
          <button
            ref={trophyTargetRef}
            type="button"
            disabled={Boolean(trophyCelebration)}
            onClick={() => {
              soundEngine.playTap(state.settings.sound);
              navigate({ name: 'achievements' });
            }}
            aria-label={`Trophies: ${collectedTrophiesCount} collected, ${readyTrophyCount} ready`}
            className={`relative w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border-2 ${
              trophyImpact
                ? 'border-gold-bright animate-trophy-receive'
                : readyTrophyCount > 0
                  ? 'border-gold-deep shadow-md'
                  : 'border-pink-border shadow-sm'
            } active:scale-95 transition-transform`}
          >
            <span
              className="material-symbols-outlined text-gold-deep"
              style={{ fontSize: '21px', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>

            {(readyTrophyCount > 0 || collectedTrophiesCount > 0) && (
              <span
                className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full border border-white text-[10px] font-label font-bold flex items-center justify-center tabular-nums shadow ${
                  readyTrophyCount > 0
                    ? 'bg-gold-bright text-light-on-surface animate-pop-in'
                    : 'bg-pink-gloss-top text-white'
                }`}
              >
                {readyTrophyCount > 0 ? `+${readyTrophyCount}` : collectedTrophiesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap(state.settings.sound);
              navigate({ name: 'shop', returnTo: { name: 'gameplay', levelId } });
            }}
            aria-label="Open Coin Shop"
            className="flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-2.5 py-1 shadow-md active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined text-gold-bright"
              style={{ fontSize: '19px', fontVariationSettings: "'FILL' 1" }}
            >
              monetization_on
            </span>
            <span className="font-label text-[15px] text-white tabular-nums">{state.coins}</span>
          </button>
        </div>
      </header>

      {/* Jigsaw Puzzle Card */}
      <section aria-label="Picture puzzle" className="flex flex-col items-center z-10">
        <div ref={boardOriginRef} className="relative">
          <JigsawBoard
            levelKey={level.id === 'daily' ? `daily-${resolvedDailyDay}` : level.id}
            image={level.image}
            imageAlt={level.imageAlt}
            fallbackEmoji={level.fallbackEmoji}
            fallbackBg={level.fallbackBg}
            sceneTheme={level.sceneTheme}
            gridCols={level.gridCols}
            gridRows={level.gridRows}
            isSolved={puzzleSolved}
            onSolved={handlePuzzleSolved}
            soundEnabled={state.settings.sound}
            shakeTrigger={puzzleShake}
            autoSolveCount={state.boosters.autoSolvePiece}
            onUseAutoSolve={handleUseAutoSolve}
          />
        </div>

        <div
          className={`border-2 border-white rounded-full px-4 py-1 shadow-md -mt-3 z-20 transition-colors ${
            trophyCelebration
              ? 'bg-gradient-to-b from-gold-bright to-gold-deep'
              : puzzleSolved
                ? 'bg-gradient-to-b from-meadow-light to-meadow-dark'
                : 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom'
          }`}
        >
          <p
            className={`font-label text-[13px] whitespace-nowrap ${
              trophyCelebration ? 'text-light-on-surface font-bold' : 'text-white'
            }`}
          >
            {statusMessage}
          </p>
        </div>
      </section>

      {/* Word Answer Slots & Letter Wheel */}
      <WordWheel
        levelKey={level.id === 'daily' ? `daily-${resolvedDailyDay}` : level.id}
        targetWord={level.word}
        wheelLetters={level.letters}
        soundEnabled={state.settings.sound}
        hintBoosters={state.boosters.revealLetter}
        coins={state.coins}
        puzzleSolved={puzzleSolved}
        lives={lives}
        onHint={handleHint}
        onSubmit={handleSubmit}
        shuffleLabel={t.shuffle}
        hintLabel={t.hint}
        submitLabel={t.submit}
        promptLabel={t.findCorrectWord}
      />

      {/* Celebratory Trophy Unlock & Flying Gold Medal Overlay */}
      {trophyCelebration && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-40 overflow-visible"
        >
          {/* Floating Trophy Banner */}
          <div
            style={{
              left: `${trophyCelebration.startX}px`,
              top: `${Math.max(76, trophyCelebration.startY - 78)}px`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-gold-bright to-gold-deep border-2 border-white rounded-full px-4 py-1.5 shadow-xl flex items-center gap-1.5 animate-pop-in"
          >
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
            <span className="font-title text-[14px] text-light-on-surface whitespace-nowrap">
              {trophyCelebration.trophies[0].title}
              {trophyCelebration.trophies.length > 1
                ? ` +${trophyCelebration.trophies.length - 1}`
                : ''}
            </span>
          </div>

          {/* Burst Sparkles Around Launch Origin */}
          <span
            aria-hidden="true"
            style={{
              left: `${trophyCelebration.startX - 42}px`,
              top: `${trophyCelebration.startY - 26}px`,
            }}
            className="material-symbols-outlined text-gold-bright absolute animate-star-pop drop-shadow"
          >
            auto_awesome
          </span>
          <span
            aria-hidden="true"
            style={{
              left: `${trophyCelebration.startX + 34}px`,
              top: `${trophyCelebration.startY - 32}px`,
              animationDelay: '100ms',
            }}
            className="material-symbols-outlined text-gold-bright absolute animate-star-pop drop-shadow"
          >
            star
          </span>
          <span
            aria-hidden="true"
            style={{
              left: `${trophyCelebration.startX + 26}px`,
              top: `${trophyCelebration.startY + 24}px`,
              animationDelay: '180ms',
            }}
            className="material-symbols-outlined text-white absolute animate-star-pop drop-shadow"
          >
            auto_awesome
          </span>

          {/* Flying Gold Medal Icon Arcing into the Trophy Collection UI */}
          <div
            style={
              {
                left: `${trophyCelebration.startX}px`,
                top: `${trophyCelebration.startY}px`,
                '--fly-x': `${trophyCelebration.flyX}px`,
                '--fly-y': `${trophyCelebration.flyY}px`,
              } as React.CSSProperties
            }
            className="absolute w-16 h-16 rounded-full bg-gradient-to-b from-gold-bright via-gold-bright to-gold-deep border-4 border-white shadow-[0_0_26px_rgba(255,224,66,0.95)] flex items-center justify-center animate-medal-fly"
          >
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: '36px', fontVariationSettings: "'FILL' 1" }}
            >
              military_tech
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

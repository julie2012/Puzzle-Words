import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { useWebAudio } from '../hooks/useWebAudio';
import {
  AchievementItem,
  TROPHY_MILESTONES,
  TrophyTier,
  useGame,
} from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { ScreenRoute } from './HomeScreen';

interface AchievementsScreenProps {
  navigate: (route: ScreenRoute) => void;
}

type TrophyFilter = 'all' | 'progress' | 'earned';

const TIER_STYLES: Record<
  TrophyTier,
  { badge: string; ring: string; label: string }
> = {
  bronze: {
    badge: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
    ring: 'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 border-amber-600',
    label: 'Bronze',
  },
  silver: {
    badge: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800/70 dark:text-slate-100 dark:border-slate-500',
    ring: 'bg-gradient-to-b from-slate-100 to-slate-300 text-slate-900 border-slate-400',
    label: 'Silver',
  },
  gold: {
    badge: 'bg-yellow-100 text-amber-900 border-gold-deep dark:bg-yellow-950/60 dark:text-gold-bright dark:border-gold-deep',
    ring: 'bg-gradient-to-b from-gold-bright to-gold-deep text-light-on-surface border-gold-deep',
    label: 'Gold',
  },
  royal: {
    badge: 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-500',
    ring: 'bg-gradient-to-b from-[#C084FC] via-[#8A4CFC] to-[#5B21B6] text-white border-gold-bright',
    label: 'Royal',
  },
};

function getTrophyRank(collected: number): { title: string; nextAt: number | null } {
  if (collected >= 12) return { title: 'Castle Legend', nextAt: null };
  if (collected >= 8) return { title: 'Royal Collector', nextAt: 12 };
  if (collected >= 4) return { title: 'Puzzle Knight', nextAt: 8 };
  if (collected >= 1) return { title: 'Word Explorer', nextAt: 4 };
  return { title: 'Novice Seeker', nextAt: 1 };
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ navigate }) => {
  const {
    state,
    achievements,
    readyTrophyCount,
    collectTrophy,
    collectAllTrophies,
    setFeaturedTrophy,
    claimTrophyMilestone,
  } = useGame();
  const t = TRANSLATIONS[state.settings.language];
  const { playSuccess } = useWebAudio(state.settings.sound);

  const [filter, setFilter] = useState<TrophyFilter>('all');
  const [toast, setToast] = useState<string | null>(null);

  const collectedCount = achievements.filter((a) => a.collected).length;
  const inProgressCount = achievements.filter((a) => !a.collected && !a.eligible).length;
  const rank = getTrophyRank(collectedCount);

  const featuredTrophy: AchievementItem | undefined =
    achievements.find((a) => a.collected && a.id === state.featuredTrophyId) ??
    achievements.find((a) => a.collected);

  const go = (route: ScreenRoute) => {
    soundEngine.playTap(state.settings.sound);
    navigate(route);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleCollect = (id: string, title: string) => {
    const coins = collectTrophy(id);
    if (coins > 0) {
      playSuccess();
      showToast(`Collected ${title}! +${coins} coins`);
    }
  };

  const handleCollectAll = () => {
    const total = collectAllTrophies();
    if (total > 0) {
      playSuccess();
      showToast(`Collected all unlocked trophies! +${total} coins`);
    }
  };

  const handleClaimMilestone = (threshold: number) => {
    const reward = claimTrophyMilestone(threshold);
    if (reward) {
      playSuccess();
      const extras = [
        reward.hints > 0 ? `+${reward.hints} Hint` : '',
        reward.autos > 0 ? `+${reward.autos} Auto` : '',
      ]
        .filter(Boolean)
        .join(' & ');
      showToast(`${reward.label}: +${reward.coins} coins${extras ? ` (${extras})` : ''}!`);
    }
  };

  const filteredAchievements = achievements.filter((item) => {
    if (filter === 'earned') return item.collected;
    if (filter === 'progress') return !item.collected && !item.eligible;
    return true;
  });

  const overallPercent = Math.round((collectedCount / achievements.length) * 100);

  return (
    <div className="flex flex-col justify-between flex-1 min-h-0 gap-2 py-1 relative">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-2 z-10 shrink-0">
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
            {t.trophies}
          </h1>
        </div>

        <div className="flex items-center gap-1 bg-white border-2 border-pink-border rounded-full px-3 py-1 shadow-sm">
          <span
            className="material-symbols-outlined text-gold-deep"
            style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
          >
            emoji_events
          </span>
          <span className="font-label text-[13px] text-light-on-surface tabular-nums">
            {collectedCount}/{achievements.length}
          </span>
        </div>
      </header>

      {/* Trophy Rank Showcase & Milestone Chests */}
      <section
        aria-label="Trophy rank and milestone chests"
        className="bg-white/95 border-2 border-pink-border rounded-[22px] p-2.5 shadow-md z-10 shrink-0 flex flex-col gap-2"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-10 h-10 rounded-full border-2 inline-flex items-center justify-center shrink-0 shadow-sm ${
                featuredTrophy
                  ? TIER_STYLES[featuredTrophy.tier].ring
                  : 'bg-light-surface-container text-light-outline border-pink-border'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '21px', fontVariationSettings: "'FILL' 1" }}
              >
                {featuredTrophy ? featuredTrophy.icon : 'emoji_events'}
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-[14px] text-light-on-surface leading-tight truncate">
                {rank.title}
              </span>
              <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                {featuredTrophy
                  ? `Spotlight: ${featuredTrophy.title}`
                  : 'Earn a trophy to spotlight it'}
              </span>
            </div>
          </div>

          <span className="font-label text-[12px] text-light-primary bg-light-surface-container-low border border-pink-border rounded-full px-2.5 py-0.5 tabular-nums shrink-0">
            {overallPercent}%
          </span>
        </div>

        {/* Overall Trophy Case Progress Bar */}
        <div
          aria-label={`Collected ${collectedCount} of ${achievements.length} trophies`}
          className="w-full h-2.5 rounded-full bg-light-surface-container border border-pink-border/70 overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-bright via-gold-deep to-pink-gloss-top transition-all duration-300"
            style={{ width: `${Math.max(4, overallPercent)}%` }}
          />
        </div>

        {/* Bonus Milestone Chests (4, 8, 12 Trophies) */}
        <div className="grid grid-cols-3 gap-1.5">
          {TROPHY_MILESTONES.map((m) => {
            const unlocked = collectedCount >= m.threshold;
            const claimed = state.claimedTrophyMilestones.includes(m.threshold);
            const ready = unlocked && !claimed;

            return (
              <button
                key={m.threshold}
                type="button"
                disabled={!ready}
                onClick={() => handleClaimMilestone(m.threshold)}
                aria-label={`${m.label}: ${m.threshold} trophies for +${m.coins} coins`}
                className={`rounded-xl px-2 py-1 border text-center flex items-center justify-center gap-1 transition-transform ${
                  claimed
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-meadow-dark/50 text-meadow-dark cursor-default'
                    : ready
                      ? 'bg-gradient-to-b from-gold-bright to-gold-deep border-white text-light-on-surface shadow animate-pulse-glow active:scale-95 cursor-pointer'
                      : 'bg-light-surface-container-low border-pink-border/70 text-light-on-surface-variant cursor-default opacity-80'
                }`}
              >
                <span
                  className="material-symbols-outlined shrink-0"
                  style={{ fontSize: '15px', fontVariationSettings: "'FILL' 1" }}
                >
                  {claimed ? 'check_circle' : ready ? 'redeem' : 'inventory_2'}
                </span>
                <span className="font-label text-[11px] font-bold tabular-nums whitespace-nowrap">
                  {claimed ? `${m.threshold} Done` : ready ? `Open +${m.coins}` : `${m.threshold} ★`}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Collect All or Toast Banner */}
      {toast ? (
        <div
          role="status"
          className="self-center bg-gold-bright text-light-on-surface border-2 border-white rounded-full px-4 py-1 text-[12px] font-label font-bold shadow-md animate-pop-in z-20 shrink-0 text-center"
        >
          {toast}
        </div>
      ) : (
        readyTrophyCount > 0 && (
          <div className="flex items-center justify-between gap-2 bg-white/95 border-2 border-gold-deep rounded-full px-3.5 py-1 shadow-md z-10 shrink-0">
            <span className="font-label text-[12px] text-light-on-surface">
              {readyTrophyCount} {readyTrophyCount === 1 ? 'trophy' : 'trophies'} unlocked!
            </span>
            <button
              type="button"
              onClick={handleCollectAll}
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-gold-bright to-gold-deep text-light-on-surface border border-white px-3 py-0.5 font-label text-[12px] font-bold shadow animate-pulse-glow active:scale-95 transition-transform whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}
              >
                redeem
              </span>
              <span>Collect All</span>
            </button>
          </div>
        )
      )}

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter trophies"
        className="grid grid-cols-3 gap-1.5 z-10 shrink-0"
      >
        {(
          [
            { id: 'all', label: `All (${achievements.length})` },
            { id: 'progress', label: `Next (${inProgressCount})` },
            { id: 'earned', label: `Won (${collectedCount})` },
          ] as { id: TrophyFilter; label: string }[]
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.playTap(state.settings.sound);
                setFilter(tab.id);
              }}
              className={`rounded-full py-1 px-1.5 font-label text-[11px] tabular-nums border transition-colors whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-white shadow-sm'
                  : 'bg-white text-light-on-surface-variant border-pink-border'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Trophy List */}
      <section
        aria-label="Achievement trophies"
        className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-2.5 shadow-xl flex flex-col gap-2 z-10 flex-1 min-h-0 overflow-y-auto"
      >
        {filteredAchievements.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 px-4 gap-1.5">
            <span
              className="material-symbols-outlined text-light-outline"
              style={{ fontSize: '36px', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
            <p className="font-title text-[15px] text-light-on-surface">
              No trophies in this tab yet
            </p>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              Play puzzle levels and daily challenges to unlock more!
            </p>
          </div>
        ) : (
          filteredAchievements.map((item) => {
            const isReady = item.eligible && !item.collected;
            const isPinned = featuredTrophy?.id === item.id && item.collected;
            const tierStyle = TIER_STYLES[item.tier];
            const pct = Math.min(
              100,
              Math.round((item.progressCurrent / Math.max(1, item.progressTarget)) * 100)
            );

            return (
              <article
                key={item.id}
                className={`flex items-center justify-between gap-2 rounded-[18px] p-2.5 transition-colors ${
                  item.collected
                    ? 'bg-white border border-pink-border shadow-sm'
                    : isReady
                      ? 'bg-amber-50 dark:bg-[#3A2230] border-2 border-gold-deep shadow-md'
                      : 'bg-light-surface-container border border-pink-border opacity-90'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`w-10 h-10 rounded-full border-2 inline-flex items-center justify-center shrink-0 ${
                      item.collected || isReady
                        ? tierStyle.ring
                        : 'bg-locked-stone text-white border-white/60'
                    } ${isReady ? 'animate-twinkle' : ''}`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {item.icon}
                    </span>
                  </span>

                  <div className="flex flex-col min-w-0 flex-1 gap-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-title text-[14px] text-light-on-surface truncate">
                        {item.title}
                      </span>
                      <span
                        className={`text-[10px] font-label px-1.5 py-0.5 rounded-full border shrink-0 ${tierStyle.badge}`}
                      >
                        {tierStyle.label}
                      </span>
                    </div>

                    <span className="font-body text-[11px] text-light-on-surface-variant leading-snug">
                      {item.description}
                    </span>

                    {/* Per-Trophy Progress Bar */}
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-1.5 rounded-full bg-light-surface-container overflow-hidden border border-pink-border/50">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            item.collected
                              ? 'bg-meadow-dark'
                              : isReady
                                ? 'bg-gold-deep'
                                : 'bg-pink-gloss-top/80'
                          }`}
                          style={{ width: `${Math.max(item.progressCurrent > 0 ? 6 : 0, pct)}%` }}
                        />
                      </div>
                      <span className="font-label text-[10px] text-light-on-surface-variant tabular-nums shrink-0">
                        {item.progressCurrent}/{item.progressTarget}
                      </span>
                    </div>
                  </div>
                </div>

                {item.collected ? (
                  <button
                    type="button"
                    onClick={() => setFeaturedTrophy(item.id)}
                    aria-label={isPinned ? `${item.title} spotlighted` : `Spotlight ${item.title}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 border text-[11px] font-label shrink-0 transition-transform active:scale-95 ${
                      isPinned
                        ? 'bg-gold-bright border-gold-deep text-light-on-surface font-bold shadow-sm'
                        : 'bg-light-surface-container-low border-pink-border text-light-primary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{
                        fontSize: '15px',
                        fontVariationSettings: isPinned ? "'FILL' 1" : "'FILL' 0",
                      }}
                    >
                      push_pin
                    </span>
                    <span>{isPinned ? 'Pinned' : 'Pin'}</span>
                  </button>
                ) : isReady ? (
                  <button
                    type="button"
                    onClick={() => handleCollect(item.id, item.title)}
                    aria-label={`Collect ${item.title} for ${item.rewardCoins} coins`}
                    className="inline-flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white rounded-full px-3 py-1.5 shadow-md animate-pulse-glow active:scale-95 transition-transform shrink-0"
                  >
                    <span className="font-label text-[12px] whitespace-nowrap">Collect</span>
                    <span className="font-label text-[12px] text-gold-bright tabular-nums">
                      +{item.rewardCoins}
                    </span>
                  </button>
                ) : (
                  <div className="flex flex-col items-center shrink-0 text-light-outline">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '18px' }}
                    >
                      lock
                    </span>
                    <span className="font-label text-[10px] text-gold-deep tabular-nums">
                      +{item.rewardCoins}
                    </span>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      {/* Bottom Back CTA */}
      <footer className="w-full max-w-xs mx-auto pb-1 z-10 shrink-0">
        <button
          type="button"
          onClick={() => go({ name: 'select-level' })}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_arrow
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.playLevels}</span>
        </button>
      </footer>
    </div>
  );
};

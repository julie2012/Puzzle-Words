import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { ScreenRoute } from './HomeScreen';

interface CoinShopScreenProps {
  navigate: (route: ScreenRoute) => void;
  returnTo?: ScreenRoute;
}

export const CoinShopScreen: React.FC<CoinShopScreenProps> = ({ navigate, returnTo }) => {
  const { state, buyBooster, addCoins } = useGame();
  const t = TRANSLATIONS[state.settings.language];
  const [feedback, setFeedback] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === msg ? null : curr));
    }, 2000);
  };

  const handleBuyBooster = (type: 'revealLetter' | 'autoSolvePiece', cost: number, label: string) => {
    if (buyBooster(type, cost)) {
      showToast(`Purchased ${label}!`);
    } else {
      showToast('Not enough coins!');
    }
  };

  const handleAddPack = (amount: number) => {
    addCoins(amount);
    showToast(`Added +${amount} coins!`);
  };

  return (
    <div className="flex flex-col justify-between flex-1 gap-3 py-1 relative">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap(state.settings.sound);
            navigate(returnTo || { name: 'select-level' });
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
            {t.coinShop}
          </h1>
        </div>

        <div className="flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white rounded-full px-3 py-1 shadow-md">
          <span
            className="material-symbols-outlined text-gold-bright"
            style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
          >
            monetization_on
          </span>
          <span className="font-label text-[16px] text-white tabular-nums">{state.coins}</span>
        </div>
      </header>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className="self-center bg-gold-bright text-light-on-surface border-2 border-white rounded-full px-4 py-1 text-[13px] font-label shadow-md animate-pop-in z-20"
        >
          {feedback}
        </div>
      )}

      {/* Boosters Section */}
      <section
        aria-label="Power-up boosters"
        className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-4 shadow-lg flex flex-col gap-3 z-10"
      >
        <h2 className="font-title text-[20px] text-light-on-surface">{t.boosters}</h2>

        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-light-surface-container text-gold-deep inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                lightbulb
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-title text-[16px] text-light-on-surface">
                Reveal Letter{' '}
                {state.boosters.revealLetter > 0 && (
                  <span className="text-[12px] text-light-primary tabular-nums">
                    (Owned: {state.boosters.revealLetter})
                  </span>
                )}
              </span>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                Fills 1 letter slot
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleBuyBooster('revealLetter', 10, 'Reveal Letter')}
            className="inline-flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white rounded-full px-3 py-1 shadow active:scale-95 transition-transform shrink-0"
          >
            <span
              className="material-symbols-outlined text-gold-bright"
              style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}
            >
              monetization_on
            </span>
            <span className="font-label text-[13px] tabular-nums">10</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 bg-white border border-pink-border rounded-[20px] p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-light-surface-container text-light-secondary inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                extension
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-title text-[16px] text-light-on-surface">
                Auto-Solve Piece{' '}
                {state.boosters.autoSolvePiece > 0 && (
                  <span className="text-[12px] text-light-primary tabular-nums">
                    (Owned: {state.boosters.autoSolvePiece})
                  </span>
                )}
              </span>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                Places 2 puzzle pieces
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleBuyBooster('autoSolvePiece', 20, 'Auto-Solve Piece')}
            className="inline-flex items-center gap-1 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white rounded-full px-3 py-1 shadow active:scale-95 transition-transform shrink-0"
          >
            <span
              className="material-symbols-outlined text-gold-bright"
              style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}
            >
              monetization_on
            </span>
            <span className="font-label text-[13px] tabular-nums">20</span>
          </button>
        </div>
      </section>

      {/* Coin Packs Section */}
      <section
        aria-label="Coin packs"
        className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-4 shadow-lg flex flex-col gap-3 z-10"
      >
        <h2 className="font-title text-[20px] text-light-on-surface">{t.coinPacks}</h2>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleAddPack(100)}
            className="flex flex-col items-center gap-1 bg-white border-2 border-pink-border rounded-[20px] p-2.5 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined text-gold-deep animate-float"
              style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}
            >
              monetization_on
            </span>
            <span className="font-title text-[16px] text-light-on-surface tabular-nums">100</span>
            <span className="font-label text-[13px] bg-light-primary text-white rounded-full px-2.5 py-0.5">
              $0.99
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleAddPack(500)}
            className="relative flex flex-col items-center gap-1 bg-white border-2 border-gold-deep rounded-[20px] p-2.5 shadow-md animate-pulse-glow hover:-translate-y-0.5 active:scale-95 transition-transform"
          >
            <span className="absolute -top-2.5 bg-gold-bright text-light-on-surface border border-white rounded-full px-2 py-0.5 text-[10px] font-label font-bold shadow whitespace-nowrap">
              Best Value
            </span>
            <span
              className="material-symbols-outlined text-gold-deep animate-float"
              style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1", animationDelay: '0.3s' }}
            >
              savings
            </span>
            <span className="font-title text-[16px] text-light-on-surface tabular-nums">500</span>
            <span className="font-label text-[13px] bg-light-primary text-white rounded-full px-2.5 py-0.5">
              $3.99
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleAddPack(1200)}
            className="flex flex-col items-center gap-1 bg-white border-2 border-pink-border rounded-[20px] p-2.5 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined text-gold-deep animate-float"
              style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1", animationDelay: '0.6s' }}
            >
              diamond
            </span>
            <span className="font-title text-[16px] text-light-on-surface tabular-nums">1,200</span>
            <span className="font-label text-[13px] bg-light-primary text-white rounded-full px-2.5 py-0.5">
              $7.99
            </span>
          </button>
        </div>
      </section>

      {/* Bottom Home CTA */}
      <footer className="w-full max-w-xs mx-auto pb-1 z-10">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap(state.settings.sound);
            navigate({ name: 'home' });
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white gloss-btn active:translate-y-0.5 transition-transform duration-100"
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            home
          </span>
          <span className="font-label text-[16px] whitespace-nowrap">{t.backToHome}</span>
        </button>
      </footer>
    </div>
  );
};

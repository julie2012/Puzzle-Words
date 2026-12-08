import React from 'react';
import { DESIGN_IMAGES } from '../data/levels';
import { TRANSLATIONS } from '../data/translations';
import { useGame } from '../state/GameContext';
import { soundEngine } from '../utils/sound';
import { StoryImage } from '../components/StoryImage';
import { ScreenRoute } from './HomeScreen';

interface InstructionsScreenProps {
  navigate: (route: ScreenRoute) => void;
}

export const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ navigate }) => {
  const { state } = useGame();
  const t = TRANSLATIONS[state.settings.language];

  return (
    <div className="flex flex-col justify-between flex-1 gap-4 py-1">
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
            {t.instructions}
          </h1>
        </div>

        <div className="w-11" aria-hidden="true" />
      </header>

      {/* Main Instructions Card */}
      <article className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] p-4 shadow-xl flex flex-col gap-4 z-10">
        <div className="w-52 h-52 mx-auto bg-white border-2 border-pink-border rounded-[20px] overflow-hidden">
          <StoryImage
            src={DESIGN_IMAGES.appleJigsaw}
            alt="Example red apple storybook puzzle"
            className="w-full h-full object-cover"
            fallbackEmoji="🍎"
          />
        </div>

        <ol className="flex flex-col gap-3">
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white font-headline text-[18px] inline-flex items-center justify-center shrink-0 shadow">
              1
            </span>
            <p className="font-body text-[14px] text-light-on-surface pt-1">{t.step1}</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white font-headline text-[18px] inline-flex items-center justify-center shrink-0 shadow">
              2
            </span>
            <p className="font-body text-[14px] text-light-on-surface pt-1">{t.step2}</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white font-headline text-[18px] inline-flex items-center justify-center shrink-0 shadow">
              3
            </span>
            <p className="font-body text-[14px] text-light-on-surface pt-1">{t.step3}</p>
          </li>
        </ol>
      </article>

      {/* Bottom Hint Tip Banner */}
      <footer className="bg-light-surface-container-low border-2 border-pink-border rounded-full px-4 py-3 shadow-lg flex items-center justify-center gap-3 z-10 mb-1">
        <span
          className="material-symbols-outlined text-gold-deep shrink-0"
          style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}
        >
          lightbulb
        </span>
        <p className="font-body text-[14px] text-light-on-surface font-bold">{t.hintTip}</p>
      </footer>
    </div>
  );
};

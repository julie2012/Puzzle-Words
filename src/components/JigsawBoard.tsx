import React, { useEffect, useState } from 'react';
import { SceneTheme } from '../data/words200';
import { useWebAudio } from '../hooks/useWebAudio';
import { soundEngine } from '../utils/sound';

interface JigsawBoardProps {
  image?: string;
  imageAlt: string;
  fallbackEmoji: string;
  fallbackBg: string;
  sceneTheme?: SceneTheme;
  gridCols?: number;
  gridRows?: number;
  isSolved: boolean;
  onSolved: () => void;
  soundEnabled: boolean;
  shakeTrigger: number;
  autoSolveCount: number;
  onUseAutoSolve: () => boolean;
  levelKey: string | number;
}

const THEME_PALETTES: Record<
  SceneTheme,
  {
    skyTop: string;
    skyBottom: string;
    hillBack: string;
    hillFront: string;
    accent: string;
    halo: string;
    detail: string;
  }
> = {
  meadow: {
    skyTop: '#67C9F8',
    skyBottom: '#E0F2FE',
    hillBack: '#97DF43',
    hillFront: '#3CCB65',
    accent: '#FACC15',
    halo: '#FEF9C3',
    detail: '#FB7185',
  },
  sky: {
    skyTop: '#4E98F5',
    skyBottom: '#E0F2FE',
    hillBack: '#BAE6FD',
    hillFront: '#60A5FA',
    accent: '#FDE047',
    halo: '#FFFFFF',
    detail: '#38BDF8',
  },
  sunset: {
    skyTop: '#F45C78',
    skyBottom: '#FDE68A',
    hillBack: '#F59E0B',
    hillFront: '#D97706',
    accent: '#FEF08A',
    halo: '#FFFBEB',
    detail: '#FB7185',
  },
  ocean: {
    skyTop: '#2FB4F0',
    skyBottom: '#BAE6FD',
    hillBack: '#0EA5E9',
    hillFront: '#0369A1',
    accent: '#67E8F9',
    halo: '#ECFEFF',
    detail: '#F472B6',
  },
  night: {
    skyTop: '#262272',
    skyBottom: '#6D28D9',
    hillBack: '#4338CA',
    hillFront: '#1E1B4B',
    accent: '#FDE047',
    halo: '#DDD6FE',
    detail: '#A78BFA',
  },
  candy: {
    skyTop: '#EC529F',
    skyBottom: '#FCE7F3',
    hillBack: '#F9A8D4',
    hillFront: '#DB2777',
    accent: '#FDE047',
    halo: '#FFF1F2',
    detail: '#A855F7',
  },
  royal: {
    skyTop: '#6D28D9',
    skyBottom: '#EDE9FE',
    hillBack: '#A78BFA',
    hillFront: '#5B21B6',
    accent: '#FBBF24',
    halo: '#FEF3C7',
    detail: '#EC4899',
  },
  forest: {
    skyTop: '#4FD1A5',
    skyBottom: '#D1FAE5',
    hillBack: '#10B981',
    hillFront: '#047857',
    accent: '#FCD34D',
    halo: '#ECFDF5',
    detail: '#F97316',
  },
};

const GRID_COLS_CLASS: Record<number, string> = {
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
};

const GRID_ROWS_CLASS: Record<number, string> = {
  2: 'grid-rows-2',
  3: 'grid-rows-3',
  4: 'grid-rows-4',
};

function createScrambledOrder(totalPieces: number): number[] {
  const base = Array.from({ length: totalPieces }, (_, i) => i);
  const minMisplaced = Math.max(4, totalPieces - 2);

  for (let tries = 0; tries < 40; tries++) {
    const attempt = [...base];
    for (let i = attempt.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [attempt[i], attempt[j]] = [attempt[j], attempt[i]];
    }
    const misplaced = attempt.filter((val, idx) => val !== idx).length;
    if (misplaced >= minMisplaced) return attempt;
  }

  return base.map((_, idx) => (idx + 1) % totalPieces);
}

export const JigsawBoard: React.FC<JigsawBoardProps> = ({
  image,
  imageAlt,
  fallbackEmoji,
  sceneTheme = 'meadow',
  gridCols = 3,
  gridRows = 2,
  isSolved,
  onSolved,
  soundEnabled,
  shakeTrigger,
  autoSolveCount,
  onUseAutoSolve,
  levelKey,
}) => {
  const totalPieces = gridCols * gridRows;
  const { playPop } = useWebAudio(soundEnabled);

  const [pieces, setPieces] = useState<number[]>(() => createScrambledOrder(totalPieces));
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [draggedSlot, setDraggedSlot] = useState<number | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [justSnappedSlot, setJustSnappedSlot] = useState<number | null>(null);

  useEffect(() => {
    setPieces(createScrambledOrder(totalPieces));
    setSelectedSlot(null);
    setDraggedSlot(null);
    setImageFailed(false);
    setJustSnappedSlot(null);
  }, [levelKey, totalPieces]);

  const swapSlots = (slotA: number, slotB: number) => {
    if (isSolved || slotA === slotB) return;
    if (pieces[slotA] === slotA || pieces[slotB] === slotB) return;

    const next = [...pieces];
    [next[slotA], next[slotB]] = [next[slotB], next[slotA]];
    setPieces(next);
    setSelectedSlot(null);

    const aCorrect = next[slotA] === slotA;
    const bCorrect = next[slotB] === slotB;
    const allCorrect = next.every((val, idx) => val === idx);

    if (allCorrect) {
      soundEngine.playPuzzleComplete(soundEnabled);
      onSolved();
    } else if (aCorrect || bCorrect) {
      soundEngine.playSnap(soundEnabled);
      setJustSnappedSlot(aCorrect ? slotA : slotB);
      window.setTimeout(() => setJustSnappedSlot(null), 400);
    } else {
      playPop();
    }
  };

  const handleSlotClick = (slotIdx: number) => {
    if (isSolved) return;
    if (pieces[slotIdx] === slotIdx) return;

    if (selectedSlot === null) {
      playPop();
      setSelectedSlot(slotIdx);
    } else if (selectedSlot === slotIdx) {
      playPop();
      setSelectedSlot(null);
    } else {
      swapSlots(selectedSlot, slotIdx);
    }
  };

  const handleAutoSolvePieces = () => {
    if (isSolved) return;
    if (!onUseAutoSolve()) return;

    const next = [...pieces];
    const targetFixes = totalPieces >= 12 ? 3 : 2;
    let fixed = 0;
    for (let slot = 0; slot < totalPieces && fixed < targetFixes; slot++) {
      if (next[slot] !== slot) {
        const targetIdx = next.indexOf(slot);
        if (targetIdx !== -1) {
          [next[slot], next[targetIdx]] = [next[targetIdx], next[slot]];
          fixed += 1;
        }
      }
    }
    setPieces(next);
    setSelectedSlot(null);

    if (next.every((val, idx) => val === idx)) {
      soundEngine.playPuzzleComplete(soundEnabled);
      onSolved();
    } else {
      soundEngine.playSnap(soundEnabled);
    }
  };

  const correctCount = pieces.filter((val, idx) => val === idx).length;
  const useVectorScene = !image || imageFailed;
  const palette = THEME_PALETTES[sceneTheme];
  const colsClass = GRID_COLS_CLASS[gridCols] ?? 'grid-cols-3';
  const rowsClass = GRID_ROWS_CLASS[gridRows] ?? 'grid-rows-2';
  const tileW = 300 / gridCols;
  const tileH = 300 / gridRows;
  const compactTiles = gridCols >= 4;

  return (
    <div className="flex flex-col items-center gap-2 relative">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="hidden"
        />
      )}

      <div
        key={shakeTrigger}
        aria-label={imageAlt}
        className={`w-60 h-60 bg-white border-4 border-pink-border rounded-[24px] overflow-hidden shadow-lg relative ${
          isSolved
            ? 'animate-pop-in ring-4 ring-gold-bright'
            : shakeTrigger > 0
              ? 'animate-shake ring-4 ring-gold-bright'
              : ''
        }`}
      >
        <div className={`w-full h-full grid ${colsClass} ${rowsClass}`}>
          {pieces.map((pieceId, slotIdx) => {
            const origCol = pieceId % gridCols;
            const origRow = Math.floor(pieceId / gridCols);
            const isCorrect = pieceId === slotIdx;
            const isSelected = selectedSlot === slotIdx;
            const gradId = `sky-${levelKey}-${slotIdx}`;

            return (
              <button
                key={slotIdx}
                type="button"
                disabled={isSolved || isCorrect}
                draggable={!isSolved && !isCorrect}
                onDragStart={() => {
                  playPop();
                  setDraggedSlot(slotIdx);
                }}
                onDragOver={(e) => {
                  if (!isSolved && !isCorrect) e.preventDefault();
                }}
                onDrop={() => {
                  if (draggedSlot !== null) {
                    swapSlots(draggedSlot, slotIdx);
                    setDraggedSlot(null);
                  }
                }}
                onClick={() => handleSlotClick(slotIdx)}
                aria-label={`Puzzle piece ${pieceId + 1}${isCorrect ? ' locked in place' : ''}`}
                className={`relative w-full h-full overflow-hidden border-0 p-0 m-0 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                  isSolved || isCorrect
                    ? 'cursor-default'
                    : 'cursor-pointer hover:brightness-105'
                } ${isSelected ? 'z-20 scale-[1.05] ring-4 ring-gold-bright shadow-xl' : ''} ${
                  justSnappedSlot === slotIdx ? 'animate-pop-in' : ''
                }`}
              >
                {useVectorScene ? (
                  <svg
                    viewBox={`${origCol * tileW} ${origRow * tileH} ${tileW} ${tileH}`}
                    preserveAspectRatio="none"
                    className="w-full h-full block select-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={palette.skyTop} />
                        <stop offset="100%" stopColor={palette.skyBottom} />
                      </linearGradient>
                    </defs>

                    {/* Sky backdrop */}
                    <rect x="0" y="0" width="300" height="300" fill={`url(#${gradId})`} />

                    {/* Asymmetric sky landmarks so every upper corner/edge piece is distinct */}
                    {sceneTheme === 'night' ? (
                      <>
                        <circle cx="44" cy="46" r="18" fill={palette.accent} />
                        <circle cx="52" cy="41" r="15" fill={palette.skyTop} />
                        <circle cx="110" cy="30" r="4" fill="#FFFFFF" opacity="0.9" />
                        <circle cx="192" cy="24" r="5" fill={palette.accent} />
                        <circle cx="256" cy="52" r="6" fill={palette.accent} />
                        <circle cx="232" cy="86" r="3.5" fill="#FFFFFF" opacity="0.85" />
                        <circle cx="32" cy="112" r="4" fill="#FFFFFF" opacity="0.8" />
                        <circle cx="272" cy="128" r="4.5" fill={palette.detail} />
                      </>
                    ) : (
                      <>
                        {/* Sun on top-left */}
                        <circle cx="46" cy="46" r="22" fill={palette.accent} />
                        <circle cx="46" cy="46" r="30" fill={palette.accent} opacity="0.25" />
                        {/* Cloud cluster top-center/right */}
                        <g fill="#FFFFFF" opacity="0.92">
                          <circle cx="210" cy="44" r="16" />
                          <circle cx="230" cy="38" r="21" />
                          <circle cx="252" cy="46" r="15" />
                          <circle cx="96" cy="34" r="12" />
                          <circle cx="112" cy="31" r="15" />
                          <circle cx="126" cy="36" r="11" />
                        </g>
                        {/* Pastel rainbow arch top-right */}
                        <path
                          d="M 165 110 A 80 80 0 0 1 290 95"
                          fill="none"
                          stroke={palette.detail}
                          strokeWidth="7"
                          opacity="0.45"
                        />
                        <path
                          d="M 173 112 A 72 72 0 0 1 286 102"
                          fill="none"
                          stroke={palette.accent}
                          strokeWidth="6"
                          opacity="0.55"
                        />
                      </>
                    )}

                    {/* Left & right side foliage/trees for distinct edge tiles */}
                    <rect x="20" y="160" width="12" height="58" rx="4" fill="#92400E" />
                    <circle cx="26" cy="150" r="24" fill={palette.hillFront} />
                    <circle cx="16" cy="164" r="16" fill={palette.hillBack} />

                    <rect x="266" y="166" width="10" height="52" rx="4" fill="#92400E" />
                    <circle cx="271" cy="156" r="22" fill={palette.hillBack} />
                    <circle cx="282" cy="170" r="14" fill={palette.hillFront} />

                    {/* Layered hills / waves */}
                    <path
                      d="M0 218 Q 70 174 150 210 T 300 200 L 300 300 L 0 300 Z"
                      fill={palette.hillBack}
                    />
                    <path
                      d="M0 242 Q 95 210 185 244 T 300 232 L 300 300 L 0 300 Z"
                      fill={palette.hillFront}
                    />

                    {/* Storybook central medallion with decorative ring */}
                    <circle
                      cx="150"
                      cy="150"
                      r="86"
                      fill={palette.halo}
                      stroke="#FFFFFF"
                      strokeWidth="7"
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="75"
                      fill="#FFFFFF"
                      stroke={palette.detail}
                      strokeWidth="3"
                      strokeDasharray="10 7"
                      opacity="0.85"
                    />

                    {/* Crisp central storybook illustration */}
                    <text
                      x="150"
                      y="174"
                      textAnchor="middle"
                      fontSize="112"
                      style={{ fontFamily: 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif' }}
                    >
                      {fallbackEmoji}
                    </text>

                    {/* Distinct bottom-left / bottom-center / bottom-right flowers & gems */}
                    <circle cx="38" cy="264" r="9" fill={palette.detail} />
                    <circle cx="38" cy="264" r="4" fill={palette.accent} />
                    <circle cx="78" cy="276" r="7" fill="#FFFFFF" />
                    <circle cx="78" cy="276" r="3" fill={palette.accent} />

                    <circle cx="150" cy="270" r="7" fill={palette.accent} />
                    <circle cx="222" cy="274" r="8" fill={palette.detail} />
                    <circle cx="222" cy="274" r="3.5" fill="#FFFFFF" />
                    <circle cx="264" cy="260" r="10" fill={palette.accent} />
                    <circle cx="264" cy="260" r="4.5" fill={palette.detail} />
                  </svg>
                ) : (
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    style={{
                      position: 'absolute',
                      width: `${gridCols * 100}%`,
                      height: `${gridRows * 100}%`,
                      maxWidth: 'none',
                      left: `${-origCol * 100}%`,
                      top: `${-origRow * 100}%`,
                      objectFit: 'cover',
                    }}
                  />
                )}

                {!isSolved && isCorrect && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 right-1 rounded-full bg-meadow-dark/90 text-white flex items-center justify-center shadow-sm pointer-events-none ${
                      compactTiles ? 'w-3.5 h-3.5' : 'w-4 h-4'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: compactTiles ? '10px' : '12px' }}
                    >
                      check
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {!isSolved && autoSolveCount > 0 && (
          <button
            type="button"
            onClick={handleAutoSolvePieces}
            className="absolute top-2 right-2 z-30 inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white border-2 border-white px-2.5 py-1 text-[11px] font-label shadow-md active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}
            >
              extension
            </span>
            <span>Auto ({autoSolveCount})</span>
          </button>
        )}

        {!isSolved && (
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 z-20 rounded-full bg-white/90 border border-pink-border px-2 py-0.5 text-[11px] font-label text-light-primary shadow-sm pointer-events-none tabular-nums"
          >
            {correctCount}/{totalPieces}
          </span>
        )}
      </div>
    </div>
  );
};

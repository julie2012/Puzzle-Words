import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useWebAudio } from '../hooks/useWebAudio';
import { soundEngine } from '../utils/sound';

export interface WheelNode {
  id: number;
  letter: string;
}

export interface SlotEntry {
  letter: string;
  nodeId: number | null;
  lockedByHint?: boolean;
}

interface WordWheelProps {
  targetWord: string;
  wheelLetters: string[];
  levelKey: string | number;
  soundEnabled: boolean;
  hintBoosters: number;
  coins: number;
  puzzleSolved: boolean;
  lives: number;
  onHint: () => { ok: boolean; source: 'booster' | 'coins' | 'none' };
  onSubmit: (guess: string) => void;
  shuffleLabel: string;
  hintLabel: string;
  submitLabel: string;
  promptLabel: string;
}

export const WordWheel: React.FC<WordWheelProps> = ({
  targetWord,
  wheelLetters,
  levelKey,
  soundEnabled,
  hintBoosters,
  coins,
  puzzleSolved,
  lives,
  onHint,
  onSubmit,
  shuffleLabel,
  hintLabel,
  submitLabel,
  promptLabel,
}) => {
  const [nodes, setNodes] = useState<WheelNode[]>(() =>
    wheelLetters.map((letter, idx) => ({ id: idx, letter }))
  );
  const [slots, setSlots] = useState<SlotEntry[]>(() =>
    Array.from({ length: targetWord.length }, () => ({ letter: '', nodeId: null }))
  );
  const [slotShake, setSlotShake] = useState(0);
  const { playPop } = useWebAudio(soundEnabled);

  // Word Connect / Word Link drag state
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    path: number[];
    movedToAnother: boolean;
  }>({
    active: false,
    pointerId: null,
    path: [],
    movedToAnother: false,
  });
  const [dragPath, setDragPath] = useState<number[]>([]);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setNodes(wheelLetters.map((letter, idx) => ({ id: idx, letter })));
    setSlots(Array.from({ length: targetWord.length }, () => ({ letter: '', nodeId: null })));
    dragStateRef.current = { active: false, pointerId: null, path: [], movedToAnother: false };
    setDragPath([]);
    setPointerPos(null);
  }, [levelKey, targetWord, wheelLetters]);

  const radiusPercent = nodes.length >= 9 ? 39 : nodes.length >= 7 ? 36 : 34;

  const nodePositions = useMemo(() => {
    const map = new Map<number, { x: number; y: number; letter: string }>();
    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
      map.set(node.id, {
        x: 50 + Math.cos(angle) * radiusPercent,
        y: 50 + Math.sin(angle) * radiusPercent,
        letter: node.letter,
      });
    });
    return map;
  }, [nodes, radiusPercent]);

  const usedNodeIds = useMemo(
    () => new Set(slots.map((s) => s.nodeId).filter((id): id is number => id !== null)),
    [slots]
  );

  const handleSelectNode = (node: WheelNode) => {
    if (usedNodeIds.has(node.id)) return;
    const emptyIdx = slots.findIndex((s) => !s.letter);
    if (emptyIdx === -1) return;

    playPop();
    setSlots((prev) => {
      const next = [...prev];
      next[emptyIdx] = { letter: node.letter, nodeId: node.id };
      return next;
    });
  };

  const handleClearSlot = (slotIdx: number) => {
    const entry = slots[slotIdx];
    if (!entry.letter || entry.lockedByHint) return;
    playPop();
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = { letter: '', nodeId: null };
      return next;
    });
  };

  const handleShuffle = () => {
    soundEngine.playTap(soundEnabled);
    setNodes((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleUseHint = () => {
    const targetIdx = slots.findIndex((s, i) => s.letter !== targetWord[i]);
    if (targetIdx === -1) return;

    const result = onHint();
    if (!result.ok) {
      setSlotShake((s) => s + 1);
      return;
    }

    const neededLetter = targetWord[targetIdx];
    const matchingNode = nodes.find((n) => n.letter === neededLetter && !usedNodeIds.has(n.id));

    soundEngine.playSnap(soundEnabled);
    setSlots((prev) => {
      const next = [...prev];
      next[targetIdx] = {
        letter: neededLetter,
        nodeId: matchingNode ? matchingNode.id : null,
        lockedByHint: true,
      };
      return next;
    });
  };

  const submitGuess = (guess: string, clearUnlockedOnMiss = false) => {
    if (guess.length < targetWord.length || !puzzleSolved || guess !== targetWord) {
      setSlotShake((s) => s + 1);
      if (clearUnlockedOnMiss) {
        setSlots((prev) =>
          prev.map((slot) => (slot.lockedByHint ? slot : { letter: '', nodeId: null }))
        );
      }
    }
    onSubmit(guess);
  };

  const handleSubmitWord = () => {
    const guess = slots.map((s) => s.letter).join('');
    submitGuess(guess, false);
  };

  // Pointer coordinate helpers for Word Link / Word Connect
  const getPointerPercent = (clientX: number, clientY: number) => {
    const el = wheelRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  };

  const hitRadius = nodes.length >= 9 ? 10 : nodes.length >= 7 ? 11.5 : 13.5;

  const findHitNodeId = (px: number, py: number): number | null => {
    let closestId: number | null = null;
    let closestDist = Infinity;
    nodePositions.forEach((pos, id) => {
      const dx = px - pos.x;
      const dy = py - pos.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= hitRadius && dist < closestDist) {
        closestDist = dist;
        closestId = id;
      }
    });
    return closestId;
  };

  const handleWheelPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const coords = getPointerPercent(e.clientX, e.clientY);
    if (!coords) return;

    const hitId = findHitNodeId(coords.x, coords.y);
    if (hitId === null) return;

    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      path: [hitId],
      movedToAnother: false,
    };
    setDragPath([hitId]);
    setPointerPos(coords);
    soundEngine.playConnectNote(soundEnabled, 0);
  };

  const handleWheelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.pointerId !== e.pointerId) return;
    const coords = getPointerPercent(e.clientX, e.clientY);
    if (!coords) return;

    setPointerPos({
      x: Math.max(4, Math.min(96, coords.x)),
      y: Math.max(4, Math.min(96, coords.y)),
    });

    const hitId = findHitNodeId(coords.x, coords.y);
    if (hitId === null) return;

    const currentPath = dragStateRef.current.path;
    if (!currentPath.includes(hitId)) {
      const nextPath = [...currentPath, hitId];
      dragStateRef.current.path = nextPath;
      dragStateRef.current.movedToAnother = true;
      setDragPath(nextPath);
      soundEngine.playConnectNote(soundEnabled, nextPath.length - 1);
    } else if (
      currentPath.length >= 2 &&
      hitId === currentPath[currentPath.length - 2]
    ) {
      // Dragged back onto the previous letter to undo
      const nextPath = currentPath.slice(0, -1);
      dragStateRef.current.path = nextPath;
      setDragPath(nextPath);
      soundEngine.playTap(soundEnabled);
    }
  };

  const handleWheelPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.pointerId !== e.pointerId) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    const { path, movedToAnother } = dragStateRef.current;
    dragStateRef.current = {
      active: false,
      pointerId: null,
      path: [],
      movedToAnother: false,
    };
    setDragPath([]);
    setPointerPos(null);

    if (path.length >= 2) {
      const linkedWord = path
        .map((id) => nodePositions.get(id)?.letter ?? '')
        .join('');
      submitGuess(linkedWord, true);
    } else if (path.length === 1 && !movedToAnother) {
      const node = nodes.find((n) => n.id === path[0]);
      if (node) {
        handleSelectNode(node);
      }
    }
  };

  // Keyboard support for desktop play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Backspace') {
        setSlots((prev) => {
          const lastFilled = [...prev]
            .reverse()
            .findIndex((s) => s.letter && !s.lockedByHint);
          if (lastFilled === -1) return prev;
          const idx = prev.length - 1 - lastFilled;
          const next = [...prev];
          next[idx] = { letter: '', nodeId: null };
          return next;
        });
      } else if (e.key === 'Enter') {
        const guess = slots.map((s) => s.letter).join('');
        onSubmit(guess);
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        const available = nodes.find((n) => n.letter === upper && !usedNodeIds.has(n.id));
        if (available) {
          handleSelectNode(available);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const canAffordHint = hintBoosters > 0 || coins >= 10;
  const wordLen = targetWord.length;

  const slotSizeClass =
    wordLen >= 9
      ? 'h-9 text-[16px]'
      : wordLen === 8
        ? 'h-10 text-[18px]'
        : wordLen >= 6
          ? 'h-11 text-[21px]'
          : 'h-12 text-[24px]';

  const slotGapClass = wordLen >= 9 ? 'gap-[3px]' : wordLen >= 6 ? 'gap-1' : 'gap-2';

  const getNodeSizeClass = () => {
    if (nodes.length >= 9) return 'w-8 h-8 text-[17px]';
    if (nodes.length >= 7) return 'w-9 h-9 text-[19px]';
    if (nodes.length >= 6) return 'w-10 h-10 text-[21px]';
    return 'w-11 h-11 text-[24px]';
  };

  const isLinkingMultiple = dragPath.length >= 2;
  const linkedLetters = dragPath.map((id) => nodePositions.get(id)?.letter ?? '');
  const linkedPreviewWord = linkedLetters.join('');

  const displayedSlots: SlotEntry[] = isLinkingMultiple
    ? Array.from({ length: targetWord.length }, (_, idx) => ({
        letter: linkedLetters[idx] ?? '',
        nodeId: dragPath[idx] ?? null,
        lockedByHint: false,
      }))
    : slots;

  const polylinePoints = dragPath
    .map((id) => nodePositions.get(id))
    .filter((pos): pos is { x: number; y: number; letter: string } => Boolean(pos))
    .map((pos) => `${pos.x},${pos.y}`)
    .join(' ');

  const lastLinkedPos =
    dragPath.length > 0 ? nodePositions.get(dragPath[dragPath.length - 1]) : undefined;

  const dragPathSet = new Set(dragPath);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Word Answer Slots */}
      <section className="bg-light-surface-container-low border-2 border-pink-border rounded-[24px] px-3.5 py-3 shadow-md flex flex-col items-center gap-2 z-10">
        <div className="w-full flex items-center justify-between gap-2">
          <p className="font-body text-[14px] text-light-on-surface">{promptLabel}</p>
          <div className="flex items-center gap-0.5" aria-label={`${lives} tries remaining`}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`material-symbols-outlined ${
                  idx < lives ? 'text-pink-gloss-top' : 'text-locked-stone/60'
                }`}
                style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
              >
                favorite
              </span>
            ))}
          </div>
        </div>

        <div
          key={slotShake}
          className={`flex items-center justify-center w-full ${slotGapClass} ${
            slotShake > 0 ? 'animate-shake' : ''
          }`}
        >
          {displayedSlots.map((slot, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleClearSlot(idx)}
              aria-label={`Word letter slot ${idx + 1}: ${slot.letter || 'empty'}`}
              className={`${slotSizeClass} flex-1 max-w-[48px] rounded-[8px] border-2 font-headline flex items-center justify-center shadow-inner transition-transform active:scale-95 ${
                isLinkingMultiple && slot.letter
                  ? 'bg-gold-bright/25 border-pink-gloss-top text-light-primary scale-[1.03]'
                  : slot.lockedByHint
                    ? 'bg-gold-bright/30 border-gold-deep text-light-primary'
                    : slot.letter
                      ? 'bg-white border-pink-gloss-top text-light-primary'
                      : 'bg-light-surface-container border-pink-border text-light-primary'
              }`}
            >
              {slot.letter}
            </button>
          ))}
        </div>
      </section>

      {/* Letter Wheel & Tool Controls */}
      <section aria-label="Word controls" className="grid grid-cols-4 items-center gap-2 pb-1 z-10">
        {/* Left Tools: Shuffle & Hint */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={handleShuffle}
              aria-label="Shuffle letters"
              className="w-12 h-12 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white text-white gloss-btn inline-flex items-center justify-center active:translate-y-0.5 transition-transform"
            >
              <span className="material-symbols-outlined">shuffle</span>
            </button>
            <span className="font-label text-[13px] text-light-on-surface bg-white px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
              {shuffleLabel}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 relative">
            <button
              type="button"
              onClick={handleUseHint}
              aria-label={
                hintBoosters > 0 ? 'Use free Reveal Letter booster' : 'Use Hint for 10 coins'
              }
              className={`w-12 h-12 rounded-full border-2 border-white text-white inline-flex items-center justify-center active:translate-y-0.5 transition-transform ${
                canAffordHint
                  ? 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom gloss-btn'
                  : 'bg-locked-stone stone-btn opacity-90'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                lightbulb
              </span>
            </button>
            <span className="absolute -top-1 -right-1 bg-gold-bright text-light-on-surface border border-white rounded-full px-1.5 text-[11px] font-label font-bold shadow tabular-nums">
              {hintBoosters > 0 ? `×${hintBoosters}` : '10'}
            </span>
            <span className="font-label text-[13px] text-light-on-surface bg-white px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
              {hintLabel}
            </span>
          </div>
        </div>

        {/* Center Word-Connect Letter Wheel */}
        <div className="col-span-2 flex items-center justify-center relative">
          {dragPath.length > 0 && (
            <div
              aria-live="polite"
              className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white text-white rounded-full px-3.5 py-0.5 shadow-lg pointer-events-none"
            >
              <span className="font-headline text-[18px] tracking-widest whitespace-nowrap">
                {linkedPreviewWord}
              </span>
            </div>
          )}

          <div
            ref={wheelRef}
            onPointerDown={handleWheelPointerDown}
            onPointerMove={handleWheelPointerMove}
            onPointerUp={handleWheelPointerEnd}
            onPointerCancel={handleWheelPointerEnd}
            aria-label="Word connect wheel: drag across letters to link a word"
            className="w-44 h-44 rounded-full bg-white border-4 border-pink-border shadow-xl relative flex items-center justify-center touch-none select-none cursor-pointer"
          >
            {/* Word Link Connecting Line Overlay */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
            >
              {dragPath.length >= 2 && (
                <>
                  <polyline
                    points={polylinePoints}
                    fill="none"
                    stroke="#FFE042"
                    strokeWidth="6.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.65"
                  />
                  <polyline
                    points={polylinePoints}
                    fill="none"
                    stroke="#D81B7A"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              )}

              {lastLinkedPos && pointerPos && (
                <>
                  <line
                    x1={lastLinkedPos.x}
                    y1={lastLinkedPos.y}
                    x2={pointerPos.x}
                    y2={pointerPos.y}
                    stroke="#FFE042"
                    strokeWidth="5.4"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  <line
                    x1={lastLinkedPos.x}
                    y1={lastLinkedPos.y}
                    x2={pointerPos.x}
                    y2={pointerPos.y}
                    stroke="#D81B7A"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>

            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-full bg-light-surface-container-low border-2 border-pink-border/60 flex items-center justify-center text-pink-border pointer-events-none z-0"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
              >
                gesture
              </span>
            </span>

            {nodes.map((node, index) => {
              const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
              const left = 50 + Math.cos(angle) * radiusPercent;
              const top = 50 + Math.sin(angle) * radiusPercent;
              const isLinked = dragPathSet.has(node.id);
              const isUsed = dragPath.length === 0 && usedNodeIds.has(node.id);

              return (
                <button
                  key={node.id}
                  type="button"
                  aria-disabled={isUsed}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectNode(node);
                    }
                  }}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    transform: isLinked
                      ? 'translate(-50%, -50%) scale(1.12)'
                      : 'translate(-50%, -50%)',
                  }}
                  className={`absolute z-20 ${getNodeSizeClass()} rounded-full border-2 border-white font-headline flex items-center justify-center transition-transform duration-100 select-none ${
                    isLinked
                      ? 'bg-gradient-to-b from-gold-bright to-gold-deep text-light-on-surface ring-4 ring-pink-gloss-top/70 shadow-xl'
                      : isUsed
                        ? 'bg-locked-stone/70 text-white/75 stone-btn scale-90 cursor-default'
                        : 'bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom text-white gloss-btn hover:brightness-110'
                  }`}
                >
                  {node.letter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Tool: Submit */}
        <div className="flex flex-col items-center justify-center gap-1">
          <button
            type="button"
            onClick={handleSubmitWord}
            aria-label="Submit word"
            className="w-14 h-14 rounded-full bg-gradient-to-b from-pink-gloss-top to-pink-gloss-bottom border-2 border-white text-white gloss-btn inline-flex items-center justify-center active:translate-y-0.5 transition-transform"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '30px' }}>
              check
            </span>
          </button>
          <span className="font-label text-[13px] text-light-on-surface bg-white px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
            {submitLabel}
          </span>
        </div>
      </section>
    </div>
  );
};

import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMING } from '../config';
import { shoes } from '../data/shoes';

const ENTER_TOTAL_MS = TIMING.SHOE_ENTER_MS + TIMING.STRIPE_STAGGER_MS * 3;

export type Phase = 'idle' | 'exiting' | 'entering';

export type SlideshowController = {
  currentIndex: number;
  targetIndex: number;
  phase: Phase;
  isPlaying: boolean;
  hasStarted: boolean;
  cycleKey: number;
  cycleMs: number;
  togglePlay: () => void;
  selectSlide: (index: number) => void;
};

export function useSlideshow(): SlideshowController {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [cycleTick, setCycleTick] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const phaseRef = useRef<Phase>('idle');
  const playingRef = useRef(false);
  const hasStartedRef = useRef(false);
  const cycleStartRef = useRef(0);
  const remainingRef = useRef<number>(TIMING.CYCLE_MS);

  const cycleMs = prefersReducedMotion ? TIMING.CYCLE_MS * 1.5 : TIMING.CYCLE_MS;
  const cycleMsRef = useRef(cycleMs);

  useEffect(() => {
    currentRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    targetRef.current = targetIndex;
  }, [targetIndex]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    hasStartedRef.current = hasStarted;
  }, [hasStarted]);

  useEffect(() => {
    cycleMsRef.current = cycleMs;
  }, [cycleMs]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (phase !== 'exiting') return undefined;

    const id = window.setTimeout(() => {
      const next = targetRef.current;
      currentRef.current = next;
      setCurrentIndex(next);
      phaseRef.current = 'entering';
      setPhase('entering');
    }, TIMING.SHOE_EXIT_MS);

    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'entering') return undefined;

    const id = window.setTimeout(() => {
      phaseRef.current = 'idle';
      setPhase('idle');
    }, ENTER_TOTAL_MS);

    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'idle' || !isPlaying) return undefined;

    const elapsed = performance.now() - cycleStartRef.current;
    const delay = Math.max(0, cycleMsRef.current - elapsed);

    const id = window.setTimeout(() => {
      const next = (currentRef.current + 1) % shoes.length;
      cycleStartRef.current = performance.now();
      remainingRef.current = cycleMsRef.current;
      setCycleKey((key) => key + 1);
      targetRef.current = next;
      phaseRef.current = 'exiting';
      setTargetIndex(next);
      setPhase('exiting');
    }, delay);

    return () => window.clearTimeout(id);
  }, [phase, isPlaying, cycleTick, cycleMs]);

  const togglePlay = useCallback(() => {
    const now = performance.now();

    if (!playingRef.current) {
      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        setHasStarted(true);
        cycleStartRef.current = now;
        remainingRef.current = cycleMsRef.current;
        setCycleKey((key) => key + 1);
      } else {
        cycleStartRef.current = now - (cycleMsRef.current - remainingRef.current);
      }

      setCycleTick((tick) => tick + 1);
    } else {
      remainingRef.current = Math.max(0, cycleMsRef.current - (now - cycleStartRef.current));
    }

    playingRef.current = !playingRef.current;
    setIsPlaying(playingRef.current);
  }, []);

  const selectSlide = useCallback((index: number) => {
    if (index < 0 || index >= shoes.length) return;
    if (phaseRef.current !== 'idle') return;

    cycleStartRef.current = performance.now();
    remainingRef.current = cycleMsRef.current;
    hasStartedRef.current = true;
    setHasStarted(true);
    setCycleKey((key) => key + 1);

    if (index === currentRef.current) {
      setCycleTick((tick) => tick + 1);
      return;
    }

    targetRef.current = index;
    phaseRef.current = 'exiting';
    setTargetIndex(index);
    setPhase('exiting');
  }, []);

  return {
    currentIndex,
    targetIndex,
    phase,
    isPlaying,
    hasStarted,
    cycleKey,
    cycleMs,
    togglePlay,
    selectSlide,
  };
}

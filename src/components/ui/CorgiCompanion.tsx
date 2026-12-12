import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { EASE_OUT, SPRING_SURFACE } from '../../utils/motion';

type CorgiState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'sit'
  | 'sleep'
  | 'happy'
  | 'jump'
  | 'peek'
  | 'angry';

const SPRITE_META: Record<CorgiState, { count: number; fps: number }> = {
  idle: { count: 3, fps: 4 },
  walk: { count: 8, fps: 10 },
  run: { count: 8, fps: 13 },
  sit: { count: 4, fps: 5 },
  sleep: { count: 5, fps: 4 },
  happy: { count: 8, fps: 11 },
  jump: { count: 6, fps: 10 },
  peek: { count: 5, fps: 6 },
  angry: { count: 5, fps: 9 },
};

function getSpriteSrc(state: CorgiState, frameIdx: number): string {
  const num = String((frameIdx % SPRITE_META[state].count) + 1).padStart(2, '0');
  return `/images/corgi/${state}/${state}_${num}.png`;
}

const HAPPY_LINES = {
  vi: [
    'Gâu! Chào bạn ghé nhà Hân 🐾',
    'Vuốt ve nữa đi thích quáaa ✨',
    'Cà phê chưa bạn ơi? ☕',
    'Hân làm web xịn lắm đó! 😎',
  ],
  en: [
    'Woof! Welcome to Han’s space 🐾',
    'More head pats please! ✨',
    'Had your coffee yet? ☕',
    'Check out the Projects tab! 😎',
  ],
};

const ANGRY_LINES = {
  vi: ['Ấn nhẹ thôi nha! 😤', 'Đừng chọc nữa mà gâu gâu! 💢'],
  en: ['Hey, gentle pokes only! 😤', 'Stop poking me! Woof! 💢'],
};

const SLEEP_LINES = {
  vi: ['zZz... đang nạp pin 💤'],
  en: ['zZz... recharging 💤'],
};

export function CorgiCompanion() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  const [state, setState] = useState<CorgiState>('idle');
  const [frame, setFrame] = useState(0);
  const [posX, setPosX] = useState(82); // percentage from left (12% - 88%)
  const [facing, setFacing] = useState<'left' | 'right'>('left');
  const [bubble, setBubble] = useState<string | null>(null);
  const [peeking, setPeeking] = useState(false);

  const reducedMotionRef = useRef(false);
  const clickTimestampsRef = useRef<number[]>([]);
  const bubbleTimerRef = useRef<number | null>(null);
  const actionTimerRef = useRef<number | null>(null);
  const walkRafRef = useRef<number | null>(null);

  const showBubble = useCallback((text: string, durationMs = 2600) => {
    setBubble(text);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubble(null), durationMs);
  }, []);

  // Preload core sprites on mount for 60fps zero-flicker playback
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotionRef.current) {
      setState('sit');
      return;
    }

    const preloadStates: CorgiState[] = ['idle', 'walk', 'happy', 'sit', 'jump', 'peek'];
    preloadStates.forEach((st) => {
      for (let i = 0; i < SPRITE_META[st].count; i++) {
        const img = new Image();
        img.src = getSpriteSrc(st, i);
      }
    });
  }, []);

  // Sprite frame ticker
  useEffect(() => {
    if (reducedMotionRef.current) return;
    const { count, fps } = SPRITE_META[state];
    setFrame(0);
    const interval = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % count);
    }, Math.round(1000 / fps));
    return () => window.clearInterval(interval);
  }, [state]);

  // Cheerful mini-jump when user switches routes
  useEffect(() => {
    if (reducedMotionRef.current || peeking) return;
    setState('jump');
    const t = window.setTimeout(() => {
      setState('idle');
    }, 650);
    return () => window.clearTimeout(t);
  }, [pathname, peeking]);

  // Autonomous roaming / sitting / sleeping behavior loop
  useEffect(() => {
    if (reducedMotionRef.current || peeking) return;
    if (state === 'happy' || state === 'angry' || state === 'jump') return;

    const scheduleNext = () => {
      const delay = 3600 + Math.random() * 4200;
      actionTimerRef.current = window.setTimeout(() => {
        const roll = Math.random();
        if (roll < 0.45) {
          // Walk or run to a new spot along the bottom edge
          const isRun = Math.random() < 0.3;
          const targetX = 14 + Math.random() * 72;
          setFacing(targetX > posX ? 'right' : 'left');
          setState(isRun ? 'run' : 'walk');

          const startX = posX;
          const dist = Math.abs(targetX - startX);
          const duration = Math.max(900, dist * (isRun ? 32 : 58));
          const startTime = performance.now();

          const step = (now: number) => {
            const p = Math.min(1, (now - startTime) / duration);
            // Smooth ease-in-out movement
            const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
            setPosX(startX + (targetX - startX) * eased);
            if (p < 1) {
              walkRafRef.current = requestAnimationFrame(step);
            } else {
              setState(Math.random() < 0.5 ? 'sit' : 'idle');
            }
          };
          walkRafRef.current = requestAnimationFrame(step);
        } else if (roll < 0.72) {
          setState('sit');
        } else if (roll < 0.9) {
          setState('sleep');
        } else {
          setState('idle');
        }
      }, delay);
    };

    scheduleNext();

    return () => {
      if (actionTimerRef.current) window.clearTimeout(actionTimerRef.current);
      if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
    };
  }, [state, posX, peeking]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      if (actionTimerRef.current) window.clearTimeout(actionTimerRef.current);
      if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
    };
  }, []);

  const handlePetClick = () => {
    if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
    if (actionTimerRef.current) window.clearTimeout(actionTimerRef.current);

    if (peeking) {
      setPeeking(false);
      setState('jump');
      showBubble(lang === 'vi' ? 'Ú òa! Tớ ra chơi đây 🐾' : 'Peek-a-boo! I’m back 🐾');
      window.setTimeout(() => setState('idle'), 700);
      return;
    }

    const now = Date.now();
    clickTimestampsRef.current = [...clickTimestampsRef.current.filter((t) => now - t < 2200), now];

    if (clickTimestampsRef.current.length >= 3) {
      // Rapid pokes -> playful angry Corgi
      clickTimestampsRef.current = [];
      setState('angry');
      const lines = ANGRY_LINES[lang];
      showBubble(lines[Math.floor(Math.random() * lines.length)], 2400);
      window.setTimeout(() => setState('sit'), 1800);
      return;
    }

    // Gentle pet -> happy Corgi
    setState('happy');
    const lines = HAPPY_LINES[lang];
    showBubble(lines[Math.floor(Math.random() * lines.length)], 2600);
    window.setTimeout(() => setState('idle'), 1900);
  };

  const handleTogglePeek = () => {
    if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
    if (actionTimerRef.current) window.clearTimeout(actionTimerRef.current);
    if (!peeking) {
      setPeeking(true);
      setState('peek');
      setBubble(null);
    } else {
      setPeeking(false);
      setState('jump');
      window.setTimeout(() => setState('idle'), 650);
    }
  };

  // Peeking from the left viewport edge
  if (peeking) {
    return (
      <motion.button
        type="button"
        onClick={handlePetClick}
        aria-label={lang === 'vi' ? 'Gọi Corgi ra chơi' : 'Call Corgi out'}
        title={lang === 'vi' ? 'Bấm để gọi Corgi ra chơi' : 'Click to bring Corgi out'}
        initial={{ x: -32, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={SPRING_SURFACE}
        className="fixed left-0 bottom-16 z-40 group cursor-pointer focus-visible:outline-none"
      >
        <img
          src={getSpriteSrc('peek', frame)}
          alt="Peeking Corgi companion"
          draggable={false}
          className="w-14 sm:w-16 h-auto select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] transition-transform duration-200 group-hover:translate-x-1.5"
        />
      </motion.button>
    );
  }

  return (
    <div
      aria-label="Corgi companion stage"
      className="pointer-events-none fixed inset-x-0 bottom-1.5 z-40 h-28 overflow-visible"
    >
      <div
        style={{ left: `${posX}%` }}
        className="pointer-events-auto absolute bottom-0 -translate-x-1/2 flex flex-col items-center group"
      >
        {/* Floating Speech / Sleep Bubble */}
        <AnimatePresence>
          {(bubble || state === 'sleep') && (
            <motion.div
              key={bubble ?? 'sleep-zzz'}
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="mb-1 px-3 py-1 rounded-full bg-obsidian/92 backdrop-blur-xl border border-light-on-primary/20 shadow-xl whitespace-nowrap"
            >
              <span className="font-body text-[11px] text-dark-on-surface">
                {bubble ?? SLEEP_LINES[lang][0]}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hide-to-Peek micro control (visible on hover) */}
        <button
          type="button"
          onClick={handleTogglePeek}
          aria-label={lang === 'vi' ? 'Thu gọn Corgi sang mép màn hình' : 'Tuck Corgi to edge'}
          title={lang === 'vi' ? 'Cho Corgi nấp sang góc' : 'Tuck Corgi to edge'}
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 -mb-2 z-10 px-2 py-0.5 rounded-full bg-obsidian/85 border border-light-on-primary/20 font-mono text-[9px] text-dark-on-surface-variant hover:text-dark-on-surface tactile-press"
        >
          {lang === 'vi' ? 'NẤP' : 'PEEK'}
        </button>

        {/* Interactive Corgi Sprite */}
        <button
          type="button"
          onClick={handlePetClick}
          aria-label={lang === 'vi' ? 'Vuốt ve Corgi' : 'Pet Corgi'}
          title={lang === 'vi' ? 'Bấm để vuốt ve Corgi 🐾' : 'Click to pet Corgi 🐾'}
          className="relative cursor-pointer select-none focus-visible:outline-none active:scale-95 transition-transform duration-150"
        >
          <img
            src={getSpriteSrc(state, frame)}
            alt="Corgi companion"
            draggable={false}
            style={{
              transform: facing === 'right' ? 'scaleX(-1)' : 'scaleX(1)',
            }}
            className="w-16 sm:w-[76px] h-auto select-none drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]"
          />
          {/* Subtle floor contact shadow */}
          <span
            aria-hidden="true"
            className="block mx-auto -mt-1.5 w-10 h-1.5 rounded-full bg-black/50 blur-[3px]"
          />
        </button>
      </div>
    </div>
  );
}

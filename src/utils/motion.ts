import type { Transition } from 'motion/react';

/**
 * Custom easing curves from Emil Kowalski's motion engineering system.
 * Strong ease-out for entrances & UI responses; never ease-in.
 */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

/** Apple-style snappy spring for shared layout pills & tactile controls */
export const SPRING_PILL: Transition = {
  type: 'spring',
  duration: 0.36,
  bounce: 0.14,
};

/** Slightly softer spring for Dynamic Island toast & modal settle */
export const SPRING_SURFACE: Transition = {
  type: 'spring',
  duration: 0.42,
  bounce: 0.1,
};

/**
 * Non-uniform hero/page entrance presets (Lead → Support → Decoration).
 * Shrinking delays read as one wave rather than a mechanical queue.
 */
export const ENTER_LEAD = {
  initial: { opacity: 0, y: 12, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.42, ease: EASE_OUT, delay: 0 },
};

export const ENTER_SUPPORT_1 = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.36, ease: EASE_OUT, delay: 0.065 },
};

export const ENTER_SUPPORT_2 = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.34, ease: EASE_OUT, delay: 0.115 },
};

export const ENTER_DECORATION = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.3, ease: EASE_OUT, delay: 0.15 },
};

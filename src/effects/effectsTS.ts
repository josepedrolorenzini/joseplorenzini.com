import type { Variants, TargetAndTransition } from "motion/react";

//logo effects

export const HomePageLogo: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.6,
      ease: "easeOut",
    },
  },
};

// github & portafolio cards
export const cardsContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const cardAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 16,
    },
  },
};

export const cardHover: TargetAndTransition = {
  y: -8,
  scale: 1.02,
  transition: {
    duration: 0.2,
    ease: "easeOut",
  },
};

// github cards

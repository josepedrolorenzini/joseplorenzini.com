// github cards

export const cardsContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const cardAnimation = {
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

export const cardHover = {
  y: -8,
  scale: 1.02,

  transition: {
    duration: 0.2,
    ease: "easeOut",
  },
};

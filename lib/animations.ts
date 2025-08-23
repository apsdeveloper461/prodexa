// Animation variants for glassy UI and background
import { easeOut } from "framer-motion";

export const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export const cardHover = {
  rest: {
    y: 0,
  },
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: easeOut },
  },
};

export const buttonHover = {
  rest: {
    x: 0,
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
  },
  hover: {
    x: 4,
    transition: { duration: 0.3, ease: easeOut },
  },
};

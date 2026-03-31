import { motion } from "framer-motion";
import { ReactNode } from "react";

type Variant = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn" | "slideUp";

const variants: Record<Variant, Record<string, Record<string, number>>> = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  duration?: number;
}

const ScrollAnimator = ({ children, variant = "fadeUp", delay = 0, className, duration = 0.6 }: Props) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration, delay, ease: "easeOut" }}
    variants={variants[variant]}
    className={className}
  >
    {children}
  </motion.div>
);

export default ScrollAnimator;

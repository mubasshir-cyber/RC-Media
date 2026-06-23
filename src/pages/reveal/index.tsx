import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const v: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
};

export function Reveal({
  children, className, delay = 0, as: As = "div",
}: { children: ReactNode; className?: string; delay?: number; as?: any }) {
  const MotionTag = motion(As);
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={v}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

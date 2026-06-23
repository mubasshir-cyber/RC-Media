import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const phrases = ["Crafting Stories", "Building Experiences", "Launching Creativity"];

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 2200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setProgress(Math.round(p * 100));
      setPhrase(p < 0.34 ? 0 : p < 0.7 ? 1 : 2);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background bg-grain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="w-[min(560px,82vw)]">
            <div className="mb-6 flex items-baseline justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span>RC Media</span>
              <span className="tabular-nums text-foreground">{String(progress).padStart(3, "0")}</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-border">
              <motion.div
                className="h-full bg-green-gradient"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-8 h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phrase}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-sm text-foreground/70"
                >
                  {phrases[phrase]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

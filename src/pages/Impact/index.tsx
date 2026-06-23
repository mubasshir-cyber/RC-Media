import { Reveal } from "../reveal";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section id="impact" className="relative py-20 md:py-24">
      <div className="container-x">
        <div className="grid items-start gap-10 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <span className="eyebrow">Performance Report</span>

            <Reveal
              as="h2"
              className="
    mt-4
    font-display
    text-[38px]
    font-medium
    leading-[0.92]
    tracking-tight
    md:text-[52px]
    lg:text-[58px]
  "
            >
              Growth you can measure,
              <span className="italic text-accent-deep"> not guess.</span>
            </Reveal>

            <Reveal
              delay={0.1}
              className="
    mt-5
    max-w-md
    text-[15px]
    leading-7
    text-muted-foreground
  "
            >
              Real outcomes across content, paid media and brand campaigns — tracked, optimized and
              reported with complete transparency.
            </Reveal>

            <div className="mt-8 flex items-center gap-4">
              {[
                { value: "75+", label: "Brands" },
                { value: "650+", label: "Campaigns" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="
        rounded-full
        border
        border-border
        bg-background
        px-5
        py-3
      "
                >
                  <p className="font-display text-[24px] leading-none">{item.value}</p>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <Reveal
              delay={0.1}
              className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground"
            >
              Twelve months across brand partners we've worked with end-to-end — measured the same
              way we'd measure our own.
            </Reveal>
          </div>

          <div className="xl:col-span-7">
            <Reveal>
              <div
                className="
    rounded-[28px]
    border
    border-border/60
    bg-gradient-to-br
    from-white
    to-surface
    p-6
    shadow-[0_15px_40px_rgba(0,0,0,0.05)]
  "
              >
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative h-3 w-3 rounded-full bg-accent" />
                  </span>

                  <span>Live Performance Report</span>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {[
                    { k: "Total reach", v: 42, s: "M" },
                    { k: "Engagement", v: 3, s: "M" },
                    { k: "Reels views", v: 187, s: "M" },
                    { k: "Conversions", v: 64, s: "k" },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="
  group
  rounded-3xl
  border
  border-border/50
  bg-background
  p-6
  transition-all
  duration-300
  hover:-translate-y-1
  hover:shadow-xl
"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {m.k}
                      </p>
                      <p className="mt-3 font-display text-[28px]">
                        <Counter to={m.v} suffix={m.s} />
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-surface p-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Audience growth
                      </p>
                      <p className="mt-1 font-display text-lg">+182% YoY</p>
                    </div>
                    <div className="flex gap-1">
                      {[24, 36, 28, 48, 42, 60, 52, 72, 68, 88, 76, 96].map((h, i) => (
                        <motion.span
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: h }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                          className="w-[10px] rounded-full bg-accent-deep/70"
                          style={{ height: h }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

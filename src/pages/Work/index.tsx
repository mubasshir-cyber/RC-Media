import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../reveal";
import p1 from "../../assets/project-1.jpg";
import p2 from "../../assets/project-2.jpg";
import p3 from "../../assets/project-3.jpg";

const projects = [
  {
    img: p1,
    n: "01",
    client: "Halcyon",
    title: "A quiet rebrand for a loud category.",
    sector: "Fashion · Editorial",
    year: "2026",
    chapters: ["Direction", "Photography", "Film", "Rollout"],
  },
  {
    img: p2,
    n: "02",
    client: "Lumen Skincare",
    title: "Stillness, bottled. A launch in three acts.",
    sector: "Beauty · Campaign",
    year: "2025",
    chapters: ["Strategy", "Studio shoot", "Reels", "Paid"],
  },
  {
    img: p3,
    n: "03",
    client: "Nordhaus",
    title: "Mapping a coastline the brand could call home.",
    sector: "Hospitality · Film",
    year: "2025",
    chapters: ["Scout", "Aerial", "Documentary", "Edit"],
  },
];

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden py-20 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
  {/* Left */}
  <div className="max-w-3xl">
    <span className="eyebrow">
      Selected Work
    </span>

    <Reveal
      as="h2"
      className="
        mt-4
        font-display
        text-[34px]
        font-medium
        leading-[0.95]
        tracking-tight
        md:text-[48px]
        lg:text-[46px]
      "
    >
      Campaigns, content systems and stories{" "}
      <span className="italic text-accent-deep">
        people remember.
      </span>
    </Reveal>

    <Reveal
      delay={0.1}
      className="
        mt-5
        max-w-2xl
        text-[15px]
        leading-7
        text-muted-foreground
      "
    >
      From cinematic brand films and editorial campaigns to
      performance-driven content systems, every project is built
      to create impact, attention and long-term brand equity.
    </Reveal>
  </div>

  {/* Right */}
  <div className="flex flex-col items-start gap-6 lg:items-end">
    <a
      href="#"
      className="
        group
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-border
        bg-background
        px-5
        py-3
        text-[14px]
        font-medium
        transition-all
        duration-300
        hover:border-foreground/20
        hover:bg-white
      "
    >
      View All Projects

      <span className="transition-transform duration-300 group-hover:translate-x-1">
        ↗
      </span>
    </a>

    {/* Compact Stats */}
    <div
      className="
        flex
        items-center
        overflow-hidden
        rounded-full
        border
        border-border
        bg-background
      "
    >
      {[
        { value: "75+", label: "Clients" },
        { value: "650+", label: "Projects" },
        { value: "03+", label: "Years" },
      ].map((item, i) => (
        <div
          key={item.label}
          className="
            flex
            items-center
            gap-3
            px-5
            py-3
          "
        >
          <div>
            <p className="font-display text-[24px] leading-none">
              {item.value}
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {item.label}
            </p>
          </div>

          {i !== 2 && (
            <div className="ml-2 h-8 w-px bg-border" />
          )}
        </div>
      ))}
    </div>
  </div>
</div>

<div className="mt-12 h-px bg-border" />
      </div>

      <div className="mt-8 flex flex-col gap-20">
        {projects.map((p, i) => (
          <div key={p.n} className="relative">
            {i !== 0 && (
              <div className="container-x mb-24">
                <div className="h-px bg-border" />
              </div>
            )}

            <Project {...p} flip={i % 2 === 1} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Project({ img, n, client, title, sector, year, chapters, }: any) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.12]);

  return (
    <div ref={ref} className="container-x">
      <div
        className={`grid items-center gap-10 md:grid-cols-12`}
      >
        {/* IMAGE */}
        <div className="md:col-span-8 md:[direction:ltr]">
          <div
            data-cursor="View"
            className="
              group
              relative
              overflow-hidden
              rounded-[54px]
              bg-surface
              shadow-[0_30px_80px_rgba(0,0,0,0.08)]
            "
          >
            {/* Project Number */}
            <div className="absolute left-8 top-8 z-20">
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-white/90
                  backdrop-blur
                "
              >
                <span className="font-display text-base">{n}</span>
              </div>
            </div>

            <motion.img
              src={img}
              alt={client}
              loading="lazy"
              width={120}
              height={200}
              style={{ y, scale }}
              className="
                aspect-[15/10]
                w-full
                object-cover
              "
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Bottom Info */}
            <div className="absolute bottom-8 left-8 right-8 z-20 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Category</p>

                <p className="mt-2 text-white">{sector}</p>
              </div>

              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Year</p>

                <p className="mt-2 text-white">{year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="md:col-span-4 md:[direction:ltr]">
          <div className="md:sticky md:top-22">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{client}</p>

            <Reveal
              as="h3"
              className="
                mt-5
                font-display
                text-[28px]
                font-medium
                leading-[0.95]
                tracking-tight
                md:text-[28px]
              "
            >
              {title}
            </Reveal>

            {/* Timeline */}
            <div className="mt-8 space-y-3">
              {chapters.map((c: string, idx: number) => (
                <div
                  key={c}
                  className="
                      group
                      flex
                      items-center
                      justify-between
                      border-b
                      border-border/60
                      pb-4
                    "
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span className="text-lg">{c}</span>
                  </div>

                  <span
                    className="
                        opacity-0
                        transition
                        group-hover:opacity-100
                      "
                  >
                    ↗
                  </span>
                </div>
              ))}
            </div>

            {/* Impact */}
            <div className="mt-10">
              <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                <span>Project Completion</span>
                <span>100%</span>
              </div>

              <div className="h-[2px] bg-border">
                <div className="h-full w-full bg-accent-deep" />
              </div>
            </div>

            {/* CTA */}
            <a
              href="#"
              className="
                mt-8
                inline-flex
                items-center
                gap-4
                rounded-full
                bg-foreground
                px-7
                py-4
                text-sm
                text-background
                transition
                hover:scale-[1.03]
              "
            >
              View Case Study
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

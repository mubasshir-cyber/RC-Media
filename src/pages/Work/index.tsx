import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../reveal";
// import Halcyon from "./Halcyon";
// import LumenSkincare from "./LumenSkincare";
// import Nordhaus from "./nordhaus";
import p1 from "../../assets/project-1.jpg";
import p2 from "../../assets/project-2.jpg";
import p3 from "../../assets/project-3.jpg";

const projects = [
  {
    slug: "halcyon",
    img: p1,
    n: "01",
    client: "Halcyon",
    title: "A quiet rebrand for a loud category.",
    shortDescription: "A refined visual identity and editorial campaign.",
    sector: "Fashion · Editorial",
    year: "2026",

    gallery: [p1, p2, p3],
    services: [
      "Creative Direction",
      "Photography",
      "Film Production",
      "Content Strategy",
    ],

    challenge: "Lorem ipsum...",

    approach: "Lorem ipsum...",

    execution: "Lorem ipsum...",
  },

  {
    slug: "lumen-skincare",
    img: p2,
    n: "02",
    client: "Lumen Skincare",
    title: "Stillness, bottled. A launch in three acts.",
    shortDescription:
      "A cinematic product launch campaign spanning photography, video production and social-first content.",
    sector: "Beauty · Campaign",
    year: "2025",
    gallery: [p2, p1, p3],
    services: [
      "Campaign Strategy",
      "Photography",
      "Video Production",
      "Paid Media",
    ],

    challenge: "Lorem ipsum...",

    approach: "Lorem ipsum...",

    execution: "Lorem ipsum...",
  },

  {
    slug: "nordhaus",
    img: p3,
    n: "03",
    client: "Nordhaus",
    title: "Mapping a coastline the brand could call home.",
    shortDescription:
      "A destination storytelling project combining travel photography and documentary filmmaking.",
    sector: "Hospitality · Film",
    year: "2025",
    gallery: [p3, p1, p2],
    services: [
      "Location Scouting",
      "Photography",
      "Drone Cinematography",
      "Documentary Editing",
    ],

    challenge: "Lorem ipsum...",

    approach: "Lorem ipsum...",

    execution: "Lorem ipsum...",
  },
];

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden py-20 md:py-28">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Left */}
          <div className="max-w-3xl">
            <span className="eyebrow">Selected Work</span>

            <Reveal
              as="h2"
              className="
                mt-4
                font-display
                text-[34px]
                font-medium
                leading-[0.95]
                tracking-tight
                md:text-[50px]
                lg:text-[60px]
              "
            >
              Building brands, campaigns and content
              <span className="italic text-accent-deep"> people remember.</span>
            </Reveal>

            <Reveal
              delay={0.1}
              className="
                mt-6
                max-w-2xl
                text-[15px]
                leading-7
                text-muted-foreground
              "
            >
              A selection of branding, photography, film production and content
              campaigns created to help ambitious businesses grow, connect and
              stand out in competitive markets.
            </Reveal>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6 lg:items-end">
            <Link
              to="/work"
              className="
    group
    inline-flex
    items-center
    gap-3
    rounded-full
    border
    border-border
    px-6
    py-3
    text-sm
    font-medium
    transition-all
    duration-300
    hover:bg-foreground
    hover:text-background
  "
            >
              View All Projects
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <div className="flex items-center gap-8 text-sm">
              <div>
                <p className="font-display text-2xl">75+</p>
                <p className="text-muted-foreground">Clients</p>
              </div>

              <div className="h-8 w-px bg-border" />

              <div>
                <p className="font-display text-2xl">650+</p>
                <p className="text-muted-foreground">Projects</p>
              </div>

              <div className="h-8 w-px bg-border" />

              <div>
                <p className="font-display text-2xl">03+</p>
                <p className="text-muted-foreground">Years</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 h-px bg-border" />
      </div>

      {/* Projects */}
      <div className="mt-16 flex flex-col gap-28">
        {projects.map((project, index) => (
          <div key={project.slug}>
            {index !== 0 && (
              <div className="container-x mb-20">
                <div className="h-px bg-border" />
              </div>
            )}

            <Project {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}

type ProjectType = {
  slug: string;
  img: string;
  n: string;
  client: string;
  title: string;
  shortDescription: string;
  sector: string;
  year: string;
};

function Project({
  img,
  n,
  client,
  title,
  shortDescription,
  sector,
  year,
  slug,
}: ProjectType) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.12]);

  return (
    <div ref={ref} className="container-x">
      <div className="grid items-center gap-10 md:grid-cols-12">
        {/* IMAGE */}
        <div className="md:col-span-8">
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
            {/* Number */}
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
              style={{ y, scale }}
              className="
  aspect-[15/10]
  w-full
  object-cover
  transition-transform
  duration-1000
  ease-out
  group-hover:scale-105
"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Bottom Meta */}
            <div className="absolute bottom-8 left-8 right-8 z-20 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                  Category
                </p>

                <p className="mt-2 text-white">{sector}</p>
              </div>

              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                  Year
                </p>

                <p className="mt-2 text-white">{year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
              {client}
            </p>

            <Reveal
              as="h3"
              className="
                mt-4
                font-display
                text-[32px]
                font-medium
                leading-[0.95]
                tracking-tight
              "
            >
              {title}
            </Reveal>

            <p
              className="
                mt-5
                text-[15px]
                leading-7
                text-muted-foreground
              "
            >
              {shortDescription}
            </p>

            <div className="mt-8 h-px bg-border" />

            <Link
              to={`/work/${slug}`}
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-foreground
                px-7
                py-4
                text-sm
                text-background
                transition-all
                duration-300
                transition-all
duration-300
hover:translate-y-[-2px]
hover:scale-[1.02]
              "
            >
              View Project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

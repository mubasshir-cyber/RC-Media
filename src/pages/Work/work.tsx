import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import p1 from "../../assets/project-1.jpg";
import p2 from "../../assets/project-2.jpg";
import p3 from "../../assets/project-3.jpg";

const projects = [
  {
    slug: "halcyon",
    image: p1,
    client: "Halcyon",
    title: "A quiet rebrand for a loud category.",
    description:
      "A refined visual identity and editorial campaign designed to elevate Halcyon's positioning in a crowded fashion market.",
    category: "Fashion · Editorial",
    year: "2026",
  },
  {
    slug: "lumen-skincare",
    image: p2,
    client: "Lumen Skincare",
    title: "Stillness, bottled. A launch in three acts.",
    description:
      "A cinematic product launch campaign spanning photography, video production and social-first content.",
    category: "Beauty · Campaign",
    year: "2025",
  },
  {
    slug: "nordhaus",
    image: p3,
    client: "Nordhaus",
    title: "Mapping a coastline the brand could call home.",
    description:
      "A destination storytelling project combining travel photography and documentary filmmaking.",
    category: "Hospitality · Film",
    year: "2025",
  },
];

export default function Projects() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32">
      {/* Hero */}
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <span className="eyebrow">Selected Work</span>

          <h1
            className="
              mt-6
              font-display
              text-[44px]
              font-medium
              leading-[0.92]
              tracking-tight
              md:text-[72px]
            "
          >
            Campaigns, content systems and stories
            <span className="italic text-accent-deep"> people remember.</span>
          </h1>

          <p
            className="
              mt-8
              max-w-2xl
              text-lg
              leading-8
              text-muted-foreground
            "
          >
            A curated collection of branding, photography, filmmaking and
            content campaigns crafted for ambitious businesses and modern
            brands.
          </p>
        </motion.div>

        <div className="mt-14 h-px bg-border" />
      </div>

      {/* Projects */}
      <div className="container-x mt-16">
        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
              className="
                grid
                gap-10
                lg:grid-cols-12
                lg:items-center
              "
            >
              {/* Image */}
              <div className="lg:col-span-8">
                <Link
                  to={`/work/${project.slug}`}
                  className="
                    group
                    block
                    overflow-hidden
                    rounded-[40px]
                    border
                    border-border
                  "
                >
                  <img
                    src={project.image}
                    alt={project.client}
                    className="
                      aspect-[16/10]
                      w-full
                      object-cover
                      transition-transform
                      duration-1000
                      ease-out
                      group-hover:scale-105
                    "
                  />
                </Link>
              </div>

              {/* Content */}
              <div className="lg:col-span-4">
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {project.client}
                </p>

                <h2
                  className="
                    mt-4
                    font-display
                    text-[34px]
                    leading-[0.95]
                    tracking-tight
                  "
                >
                  {project.title}
                </h2>

                <p
                  className="
                    mt-5
                    leading-7
                    text-muted-foreground
                  "
                >
                  {project.description}
                </p>

                <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>

                <Link
                  to={`/work/${project.slug}`}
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
                    hover:-translate-y-0.5
                    hover:scale-[1.02]
                  "
                >
                  View Case Study
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import workData from "../../../data/workData";
import { useEffect, useState } from "react";

export default function WorkDetails() {
  const { slug } = useParams();

  const project = workData.find((item) => item.slug === slug);

  const currentIndex = workData.findIndex(
    (item) => item.slug === project.slug
  );
  const nextProject = workData[(currentIndex + 1) % workData.length];
const [activeStep, setActiveStep] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setActiveStep((prev) => (prev + 1) % project.process.length);
  },100); // Change every 1.8s

  return () => clearInterval(interval);
}, [project.process.length]);

  if (!project) {
    return (
      <section className="container-x py-40 text-center">
        <h2 className="text-4xl font-display">
          Project not found.
        </h2>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden pb-24 pt-32">
      {/* HERO */}
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl"
        >
          <span className="eyebrow">{project.category} · {project.year}</span>
        <h1
          className="
            mt-6
            font-display
            text-[44px]
            font-medium
            leading-[0.9]
            tracking-tight
            md:text-[72px]
          "
        >
          {project.title}{" "}
          <span className="italic text-accent-deep">{project.highlight}</span>{" "}
          {project.suffix}
        </h1>

          <p
            className="
              mt-8
              max-w-7xl
              text-lg
              leading-8
              text-muted-foreground
            "
          >
            {project.subtitle}
          </p>
        </motion.div>
      </div>

      {/* HERO SPLIT: IMAGE + PROJECT DETAILS */}
      <div className="container-x mt-16">
        <div className="grid gap-6 md:grid-cols-[45%_55%]">
          {/* LEFT: Large lifestyle image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="
              overflow-hidden
              rounded-[40px]
              border
              border-border
            "
          >
            <img
              src={project.heroImage}
              alt={project.client}
              className="
                aspect-[4/5]
                h-full
                w-full
                object-cover
              "
            />
          </motion.div>

          {/* RIGHT: Project details */}
          <div
            className="
              flex
              flex-col
              justify-center
              rounded-[40px]
              border
              border-border
              p-10
              md:p-14
            "
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Client
                </p>
                <p className="mt-2 text-lg">{project.client}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Industry
                </p>
                <p className="mt-2 text-lg">{project.industry}</p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Services
                </p>
                <p className="mt-2 text-lg">
                  {project.services.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Revenue Generated
                </p>
                <p className="mt-2 text-lg">{project.revenue}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Timeline
                </p>
                <p className="mt-2 text-lg">{project.timeline}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STORY — SPLIT SCREEN */}
      <div className="container-x mt-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* LEFT: Story */}
          <div className="max-w-xl">
            <h2 className="font-display text-4xl">The Story</h2>

            {project.story.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "mt-8 text-lg italic leading-8 text-muted-foreground"
                    : "mt-6 leading-8 text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* RIGHT: Images — phone mockup / dashboard */}
          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="
                col-span-2
                overflow-hidden
                rounded-[32px]
                border
                border-border
              "
            >
              <img
                src={project.gallery[1]}
                alt="Ad creative preview"
                className="aspect-[16/10] w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="
                overflow-hidden
                rounded-[32px]
                border
                border-border
              "
            >
              <img
                src={project.gallery[2]}
                alt="Phone mockup"
                className="aspect-square w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="
                overflow-hidden
                rounded-[32px]
                border
                border-border
              "
            >
              <img
                src={project.gallery[0]}
                alt="Analytics dashboard"
                className="aspect-square w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* RESULTS NUMBERS */}
      <div className="container-x mt-28">
        <h2 className="font-display text-4xl">Results That Matter</h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {project.results.map((item) => (
            <div
              key={item.label}
              className="
      rounded-[28px]
      border
      border-border
      bg-background
      p-8
    "
            >
              <p className="font-display text-4xl md:text-5xl">
                {item.stat}
              </p>

              <p className="mt-3 text-sm uppercase tracking-[0.15em] text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>


      {/* PROCESS — HORIZONTAL TIMELINE */}
      
      <div className="container-x mt-28">
        <h2 className="font-display text-4xl">Our Process</h2>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
          {project.process.map((step, i, arr) => (
            <div key={step} className="flex flex-1 items-center">
                  <motion.div
      animate={{
        scale: activeStep === i ? 1.08 : 1,
      }}
      transition={{
        duration: 0.01,
        ease: "easeOut",
      }}
      className={`
        w-full
        min-h-[150px]
        rounded-[28px]
        border
        bg-background
        p-6
        text-center
        transition-all
        duration-450
        ${i <= activeStep
  ? "border-accent shadow-lg shadow-accent/15"
  : "border-border"
        }
      `}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {String(i + 1).padStart(2, "0")}
      </p>

      <p className="mt-3 font-medium">{step}</p>
    </motion.div>

              {i < arr.length - 1 && (
                <span
                  className="
              mx-2
              hidden
              shrink-0
              text-xl
              text-muted-foreground
              lg:block
            "
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      {nextProject && (
        <div className="container-x mt-32">
          <Link
            to={`/work/${nextProject.slug}`}
            className="
        group
        block
        overflow-hidden
        rounded-[40px]
        border
        border-border
        p-10
        transition-all
        duration-300
        hover:border-accent
      "
          >
            <span className="eyebrow">Next Project</span>

            <h3
              className="
          mt-4
          font-display
          text-4xl
          leading-none
        "
            >
              {nextProject.title}{" "}
          <span className="italic text-accent-deep">{nextProject.highlight}</span>{" "}
          {nextProject.suffix}
            </h3>

            <p className="mt-4 text-muted-foreground">
              {nextProject.client} →
            </p>
          </Link>
        </div>
      )}
    </section>
  );
}
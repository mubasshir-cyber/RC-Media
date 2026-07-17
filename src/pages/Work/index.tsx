import { motion } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../reveal";
import { ArrowLeft, ArrowRight } from "lucide-react";
// import p1 from "../../assets/project-1.jpg";
// import p2 from "../../assets/project-2.jpg";
// import p3 from "../../assets/project-3.jpg";
import workData from "../../../data/workData";

const projects = workData.map((item) => ({
  slug: item.slug,
  img: item.heroImage,
  n: item.revenue,
  client: item.client,
  title: item.title,
  shortDescription: item.subtitle,
  sector: item.industry,
  year: item.year,
}));

export function Work() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    console.log("NEXT");
    setCurrentIndex(prev => {
      console.log("next:", prev, "->", (prev + 1) % projects.length);
      return (prev + 1) % projects.length;
    });
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    console.log("PREV");
    setCurrentIndex(prev => {
      console.log("prev:", prev, "->", (prev - 1 + projects.length) % projects.length);
      return (prev - 1 + projects.length) % projects.length;
    });
    setProgress(0);
  }, []);
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  // useEffect(() => {
  //   if (isPaused) return;

  //   const intervalTime = 50; // 50ms ticks
  //   const totalDuration = 6000; // 6 seconds auto-slide
  //   const step = (intervalTime / totalDuration) * 100;

  //   const timer = setInterval(() => {
  //     setProgress((prev) => {
  //       if (prev >= 100) {
  //         nextSlide();
  //         return 0;
  //       }
  //       return prev + step;
  //     });
  //   }, intervalTime);

  //   return () => clearInterval(timer);
  // }, [isPaused, nextSlide]);

  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 50;
    const totalDuration = 6000;
    const step = (intervalTime / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => Math.min(prev + step, 100));
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);
  useEffect(() => {
    if (progress >= 100) {
      nextSlide();
    }
  }, [progress, nextSlide]);

  useEffect(() => {
    console.log(
      "Index:",
      currentIndex,
      "Project:",
      projects[currentIndex].client
    );
  }, [currentIndex]);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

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

      {/* Projects Slider Container */}
      <div
        className="mt-16 relative w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <motion.div
          className="flex flex-row w-full ltr"
          animate={{ x: `-${currentIndex * 100}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          {projects.map((project, idx) => {
            const isActive = idx === currentIndex;
            return (
              <motion.div
                key={project.slug}
                className="w-full shrink-0"
                animate={{
                  opacity: isActive ? 1 : 0.05,
                  scale: isActive ? 1 : 0.98,
                }}
                transition={{ duration: 0.6 }}
              >
                <Project {...project} isActive={isActive} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Slider Controls & Indicators */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mt-12 container-x">
        {/* Indicators */}
        <div className="flex flex-wrap gap-4 md:gap-6">
          {projects.map((project, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={project.slug}
                onClick={() => goToSlide(idx)}
                className="group flex flex-col gap-2 py-2 text-left focus:outline-none cursor-pointer"
              >
                <span className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ${isActive ? "text-foreground font-bold" : "text-muted-foreground group-hover:text-foreground"}`}>
                  {project.client}
                </span>
                <div className="h-[2px] w-24 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full bg-accent-deep transition-all duration-100 ease-out"
                    style={{
                      width: isActive ? `${progress}%` : "0%",
                      transition: isActive ? "none" : "width 0.3s ease",
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          <button
            onClick={prevSlide}
            className="
              group
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-border
              bg-background/80
              backdrop-blur-sm
              transition-all
              duration-300
              hover:bg-foreground
              hover:text-background
              hover:scale-105
              active:scale-95
              cursor-pointer
            "
            aria-label="Previous project"
          >
            <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>
          <button
            onClick={nextSlide}
            className="
              group
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-border
              bg-background/80
              backdrop-blur-sm
              transition-all
              duration-300
              hover:bg-foreground
              hover:text-background
              hover:scale-105
              active:scale-95
              cursor-pointer
            "
            aria-label="Next project"
          >
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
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

type ProjectProps = ProjectType & {
  isActive: boolean;
};

function Project({
  img,
  client,
  title,
  shortDescription,
  sector,
  year,
  slug,
  isActive,
}: ProjectProps) {
  return (
    <div className="container-x">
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
                <span className="font-display text-base">Logo</span>
              </div>
            </div>

            <motion.img
              src={img}
              alt={client}
              loading="lazy"
              animate={{
                scale: isActive ? 1.02 : 1.08,
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="
                aspect-[15/10]
                w-full
                object-cover
                transition-transform
                duration-700
                ease-out
                group-hover:scale-[1.05]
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

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../reveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ph1 from "@/assets/ph-1.jpg";
import ph2 from "@/assets/ph-2.jpg";
import ph3 from "@/assets/ph-3.jpg";
import ph4 from "@/assets/ph-1.jpg";
import ph5 from "@/assets/ph-2.jpg";
import ph6 from "@/assets/ph-3.jpg";
import vd1 from "@/assets/vd-1.jpg";
import vd2 from "@/assets/vd-2.jpg";
import vd3 from "@/assets/vd-3.jpg";
import vd4 from "@/assets/vd-1.jpg";
import vd5 from "@/assets/vd-2.jpg";
import vd6 from "@/assets/vd-3.jpg";
import sm1 from "@/assets/sm-1.jpg";
import sm2 from "@/assets/sm-2.jpg";
import sm3 from "@/assets/sm-3.jpg";
import sm4 from "@/assets/sm-1.jpg";
import sm5 from "@/assets/sm-2.jpg";
import sm6 from "@/assets/sm-3.jpg";
type WorkItem = {
  img: string;
  client: string;
  title: string;
  meta: string;
  tag: string;
  aspect: string;
};

type Category = {
  title: string;
  items: WorkItem[];
};

type Discipline = {
  id: string;
  n: string;
  label: string;
  sub: string;
  categories: Category[];
};

const disciplines: Discipline[] = [
  {
    id: "photo",
    n: "01",
    label: "Branding & Strategy",
    sub: " ",

    categories: [
      {
        title: "Strategy & Planning",
        items: [
          {
            img: ph1,
            client: "Forma Knitwear",
            title: "Quiet Cashmere — AW26 lookbook",
            meta: "Editorial · 84 frames",
            tag: "Fashion",
            aspect: "aspect-[4/5]",
          },
          {
            img: ph6,
            client: "Forma Knitwear",
            title: "Quiet Cashmere II",
            meta: "Editorial · 84 frames",
            tag: "Fashion",
            aspect: "aspect-[4/5]",
          },
        ],
      },

      {
        title: "Branding",
        items: [
          {
            img: ph3,
            client: "Maren Ceramics",
            title: "Stillwork — product story",
            meta: "Still life · 32 frames",
            tag: "Product",
            aspect: "aspect-[4/5]",
          },
          {
            img: ph4,
            client: "Kayko",
            title: "Spring Story — Product Collection",
            meta: "Product · 72 frames",
            tag: "Product",
            aspect: "aspect-[4/5]",
          },
        ],
      },

      {
        title: "Packaging Design",
        items: [
          {
            img: ph2,
            client: "Blue Bell Villa",
            title: "Winter Collection — Campaign",
            meta: "Editorial · 56 frames",
            tag: "Social",
            aspect: "aspect-[4/5]",
          },
          {
            img: ph5,
            client: "Praline Atelier",
            title: "Olive Hour — Capsule Story",
            meta: "Campaign · 42 frames",
            tag: "Social",
            aspect: "aspect-[4/5]",
          },
        ],
      },
    ],
  },

  {
    id: "video",
    n: "02",
    label: "Digital Marketing",
    sub: "Brand films, commercials and documentary work, end-to-end.",

    categories: [
      {
        title: "Web Development",
        items: [
          {
            img: vd1,
            client: "Continuum Coffee",
            title: "Slow Mornings — Brand Film",
            meta: "Film · 02:14",
            tag: "Brand Film",
            aspect: "aspect-video",
          },
          {
            img: vd4,
            client: "Blue Bell Villa",
            title: "Luxury Escape",
            meta: "Film · 01:45",
            tag: "Brand Film",
            aspect: "aspect-video",
          },
        ],
      },

      {
        title: "Performance Marketing",
        items: [
          {
            img: vd2,
            client: "Halcyon Outdoors",
            title: "Field Notes ed.04",
            meta: "Documentary · 06:48",
            tag: "Documentary",
            aspect: "aspect-video",
          },
          {
            img: vd5,
            client: "Kayko",
            title: "Behind The Brand",
            meta: "Documentary · 04:22",
            tag: "Documentary",
            aspect: "aspect-video",
          },
        ],
      },

      {
        title: "SEO",
        items: [
          {
            img: vd3,
            client: "Atelier 9 Motors",
            title: "Coast Run",
            meta: "Commercial · 00:60",
            tag: "Commercial",
            aspect: "aspect-video",
          },
          {
            img: vd6,
            client: "Real Haydrofit",
            title: "Performance Campaign",
            meta: "Commercial · 00:45",
            tag: "Commercial",
            aspect: "aspect-video",
          },
        ],
      },
    ],
  },

  {
    id: "social",
    n: "03",
    label: "Creative Production",
    sub: "Always-on content systems, paid creative and reels that travel.",

    categories: [
      {
        title: "Photoshoots",
        items: [
          {
            img: sm1,
            client: "Nordhaus Hotels",
            title: "Morning Ritual",
            meta: "Series · 48 posts",
            tag: "Content System",
            aspect: "aspect-[4/5]",
          },
          {
            img: sm4,
            client: "Blue Bell Villa",
            title: "Luxury Lifestyle Feed",
            meta: "Series · 32 posts",
            tag: "Content System",
            aspect: "aspect-[4/5]",
          },
        ],
      },

      {
        title: "Videoshoot",
        items: [
          {
            img: sm2,
            client: "Lumen Skincare",
            title: "Stillness — Reels Series",
            meta: "Reels · 12 episodes",
            tag: "Reels",
            aspect: "aspect-[4/5]",
          },
          {
            img: sm5,
            client: "Arahaa Candle",
            title: "Product Storytelling",
            meta: "Reels · 18 episodes",
            tag: "Reels",
            aspect: "aspect-[4/5]",
          },
        ],
      },

      {
        title: "Ad Film Production",
        items: [
          {
            img: sm3,
            client: "Studio Vale",
            title: "Creator Desk",
            meta: "Campaign · 90 days",
            tag: "Campaign",
            aspect: "aspect-[4/5]",
          },
          {
            img: sm6,
            client: "Trendy Things",
            title: "Summer Launch",
            meta: "Campaign · 60 days",
            tag: "Campaign",
            aspect: "aspect-[4/5]",
          },
        ],
      },
    ],
  },
];

export function Disciplines() {
  const [active, setActive] = useState("photo");
  // const [activeCategory, setActiveCategory] = useState(0);

  const current = disciplines.find((d) => d.id === active)!;

  // const selectedCategory = current.categories[activeCategory];

  return (
    <section id="disciplines" className="relative bg-surface py-12 md:py-16 lg:py-20">
      <div className="container-x">
        <div
          className="
    flex
    flex-col
    gap-10
    lg:flex-row
    lg:items-end
    lg:justify-between
  "
        >
          {/* Left Content */}
          <div className="max-w-xl">
            <span className="eyebrow text-[11px] tracking-[0.25em]">Selected Work</span>

            <Reveal
              as="h4"
              className="
    mt-3
    font-display
    text-[26px]
    sm:text-[32px]
    md:text-[42px]
    lg:text-[48px]
    font-medium
    leading-[0.95]
    tracking-tight
  "
            >
              Crafted for brands{" "}
              <span className="italic text-accent-deep">built to stand out.</span>
            </Reveal>

            <Reveal
              delay={0.1}
              className="
        mt-4
        max-w-xl
        text-[14px]
        leading-7
        sm:text-[14px]
        text-muted-foreground
      "
            >
              From editorial campaigns and commercial films to social-first content systems, every
              project is designed to tell stronger stories and measurable results.
            </Reveal>

            {/* Compact Stats */}
            <Reveal
              className="
    mt-6
    flex
    flex-wrap
    justify-center
    rounded-[24px]
    border
    border-border
    bg-background
    sm:inline-flex
    sm:rounded-full
  "
            >
              {[
                { value: "650+", label: "Projects" },
                { value: "75+", label: "Clients" },
                { value: "03+", label: "Years" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="
            flex items-center gap-3
            px-4 py-2
          "
                >
                  <div>
                    <p className="font-display text-[22px] leading-none">{item.value}</p>

                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>

                  {i !== 2 && <div className="ml-2 h-8 w-px bg-border" />}
                </div>
              ))}
            </Reveal>
          </div>

          {/* Tabs */}
          <Reveal delay={0.2} className="w-full lg:w-auto">
            <div
              className="
    flex
    w-full
    overflow-x-auto
    rounded-full
    border
    border-border
    bg-background
    p-1
    shadow-sm
    scrollbar-none
    lg:w-auto
  "
            >
              {disciplines.map((d) => {
                const on = active === d.id;

                return (
                  <button
                    key={d.id}
                    onClick={() => setActive(d.id)}
                    className={`
              relative
              min-w-[100px]
              sm:min-w-[130px]
              rounded-full
              px-5
              py-2.5
              text-[12px]
              font-medium
              transition-all
              duration-300
              ${on ? "text-background" : "text-foreground/70 hover:text-foreground"}
            `}
                  >
                    {on && (
                      <motion.span
                        layoutId="disc-pill"
                        className="absolute inset-0 rounded-full bg-foreground"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="relative flex items-center justify-center gap-2">
                      {/* <span
                        className={`text-[9px] ${on ? "text-background/60" : "text-muted-foreground"
                          }`}
                      >
                        {d.n}
                      </span> */}

                      <span>{d.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Active discipline panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="mt-16"
          >


            {/* Categories in One Row */}
            <div
              className="
    mt-10
    grid
    grid-cols-1
    gap-5
    md:gap-6
    lg:mt-16
    lg:grid-cols-3
    lg:gap-8
  "
            >

              {current.categories.map((category, idx) => (
                <div
                  key={category.title}
                  className="rounded-[28px] border border-border bg-background p-5"
                >
                  {/* Header */}
                  <div
                    className="mb-5 flex height-200px items-center justify-between"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-2 font-display text-[22px] font-medium">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex gap-2">
                      <button
                        className={`
                  prev-${idx}
                  flex h-9 w-9 items-center justify-center
                  rounded-full border border-border
                  transition-all duration-300
                  hover:bg-foreground hover:text-background
                `}
                      >
                        ←
                      </button>

                      <button
                        className={`
                  next-${idx}
                  flex h-9 w-9 items-center justify-center
                  rounded-full border border-border
                  transition-all duration-300
                  hover:bg-foreground hover:text-background
                `}
                      >
                        →
                      </button>
                    </div>
                  </div>

                  {/* Slider */}
                  <Swiper
                    modules={[Navigation, Autoplay]}
                    slidesPerView={1}
                    spaceBetween={20}
                    loop
                    speed={600}
                    navigation={{
                      prevEl: `.prev-${idx}`,
                      nextEl: `.next-${idx}`,
                    }}
                    autoplay={{
                      delay: 4000,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }}
                  >
                    {category.items.map((item, i) => (
                      <SwiperSlide key={i}>
                        <article className="group">
                          <div
                            className="relative height-200px overflow-hidden rounded-[22px]"
                          >
                            <img
                              src={item.img}
                              alt={item.title}
                              className="
  aspect-video
  w-full
  object-cover
  transition-transform
  duration-700
  ease-out
  group-hover:scale-105
"
                            />

                            <span
                              className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur"
                            >
                              {item.tag}
                            </span>
                          </div>

                          <div className="mt-5">
                            <p
                              className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                            >
                              {item.client}
                            </p>

                            <h3 className="mt-2 font-display text-[20px] font-medium leading-snug">
                              {item.title}
                            </h3>

                            <p className="mt-2 text-sm text-muted-foreground">{item.meta}</p>
                          </div>
                        </article>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-2 flex flex-col gap-1 border-t border-border pt-4 text-[12px] text-muted-foreground md:flex-row md:items-center md:justify-between">
              <span className="uppercase tracking-[0.25em]">{current.label} · Selected Work</span>

              <a
                href="#cta"
                className="flex w-full lg:w-auto items-center gap-2 text-foreground transition hover:text-accent-deep"
              >
                Brief us on a {current.label.toLowerCase()}
                <span>→</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

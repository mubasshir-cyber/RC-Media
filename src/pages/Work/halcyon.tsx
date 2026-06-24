import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import p1 from "../../assets/project-1.jpg";
import p2 from "../../assets/project-2.jpg";
import p3 from "../../assets/project-3.jpg";

export default function Halcyon() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32">
      {/* HERO */}
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <span className="eyebrow">
            Fashion · Editorial · 2026
          </span>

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
            A quiet rebrand for a
            <span className="italic text-accent-deep">
              {" "}
              loud category.
            </span>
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
            Halcyon approached us to redefine their visual identity and
            create a campaign system capable of elevating perception
            across editorial, social and commercial channels.
          </p>
        </motion.div>
      </div>

      {/* HERO IMAGE */}
      <div className="container-x mt-16">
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
            src={p1}
            alt="Halcyon Project"
            className="
              aspect-[16/9]
              w-full
              object-cover
            "
          />
        </motion.div>
      </div>

      {/* PROJECT META */}
      <div className="container-x mt-20">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Client
            </p>
            <p className="mt-2 text-lg">Halcyon</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Industry
            </p>
            <p className="mt-2 text-lg">Fashion</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Year
            </p>
            <p className="mt-2 text-lg">2026</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </p>
            <p className="mt-2 text-lg">
              Direction, Photography, Film
            </p>
          </div>
        </div>
      </div>

      {/* STORY */}
      <div className="container-x mt-28">
        <div className="max-w-4xl">
          <h2 className="font-display text-4xl">
            Project Overview
          </h2>

          <p className="mt-8 leading-8 text-muted-foreground">
            The challenge was to reposition Halcyon within a crowded
            marketplace while preserving the authenticity that made
            the brand recognizable. Through a combination of strategic
            storytelling, editorial photography and cinematic content,
            we created a system that could scale across every customer
            touchpoint.
          </p>

          <p className="mt-6 leading-8 text-muted-foreground">
            The resulting campaign delivered a refined visual language,
            premium positioning and a content framework capable of
            supporting future launches and seasonal collections.
          </p>
        </div>
      </div>

      {/* GALLERY */}
      <div className="container-x mt-28">
        <div className="grid gap-6 md:grid-cols-2">
          {[p1, p2, p3, p1].map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="
                overflow-hidden
                rounded-[32px]
                border
                border-border
              "
            >
              <img
                src={image}
                alt=""
                className="
                  aspect-[4/3]
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-105
                "
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div className="container-x mt-28">
        <h2 className="font-display text-4xl">
          Services Provided
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Creative Direction",
            "Photography",
            "Film Production",
            "Content Strategy",
          ].map((service) => (
            <div
              key={service}
              className="
                rounded-[28px]
                border
                border-border
                bg-background
                p-6
              "
            >
              <p className="font-medium">{service}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NEXT PROJECT */}
      <div className="container-x mt-32">
        <Link
          to="/work/lumen-skincare"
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
            hover:border-accent-deep
          "
        >
          <span className="eyebrow">
            Next Project
          </span>

          <h3
            className="
              mt-4
              font-display
              text-4xl
              leading-none
            "
          >
            Stillness, bottled.
          </h3>

          <p className="mt-4 text-muted-foreground">
            Lumen Skincare →
          </p>
        </Link>
      </div>
    </section>
  );
};

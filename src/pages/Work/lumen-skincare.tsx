import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import p1 from "../../assets/project-2.jpg";
import p2 from "../../assets/project-1.jpg";
import p3 from "../../assets/project-3.jpg";

export default function LumenSkincare() {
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
          <span className="eyebrow">Beauty · Campaign · 2025</span>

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
            Stillness,
            <span className="italic text-accent-deep"> bottled.</span>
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
            A multi-channel launch campaign designed to introduce Lumen Skincare
            through cinematic storytelling, elevated product photography and
            performance-focused content.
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
            alt="Lumen Skincare Campaign"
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
            <p className="mt-2 text-lg">Lumen Skincare</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Industry
            </p>
            <p className="mt-2 text-lg">Beauty & Wellness</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Year
            </p>
            <p className="mt-2 text-lg">2025</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </p>
            <p className="mt-2 text-lg">Campaign, Content, Paid Media</p>
          </div>
        </div>
      </div>

      {/* STORY */}
      <div className="container-x mt-28">
        <div className="max-w-4xl">
          <h2 className="font-display text-4xl">Campaign Overview</h2>

          <p className="mt-8 leading-8 text-muted-foreground">
            Lumen Skincare launched with a vision of creating minimalist
            skincare products inspired by calm rituals and everyday wellness.
            The challenge was to introduce the brand in a highly competitive
            market while maintaining an authentic, premium presence.
          </p>

          <p className="mt-6 leading-8 text-muted-foreground">
            Through a three-phase campaign spanning launch content, social
            storytelling and paid distribution, we developed a visual narrative
            that communicated trust, simplicity and modern luxury.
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
        <h2 className="font-display text-4xl">Services Provided</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Campaign Strategy",
            "Product Photography",
            "Video Production",
            "Paid Advertising",
          ].map((service) => (
            <div
              key={service}
              className="
                rounded-[28px]
                border
                border-border
                bg-background
                p-6
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >
              <p className="font-medium">{service}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RESULTS */}
      <div className="container-x mt-28">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { value: "3.2M", label: "Campaign Views" },
            { value: "+340%", label: "Engagement Growth" },
            { value: "+120%", label: "Brand Reach" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="
                rounded-[32px]
                border
                border-border
                p-8
              "
            >
              <p className="font-display text-5xl">{stat.value}</p>

              <p className="mt-3 text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NEXT PROJECT */}
      <div className="container-x mt-32">
        <Link
          to="/work/nordhaus"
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
          <span className="eyebrow">Next Project</span>

          <h3
            className="
              mt-4
              font-display
              text-4xl
              leading-none
            "
          >
            Mapping a coastline the brand could call home.
          </h3>

          <p className="mt-4 text-muted-foreground">Nordhaus →</p>
        </Link>
      </div>
    </section>
  );
}

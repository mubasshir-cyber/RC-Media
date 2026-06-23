import { Reveal } from "../reveal";
import shoot from "../../assets/story-shoot.jpg";
import p1 from "../../assets/project-1.jpg";

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-28 md:py-40">
  {/* Background Glow */}
  <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

  <div className="container-x relative">
    <div className="grid items-center gap-8 lg:gap-10 md:grid-cols-12 md:gap-10">
      {/* Content */}
      <div className="md:col-span-5">
        <span className="eyebrow">Our Story</span>

        <Reveal
          as="h2"
          className="mt-6 text-balance font-display text-[34px] font-medium leading-[1.05] tracking-tight md:text-[52px]"
        >
          Stories that move people.
          <br />
          <span className="italic text-accent-deep">
            Content that moves brands.
          </span>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-8 max-w-lg text-[15px] md:text-base leading-8 text-muted-foreground"
        >
          We help ambitious brands turn attention into trust and trust into
          growth. From strategy and production to content and campaigns,
          we craft stories that connect with people and create measurable
          business impact.
        </Reveal>

        {/* Stats */}
        <Reveal
          delay={0.2}
          className="mt-8 grid grid-cols-2 gap-3"
        >
          {[
            { k: "650+", v: "Films Delivered" },
            { k: "75+", v: "Brand Partners" },
            { k: "03+", v: "Years Building" },
            { k: "05+", v: "Countries Served" },
          ].map((s) => (
            <div
              key={s.v}
              className="
                rounded-2xl
                border
                border-border
                bg-background/60
                p-4
                backdrop-blur-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              <p className="font-display text-3xl md:text-[34px] tracking-tight">
                {s.k}
              </p>

              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {s.v}
              </p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Images */}
      <div className="md:col-span-7">
        <div className="relative grid grid-cols-6 gap-5">
          {/* Main Image */}
          <Reveal className="col-span-4">
            <div className="relative overflow-hidden rounded-[32px]">
              <img
                src={shoot}
                alt="Production Shoot"
                loading="lazy"
                width={1280}
                height={896}
                className="h-[520px] w-full object-cover"
              />

              {/* Floating Experience Badge */}
              <div
                className="
                  absolute
                  left-6
                  bottom-6
                  rounded-2xl
                  bg-white/90
                  px-4
                  py-3
                  backdrop-blur
                  shadow-xl
                "
              >
                <p className="text-xl font-semibold">03+</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Years Experience
                </p>
              </div>
            </div>
          </Reveal>

          {/* Secondary Column */}
          <Reveal
            delay={0.15}
            className="col-span-2 self-center"
          >
            <img
              src={p1}
              alt="Editorial"
              loading="lazy"
              width={1280}
              height={1600}
              className="aspect-[3/4] w-full rounded-[28px] object-cover"
            />

            {/* Testimonial Card */}
            <div
              className="
                mt-3
                rounded-3xl
                border
                border-border
                bg-surface
                p-5
                shadow-sm
              "
            >
              <p className="text-sm leading-relaxed">
                “RC Media didn't just create content.
                They helped us build a brand people remember.”
              </p>

              <div className="mt-5">
                <p className="font-medium">Founder</p>
                <p className="text-xs text-muted-foreground">
                  Real Haydrofit
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}

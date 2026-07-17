import { Reveal } from "../reveal";
import p1 from "../../assets/person-1.jpg";
import p2 from "../../assets/person-2.jpg";
import p3 from "../../assets/person-3.jpg";

const items = [
  {
    q: "Aevum doesn't pitch — they listen, then they direct. The film they delivered shifted how our investors talked about us.",
    n: "Idris Vale",
    r: "CEO · Nordhaus",
    img: p1,
  },
  {
    q: "It's the only studio that's made our brand feel like a magazine and a movie at the same time.",
    n: "Maya Okafor",
    r: "Founder · Lumen",
    img: p2,
  },
  {
    q: "Calm, exacting, fast where it matters. Six campaigns in, we still treat them as part of the team.",
    n: "Theo Marchetti",
    r: "CMO · Halcyon",
    img: p3,
  },
  {
    q: "Aevum doesn't pitch — they listen, then they direct. The film they delivered shifted how our investors talked about us.",
    n: "Idris Vale",
    r: "CEO · Nordhaus",
    img: p1,
  },
  {
    q: "It's the only studio that's made our brand feel like a magazine and a movie at the same time.",
    n: "Maya Okafor",
    r: "Founder · Lumen",
    img: p2,
  },
  {
    q: "Calm, exacting, fast where it matters. Six campaigns in, we still treat them as part of the team.",
    n: "Theo Marchetti",
    r: "CMO · Halcyon",
    img: p3,
  },
  {
    q: "Aevum doesn't pitch — they listen, then they direct. The film they delivered shifted how our investors talked about us.",
    n: "Idris Vale",
    r: "CEO · Nordhaus",
    img: p1,
  },
  {
    q: "It's the only studio that's made our brand feel like a magazine and a movie at the same time.",
    n: "Maya Okafor",
    r: "Founder · Lumen",
    img: p2,
  },
  {
    q: "Calm, exacting, fast where it matters. Six campaigns in, we still treat them as part of the team.",
    n: "Theo Marchetti",
    r: "CMO · Halcyon",
    img: p3,
  },
  {
    q: "Aevum doesn't pitch — they listen, then they direct. The film they delivered shifted how our investors talked about us.",
    n: "Idris Vale",
    r: "CEO · Nordhaus",
    img: p1,
  },
  {
    q: "It's the only studio that's made our brand feel like a magazine and a movie at the same time.",
    n: "Maya Okafor",
    r: "Founder · Lumen",
    img: p2,
  },
  {
    q: "Calm, exacting, fast where it matters. Six campaigns in, we still treat them as part of the team.",
    n: "Theo Marchetti",
    r: "CMO · Halcyon",
    img: p3,
  },
  {
    q: "Aevum doesn't pitch — they listen, then they direct. The film they delivered shifted how our investors talked about us.",
    n: "Idris Vale",
    r: "CEO · Nordhaus",
    img: p1,
  },
  {
    q: "It's the only studio that's made our brand feel like a magazine and a movie at the same time.",
    n: "Maya Okafor",
    r: "Founder · Lumen",
    img: p2,
  },
  {
    q: "Calm, exacting, fast where it matters. Six campaigns in, we still treat them as part of the team.",
    n: "Theo Marchetti",
    r: "CMO · Halcyon",
    img: p3,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-16 md:py-20">
      <div className="container-x">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="eyebrow">Client Testimonials</span>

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
    "
          >
            Trusted by brands who expect <span className="italic text-accent-deep">more.</span>
          </Reveal>

          <Reveal
            delay={0.1}
            className="
      mt-4
      max-w-xl
      text-[15px]
      leading-7
      text-muted-foreground
    "
          >
            Partnerships built on trust, execution and measurable results — straight from the
            founders and teams we've worked alongside.
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.15}>
            <div
              className="
        mt-6
        inline-flex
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
                { value: "92%", label: "Retention" },
                { value: "650+", label: "Deliverables" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="
            flex items-center
            gap-3
            px-5
            py-3
          "
                >
                  <div>
                    <p className="font-display text-[24px] leading-none">{item.value}</p>

                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>

                  {i !== 2 && <div className="ml-2 h-8 w-px bg-border" />}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Testimonials */}
        <div className="mt-12 overflow-hidden">
          <div className="testimonial-marquee flex w-max gap-5">
            {[...items, ...items, ...items].map((t, i) => (
              <article
                key={i}
                className="
          w-[340px]
          shrink-0
          rounded-[24px]
          border
          border-border/60
          bg-background
          p-6
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-lg
        "
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div
                    className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-accent/10
            "
                  >
                    <svg width="18" height="15" viewBox="0 0 22 18" className="text-accent-deep">
                      <path
                        fill="currentColor"
                        d="M0 18V10C0 4.5 3.5 1 9 0v3C5.5 4 4 6 4 9h5v9H0Zm13 0V10C13 4.5 16.5 1 22 0v3c-3.5 1-5 3-5 6h5v9H13Z"
                      />
                    </svg>
                  </div>

                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Testimonial
                  </span>
                </div>

                {/* Quote */}
                <p
                  className="
            mt-5
            line-clamp-5
            text-[18px]
            leading-[1.6]
            text-foreground/90
          "
                >
                  {t.q}
                </p>

                {/* Footer */}
                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    <img src={t.img} alt={t.n} className="h-11 w-11 rounded-full object-cover" />

                    <div>
                      <p className="text-[14px] font-medium">{t.n}</p>

                      <p className="text-[12px] text-muted-foreground">{t.r}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

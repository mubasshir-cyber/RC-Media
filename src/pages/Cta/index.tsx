import hero from "../../assets/hero-bg.jpg";
import { useState } from "react";

export function Cta() {
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);

    const url = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

    const formBody = new URLSearchParams({
      NAME: formData.name,
      EMAIL: formData.email,
      PHONE: formData.phone,
      COMPANY: formData.company,
      DESCRIPTION: formData.message,
    });

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formBody,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });

        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="cta" className="relative overflow-hidden py-20 lg:py-24">
      <img
        src={hero}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
      />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-background/90" />

      <div className="container-x">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-5xl text-center">
          <span className="eyebrow mx-auto">Let's Begin</span>

          <h2
            className="
    mx-auto
    mt-4
    max-w-4xl
    text-balance
    font-display
    text-[42px]
    font-medium
    leading-[0.92]
    tracking-tight
    md:text-[58px]
    lg:text-[72px]
  "
          >
            Ready to build a brand people{" "}
            <span className="italic text-accent-deep">remember?</span>
          </h2>

          <h5
            className="
    mx-auto
    mt-5
    max-w-2xl
    text-center
    text-[16px]
    leading-7
    text-muted-foreground
  "
          >
            Tell us about your project and we'll get back within two business
            days with the next steps.
          </h5>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="
                rounded-[28px]
                border
                border-border
                bg-background
                p-6
                lg:p-8
              "
            >
              {submitted && (
                <div
                  className="
      mb-6
      rounded-xl
      border
      border-green-200
      bg-green-50
      px-4
      py-4
      text-sm
      text-green-700
      animate-in
      fade-in
      slide-in-from-top-2
      duration-500
    "
                >
                  <div className="font-medium">
                    ✓ Inquiry submitted successfully
                  </div>

                  <div className="mt-1 text-green-600">
                    Thank you for reaching out. We'll review your project
                    details and get back to you within 2 business days.
                  </div>
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-accent-deep"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-accent-deep"
                />
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-accent-deep"
                />

                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-accent-deep"
                />
              </div>

              <textarea
                rows={6}
                name="description"
                required
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="
    mt-5
    w-full
    rounded-xl
    border
    border-border
    bg-transparent
    px-4
    py-3
    outline-none
    focus:border-accent-deep
  "
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="
    mt-6
    inline-flex
    items-center
    justify-center
    gap-3
    rounded-full
    bg-foreground
    px-6
    py-3.5
    text-sm
    text-background
    transition-all
    duration-300
    hover:scale-105
    hover:opacity-90
    active:scale-95
    disabled:cursor-not-allowed
    disabled:opacity-70
  "
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        opacity="0.25"
                      />
                      <path
                        d="M22 12a10 10 0 00-10-10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                    </svg>
                    Sending...
                  </>
                ) : submitted ? (
                  "✓ Sent Successfully"
                ) : (
                  "Send Inquiry →"
                )}
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="lg:col-span-5">
            <div
              className="
                h-full
                overflow-hidden
                rounded-[28px]
                border
                border-border
                bg-background
              "
            >
              <iframe
                title="RC Media Studio Location"
                src="https://maps.google.com/maps?q=ReCreative%20Studio%20Room%20No%2020%20Prince%20Park%20PMGP%20Colony%20B%20Wing%20near%20Maharashtra%20Nature%20Park%20Sion%20Dharavi%20Mumbai%20400017&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-[320px] w-full border-0"
                loading="lazy"
              />

              <div className="p-6">
                <h3 className="font-display text-xl">ReCreative Studio</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Room No - 20, Prince Park
                  <br />
                  PMGP Colony, B-Wing
                  <br />
                  Near Maharashtra Nature Park
                  <br />
                  Sion Dharavi
                  <br />
                  Mumbai, Maharashtra 400017
                </p>

                <div className="mt-6 space-y-2">
                  <p className="text-sm">business.rcmedia@gmail.com</p>

                  <p className="text-sm">+91 97693 32158</p>
                </div>

                <a
                  href="https://maps.google.com/?q=Room+No+20+Prince+Park+PMGP+Colony+B+Wing+Sion+Dharavi+Mumbai+400017"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    mt-6
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-medium
                  "
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CTABanner from "@/components/sections/CTABanner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { testimonials } from "@/data/testimonials";

const featuredIds = [1, 8, 12, 16];

const TestimonialsPage = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(pageRef, { once: true, margin: "-80px" });
  const featuredTestimonials = testimonials.filter((item) => featuredIds.includes(item.id));

  return (
    <PageLayout>
      <HeroBanner pageTitle="Testimonials" subtitle="Voices from the ground, carried by people who stood their ground for animals." />

      <section
        ref={pageRef}
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.18) 48%, hsl(var(--hero-warm-white)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.55) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-[30rem] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
        />

        <div className="container-page px-6 py-16 md:px-8 md:py-24 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-start mb-12">
              <div
                className="rounded-[28px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.86)",
                  borderColor: "hsl(var(--hero-leaf) / 0.16)",
                  boxShadow: "0 26px 70px -42px hsl(var(--hero-forest) / 0.45)",
                }}
              >
                <p
                  className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
                  style={{ color: "hsl(var(--hero-leaf))" }}
                >
                  Community Voices
                </p>
                <h2
                  className="font-hero-heading text-4xl md:text-[3.6rem] leading-[0.98] mb-6"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  A living archive
                  <br />
                  of courage,
                  <br />
                  care, and
                  <br />
                  collective action.
                </h2>
                <p
                  className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] max-w-xl"
                  style={{ color: "hsl(var(--hero-forest) / 0.76)" }}
                >
                  These are not generic endorsements. They are field notes from feeders,
                  residents, and community members who called for help, stood through
                  harassment, pursued legal action, and found support through Sahavarthin.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="grid grid-cols-1 gap-5"
              >
                <div
                  className="rounded-[28px] border p-5"
                  style={{
                    backgroundColor: "hsl(var(--hero-warm-white) / 0.88)",
                    borderColor: "hsl(var(--hero-leaf) / 0.16)",
                    boxShadow: "0 26px 70px -42px hsl(var(--hero-forest) / 0.45)",
                  }}
                >
                  <AspectRatio ratio={16 / 10}>
                    <div
                      className="h-full w-full rounded-[22px] border flex flex-col items-center justify-center px-6 text-center"
                      style={{
                        background:
                          "linear-gradient(145deg, hsl(var(--hero-sand) / 0.68), hsl(var(--hero-warm-white)))",
                        borderColor: "hsl(var(--hero-leaf) / 0.15)",
                        color: "hsl(var(--hero-forest) / 0.72)",
                      }}
                      role="img"
                      aria-label="Placeholder for testimonial photography"
                    >
                      <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3">
                        Image Placeholder
                      </span>
                      <span className="font-hero-heading text-3xl leading-tight max-w-[14rem]">
                        Add community or fieldwork photography here
                      </span>
                    </div>
                  </AspectRatio>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 mb-16">
              <div
                className="rounded-[30px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 30px 80px -45px hsl(var(--hero-forest) / 0.6)",
                }}
              >
                <AspectRatio ratio={16 / 11}>
                  <div
                    className="h-full w-full rounded-[22px] border flex flex-col items-center justify-center px-6 text-center"
                    style={{
                      background:
                        "linear-gradient(145deg, hsl(var(--hero-sand) / 0.72), hsl(var(--hero-warm-white)))",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      color: "hsl(var(--hero-forest) / 0.72)",
                    }}
                    role="img"
                    aria-label="Placeholder for featured testimonial image"
                  >
                    <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3">
                      Featured Image Placeholder
                    </span>
                    <span className="font-hero-heading text-4xl leading-tight max-w-[18rem]">
                      Add a signature community moment here
                    </span>
                  </div>
                </AspectRatio>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {featuredTestimonials.slice(0, 3).map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
                    className="rounded-[24px] border p-5"
                    style={{
                      backgroundColor:
                        index === 1
                          ? "hsl(var(--hero-sand) / 0.28)"
                          : "hsl(var(--hero-warm-white) / 0.88)",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                    }}
                  >
                    <p
                      className="font-hero-body text-[15px] leading-[1.75] line-clamp-5 mb-4"
                      style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                    >
                      {item.quote}
                    </p>
                    <p
                      className="font-hero-body text-xs uppercase tracking-[0.22em]"
                      style={{ color: "hsl(var(--hero-forest) / 0.56)" }}
                    >
                      {item.byline}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mb-16"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p
                    className="font-hero-body text-xs uppercase tracking-[0.32em] mb-2"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Testimony Wall
                  </p>
                  <h3
                    className="font-hero-heading text-3xl md:text-[2.6rem] leading-[1.05]"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    A field mosaic of lived support
                  </h3>
                </div>
              </div>

              <div className="columns-1 md:columns-2 xl:columns-3 gap-5 [column-fill:_balance]">
                {testimonials.map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.04 * Math.min(index, 8) }}
                    className="mb-5 break-inside-avoid rounded-[24px] border p-5"
                    style={{
                      backgroundColor:
                        index % 4 === 0
                          ? "hsl(var(--hero-sand) / 0.32)"
                          : index % 4 === 1
                            ? "hsl(var(--hero-warm-white) / 0.92)"
                            : index % 4 === 2
                              ? "hsl(var(--hero-warm-white) / 0.86)"
                              : "hsl(var(--hero-sand) / 0.18)",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      boxShadow: "0 14px 34px -28px hsl(var(--hero-forest) / 0.32)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className="font-hero-heading text-3xl leading-none"
                        style={{ color: "hsl(var(--hero-saffron))" }}
                      >
                        {String(item.id).padStart(2, "0")}
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.24em]"
                        style={{
                          borderColor: "hsl(var(--hero-leaf) / 0.16)",
                          color: "hsl(var(--hero-forest) / 0.56)",
                        }}
                      >
                        {item.location}
                      </span>
                    </div>
                    <p
                      className="font-hero-body text-[15px] leading-[1.75] mb-4"
                      style={{ color: "hsl(var(--hero-forest) / 0.82)" }}
                    >
                      {item.quote}
                    </p>
                    <p
                      className="font-hero-body text-xs uppercase tracking-[0.2em]"
                      style={{ color: "hsl(var(--hero-forest) / 0.58)" }}
                    >
                      {item.byline}
                    </p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        id="testimonials-cta"
        title="Stand With Communities That Stand For Animals"
        buttonLabel="Partner With Us"
        buttonHref="/get-involved/partner"
      />
    </PageLayout>
  );
};

export default TestimonialsPage;

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CTABanner from "@/components/sections/CTABanner";

const objectives = [
  {
    title: "Protect the core",
    description: "Empower animal caretakers",
  },
  {
    title: "Strengthen basic support",
    description: "Provide last mile medical support for animals",
  },
  {
    title: "Be their voice in competent forums",
    description: "Raise issues with government agencies, fight legal battles for animals",
  },
  {
    title: "Get them their rightful benefits",
    description: "Partner with government bodies to implement animal programs",
  },
  {
    title: "Advocate coexistence",
    description:
      "Innovate and impart education about bio-diversity and how we can coexist through thought leadership, conscious sustainable lifestyle changes - biodiversity focused urban planning.",
  },
];

const sideNotes = [
  "Five goals anchor every activity.",
  "Execution is phased for clarity and documentation.",
  "The next decade focuses on socio-environmental responsibility.",
];

const AboutTeam = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="About Us" subtitle="How We Do It" />

      <section
        ref={contentRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "#FBF8F2" }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-52"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
          }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
            <aside className="lg:sticky lg:top-24 h-fit">
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="rounded-[22px] border p-6 md:p-8 lg:p-10"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.86)",
                  borderColor: "hsl(var(--hero-leaf) / 0.16)",
                  boxShadow: "0 18px 46px -32px hsl(var(--hero-forest) / 0.45)",
                }}
              >
                <p
                  className="font-hero-heading text-3xl leading-[1.04] mb-5"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  How We
                  <br />
                  Do It
                </p>
                <div
                  className="w-14 h-px mb-5"
                  style={{ backgroundColor: "hsl(var(--hero-saffron) / 0.45)" }}
                />
                <div className="space-y-3">
                  {sideNotes.map((note) => (
                    <div
                      key={note}
                      className="rounded-[16px] px-4 py-3 text-sm leading-relaxed"
                      style={{
                        backgroundColor: "hsl(var(--hero-sand) / 0.32)",
                        color: "hsl(var(--hero-forest) / 0.72)",
                      }}
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </motion.div>
            </aside>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="rounded-[24px] border p-6 md:p-8 lg:p-10"
              style={{
                backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
                borderColor: "hsl(var(--hero-leaf) / 0.15)",
                boxShadow: "0 20px 58px -36px hsl(var(--hero-forest) / 0.42)",
              }}
            >
              <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start mb-10">
                <div className="space-y-6">
                  <div>
                    <p
                      className="font-hero-body text-xs uppercase tracking-[0.28em] mb-4"
                      style={{ color: "hsl(var(--hero-leaf))" }}
                    >
                      How We Do It
                    </p>
                    <h2
                      className="font-hero-heading text-3xl md:text-4xl leading-[1.15] max-w-2xl"
                      style={{ color: "hsl(var(--hero-forest))" }}
                    >
                      A five-goal structure that brings clarity, phased execution, and accountability to every action.
                    </h2>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.08 }}
                  >
                    <p
                      className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] font-light"
                      style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                    >
                      Sahavarthin’s operations have been broadly divided under 5 key goals / objectives. All our activities are designed, planned and executed through these objectives only. This is to ensure clarity in our actions and a set path that is divided by phases for simplifying our project execution and documentation.
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  whileHover={{ y: -4 }}
                  className="rounded-[22px] border overflow-hidden"
                  style={{ borderColor: "hsl(var(--hero-leaf) / 0.18)" }}
                >
                  <AspectRatio ratio={4 / 5}>
                    <div
                      className="h-full w-full flex flex-col items-center justify-center text-center px-6"
                      style={{
                        background:
                          "linear-gradient(150deg, hsl(var(--hero-sand) / 0.74), hsl(var(--hero-warm-white)))",
                        color: "hsl(var(--hero-forest) / 0.72)",
                      }}
                      role="img"
                      aria-label="Placeholder for How We Do It image"
                    >
                      <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3">
                        Image Placeholder
                      </span>
                      <span className="font-hero-heading text-2xl leading-tight max-w-[12rem]">
                        Add a fieldwork, planning, or community visual here
                      </span>
                    </div>
                  </AspectRatio>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="rounded-[22px] border p-6 md:p-8 mb-10"
                style={{
                  background:
                    "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, hsl(var(--hero-warm-white)) 100%)",
                  borderColor: "hsl(var(--hero-leaf) / 0.15)",
                }}
              >
                <p
                  className="font-hero-heading text-2xl md:text-[2.1rem] mb-6"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Our goals / objectives:
                </p>
                <div className="space-y-5">
                  {objectives.map((objective, index) => (
                    <div
                      key={objective.title}
                      className="grid grid-cols-[36px_minmax(0,1fr)] md:grid-cols-[56px_minmax(0,1fr)] gap-4 items-start"
                    >
                      <span
                        className="font-hero-heading text-2xl md:text-3xl leading-none pt-1"
                        style={{ color: "hsl(var(--hero-forest))" }}
                      >
                        {index + 1}.
                      </span>
                      <p
                        className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                        style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                      >
                        <strong style={{ color: "hsl(var(--hero-forest))" }}>{objective.title}:</strong> {objective.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="rounded-[20px] border px-6 py-6 md:px-8 md:py-7"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--hero-sand) / 0.28), hsl(var(--hero-warm-white)))",
                  borderColor: "hsl(var(--hero-saffron) / 0.18)",
                }}
              >
                <p
                  className="font-hero-heading text-2xl md:text-[2rem] leading-[1.35] font-semibold"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Individual socio-environmental responsibility shift will be our key focus for the next decade.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner
        id="about-how-cta"
        title="Work With Our Goals"
        buttonLabel="Explore Our Work"
        buttonHref="/our-work/empower-caretakers"
      />
    </PageLayout>
  );
};

export default AboutTeam;

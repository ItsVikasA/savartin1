import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CTABanner from "@/components/sections/CTABanner";

const fiveFreedoms = [
  "Freedom from hunger, thirst and malnutrition;",
  "Freedom from fear and distress;",
  "Freedom from physical and thermal discomfort;",
  "Freedom from pain, injury and disease; and",
  "Freedom to express normal patterns of behaviour”",
];

const coreValues = [
  {
    title: "Stay Neutral",
    description:
      "All living beings including humans matter to us. It is our promise that all our solutions will include balance and safety for all living beings instead of taking sides.",
  },
  {
    title: "Stay Consistent",
    description:
      "Our effort will always be towards being an organization that is invested in being consistent contributor to the society through solutions and programs that are strictly aligned to our goals and our mission at all times.",
  },
  {
    title: "Stay Relevant",
    description:
      "To revisit our projects, though processes, belief systems from time to time to ensure all our actions are relevant to the reality we live in and that our solutions are making a tangible & measurable impact.",
  },
  {
    title: "Compassion our religion",
    description:
      "That all our decisions, projects are surrounded towards building a compassionate world that works for all species.",
  },
];

const sideNotes = [
  "Thought leadership with practical action.",
  "From reactive systems to proactive coexistence.",
  "Compassion, legality, and community ownership.",
];

const AboutVision = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="About Us" subtitle="What Are We" />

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
                  What Are
                  <br />
                  We
                </p>
                <p
                  className="font-hero-body text-sm leading-relaxed mb-5"
                  style={{ color: "hsl(var(--hero-forest) / 0.65)" }}
                >
                  Vision, Mission,
                  <br />
                  Core Values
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
                <div className="space-y-8">
                  <div>
                    <p
                      className="font-hero-body text-xs uppercase tracking-[0.28em] mb-4"
                      style={{ color: "hsl(var(--hero-leaf))" }}
                    >
                      What Are We
                    </p>
                    <h2
                      className="font-hero-heading text-3xl md:text-4xl leading-[1.15] max-w-2xl"
                      style={{ color: "hsl(var(--hero-forest))" }}
                    >
                      A framework for social re-engineering, proactive coexistence, and compassion in practice.
                    </h2>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="px-0 py-0"
                  >
                    <p
                      className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] font-light"
                      style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                    >
                      <strong style={{ color: "hsl(var(--hero-forest))" }}>Vision:</strong> Social re-engineering through thought leadership & innovative solutions to old problems. We want to redefine activism by pushing the onus, ability & power to “act & preserve eco-system” from few non-profit organizations to every citizen of the country. At the same time, encourage responsible & compassionate living by human beings to reduce reckless destruction of nature & climate change impact through INDIVIDUAL as well as COMMUNITY OWNERSHIP. Inculcate the UBUNTU philosophy of "I am because we are," in terms of respecting the contributions & existence of all species in our eco-system and not make our lives human centric only.
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  whileHover={{ y: -4 }}
                  className="rounded-[16px] overflow-hidden"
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
                      aria-label="Placeholder for What Are We image"
                    >
                      <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3">
                        Image Placeholder
                      </span>
                      <span className="font-hero-heading text-2xl leading-tight max-w-[12rem]">
                        Add a leadership, community, or ecosystem visual here
                      </span>
                    </div>
                  </AspectRatio>
                </motion.div>
              </div>

              <div className="space-y-8 mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.14 }}
                  className="space-y-6"
                >
                  <p
                    className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] font-light"
                    style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                  >
                    <strong style={{ color: "hsl(var(--hero-forest))" }}>Mission:</strong> Move the society from “REACTIVE” to “PROACTIVE” mode to make coexistence a way of life & create an environment where animals are no more a commodity or nuisance, where society acknowledges the intrinsic value all organisms beyond humans, bring to our lives. It is our responsibility to protect their habitats so that future generations can experience the beauty of nature & its diverse ecosystems.
                  </p>

                  <p
                    className="font-hero-heading text-2xl md:text-[2rem] leading-[1.35] font-semibold"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    Make our country acknowledge all organisms including trees as a LEGAL ENTITY and not keep HUMAN SAFETY on top at the cost of nature and other lives.
                  </p>

                  <div className="px-0 py-0">
                    <p
                      className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] mb-5"
                      style={{ color: "hsl(var(--hero-forest) / 0.82)" }}
                    >
                      That the internationally recognized 'five freedoms' are rightfully provided to animals and birds in the same diligence as humans.
                    </p>
                    <ul className="space-y-3 pl-5">
                      {fiveFreedoms.map((item) => (
                        <li
                          key={item}
                          className="font-hero-body text-[16px] md:text-[17px] leading-[1.75] list-disc"
                          style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="pt-7 md:pt-8 border-t"
                style={{ borderColor: "hsl(var(--hero-leaf) / 0.18)" }}
              >
                <p
                  className="font-hero-heading text-2xl md:text-[2.1rem] mb-6"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Core values:
                </p>
                <div className="space-y-5">
                  {coreValues.map((value, index) => (
                    <div
                      key={value.title}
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
                        <strong style={{ color: "hsl(var(--hero-forest))" }}>{value.title}:</strong> {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner
        id="about-vision-cta"
        title="Build A Compassionate Future"
        buttonLabel="Partner With Us"
        buttonHref="/get-involved/partner"
      />
    </PageLayout>
  );
};

export default AboutVision;

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CTABanner from "@/components/sections/CTABanner";

const storyParagraphs = [
  "Our childhood was filled with stories of Kaagakka, Gubbakka, Lakshmi or Punyakoti the cow, Ramu the loyal dog and how they were an important piece in the puzzle of our life. Children knew why birds existed, why animals existed and which plant around their house was medicinal.",
  "Every house had a small garden and at least 1 fruit or flower bearing tree. Every house had in built nest for sparrows and other birds to nest. The well gave water to many birds in peak summer. Ants were kept away with turmeric powder; snakes were kept away by growing nagadali plant, rodents were kept away by having a dog and a cat at home.",
  "And then, urbanization happened. Westernization happened. Individual houses changed to apartments and gated communities.",
  "All our favourite animals landed on the streets, sparrows, vultures, crows, hawks and owls were chased away from our city through pollution and mobile radiation. Even before, they could realize, the trees, the gardens, the safe space were all gone.",
  "Humans moved from coexistence to elimination. The stories faded, narratives took over. Any non-human being if not useful then they started getting tagged as invasive / vermin. The cow shed, the dog house, the nests, all of them disappeared. We dehumanized everything around us. We forgot that feelings exist for non-human beings too.",
  "This change has made the lives of animals, birds, trees and millions of species around us a living hell and are dying in silence.",
  "While wildlife gets some attention, the urban animals and birds have no voice beyond dogs and cats on normal days, cows during election times.",
  "Sahavarthin is a group of like-minded empaths who are working towards bringing Kaagakka, Gubbakka, Lakshmi or Punyakoti, Ramu back to the homes and hearts of Indians one step at a time.",
  "We are a bunch of new age activists striving to be the voice of every voiceless non-human being who has same rights as humans in the eco-system and are beautiful creations of Mother Nature instead of focusing on any one animal.",
  "Respecting & preserving nature is not just the responsibility of a handful of citizens. It is every individual’s social responsibility. We owe our future generation a rich bio-diverse India that our ancestors handed over to us.",
  "Sahavarthin was created to make this come true.",
];

const sideNotes = [
  "Restoring the narratives of compassion.",
  "From dehumanized cities to coexisting homes.",
  "Individual social responsibility for nature.",
];

const AboutStory = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="About Us" subtitle="Why Sahavarthin" />

      <section
        ref={contentRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "#FBF8F2" }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-48"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, transparent 100%)",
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
                  Why
                  <br />
                  Sahavarthin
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
              animate={isInView ? { opacity: 1 } : {}}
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
                      Why Sahavarthin
                    </p>
                    <h2
                      className="font-hero-heading text-3xl md:text-4xl leading-[1.15] max-w-2xl"
                      style={{ color: "hsl(var(--hero-forest))" }}
                    >
                      A memory of living with nature, and a commitment to make that memory real again.
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {storyParagraphs.map((text, index) => (
                      <motion.p
                        key={text}
                        initial={{ opacity: 0, y: 12 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.08 + index * 0.05 }}
                        className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] font-light"
                        style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                      >
                        {text}
                      </motion.p>
                    ))}
                  </div>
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
                      aria-label="Placeholder for Why Sahavarthin image"
                    >
                      <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3">
                        Image Placeholder
                      </span>
                      <span className="font-hero-heading text-2xl leading-tight max-w-[12rem]">
                        Add a childhood or coexistence visual here
                      </span>
                    </div>
                  </AspectRatio>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner
        id="about-cta"
        title="Join Our Mission"
        buttonLabel="Get Involved"
        buttonHref="/get-involved/volunteer"
      />
    </PageLayout>
  );
};

export default AboutStory;

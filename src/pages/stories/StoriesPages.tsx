import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CardGridSection from "@/components/sections/CardGridSection";

const blogItems = [
  {
    url: "https://bharatvoice.in/environment-animal-welfare/why-is-animal-welfare-board-of-india-awbi-the-new-age-dhritharashtra.html",
    title: "Why Is Animal Welfare Board Of India (AWBI) The New Age Dhritharashtra???",
    source: "Bharatvoice",
    theme: "Institutions & Accountability",
  },
  {
    url: "https://bharatvoice.in/environment-animal-welfare/why-is-coexistence-not-an-option-who-is-driving-the-wedge-between-dogs-humans.html",
    title: "Why Is Coexistence Not An Option? Who Is Driving The Wedge Between Dogs & Humans??",
    source: "Bharatvoice",
    theme: "Coexistence & Public Narrative",
  },
  {
    url: "https://bharatvoice.in/environment-animal-welfare/elephant-whisperers-wins-oscar-what-do-the-elephants-have-to-say.html",
    title: "Elephant Whisperers Wins Oscar: What Do The Elephants Have To Say?",
    source: "Bharatvoice",
    theme: "Wildlife & Voice",
  },
  {
    url: "https://bharatvoice.in/environment-animal-welfare/why-is-mainstream-media-so-obsessed-with-stray-dogs-who-are-the-beneficiaries-of-such-articles.html",
    title: "Why Is Mainstream Media So Obsessed With Stray Dogs? Who Are The Beneficiaries Of Such Articles?",
    source: "Bharatvoice",
    theme: "Media Framing",
  },
  {
    url: "https://www.linkedin.com/pulse/dear-bjp-why-eradication-my-species-your-election-agenda-r--zb4hc/",
    title: "Dear BJP, Why Is Eradication Of My Species Your Election Agenda?",
    source: "LinkedIn",
    theme: "Politics & Species Rights",
  },
  {
    url: "https://www.linkedin.com/pulse/residential-welfare-associations-heading-towards-lawlessness-r--aazvc/?trackingId=F03LG2BAQvWLciVDkmLlvQ%3D%3D",
    title: "Are Residential Welfare Associations Heading Towards Lawlessness In India?",
    source: "LinkedIn",
    theme: "Civic Conflict & Law",
  },
  {
    url: "https://www.linkedin.com/pulse/sanju-tale-love-sahavarthin-r--jjcmc/",
    title: "Sanju: A Tale Of Love",
    source: "LinkedIn",
    theme: "Storytelling & Compassion",
  },
] as const;

export const Blog = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <PageLayout>
      <HeroBanner
        pageTitle="Blog"
        subtitle="Essays, opinion pieces, and public-interest writing around animal rights, coexistence, and urban ecological justice."
      />

      <section
        ref={sectionRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.14) 48%, hsl(var(--hero-warm-white)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.46) 0%, transparent 72%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-[36rem] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-6xl"
          >
            <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
              <div
                className="rounded-[30px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.38)",
                }}
              >
                <p
                  className="mb-4 font-hero-body text-xs uppercase tracking-[0.32em]"
                  style={{ color: "hsl(var(--hero-leaf))" }}
                >
                  Written Archive
                </p>
                <h2
                  className="mb-6 font-hero-heading text-4xl leading-[0.98] md:text-[3.4rem]"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Essays that
                  <br />
                  confront policy,
                  <br />
                  media framing,
                  <br />
                  and moral failure.
                </h2>
                <p
                  className="max-w-xl font-hero-body text-[16px] leading-[1.85] md:text-[17px]"
                  style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                >
                  This page collects Sahavarthin-linked writing across editorial and social
                  platforms. The focus is not volume. It is clarity: why coexistence matters,
                  how public institutions fail, and where the narrative around animals gets
                  deliberately distorted.
                </p>
              </div>

              <div
                className="rounded-[30px] border p-5 md:p-6"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.88)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.32)",
                }}
              >
                <div
                  className="rounded-[24px] border p-4"
                  style={{
                    background:
                      "linear-gradient(145deg, hsl(var(--hero-sand) / 0.32), hsl(var(--hero-warm-white)))",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    {["Policy", "Media", "Coexistence", "Public Voice"].map((label) => (
                      <div
                        key={label}
                        className="rounded-[20px] border px-4 py-8 text-center"
                        style={{
                          backgroundColor: "hsl(var(--hero-warm-white) / 0.78)",
                          borderColor: "hsl(var(--hero-leaf) / 0.12)",
                        }}
                      >
                        <span
                          className="font-hero-body text-xs uppercase tracking-[0.28em]"
                          style={{ color: "hsl(var(--hero-forest) / 0.72)" }}
                        >
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-[30px] border p-6 md:p-8"
              style={{
                backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
                boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.34)",
              }}
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p
                    className="mb-2 font-hero-body text-xs uppercase tracking-[0.32em]"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Published Pieces
                  </p>
                  <h3
                    className="font-hero-heading text-3xl leading-[1.02] md:text-[2.6rem]"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    Blog Ledger
                  </h3>
                </div>
                <div
                  className="rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em]"
                  style={{
                    borderColor: "hsl(var(--hero-leaf) / 0.14)",
                    backgroundColor: "hsl(var(--hero-sand) / 0.2)",
                    color: "hsl(var(--hero-forest) / 0.62)",
                  }}
                >
                  Click Any Entry To Open Source
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {blogItems.map((item, index) => (
                  <motion.a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.04 * index }}
                    className="group rounded-[26px] border p-5 md:p-6"
                    style={{
                      backgroundColor:
                        index % 2 === 0 ? "hsl(var(--hero-warm-white) / 0.94)" : "hsl(var(--hero-sand) / 0.18)",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      boxShadow: "0 20px 48px -34px hsl(var(--hero-forest) / 0.24)",
                    }}
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className="font-hero-heading text-3xl"
                        style={{ color: "hsl(var(--hero-saffron) / 0.82)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.22em]"
                          style={{
                            borderColor: "hsl(var(--hero-leaf) / 0.14)",
                            color: "hsl(var(--hero-forest) / 0.62)",
                          }}
                        >
                          {item.source}
                        </span>
                        <ExternalLink
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: "hsl(var(--hero-leaf))" }}
                        />
                      </div>
                    </div>

                    <p
                      className="mb-3 font-hero-body text-[10px] uppercase tracking-[0.24em]"
                      style={{ color: "hsl(var(--hero-leaf) / 0.8)" }}
                    >
                      {item.theme}
                    </p>

                    <h4
                      className="mb-3 font-hero-heading text-[1.9rem] leading-[1.06]"
                      style={{ color: "hsl(var(--hero-forest))" }}
                    >
                      {item.title}
                    </h4>

                    <p
                      className="font-hero-body text-sm leading-[1.7] break-all"
                      style={{ color: "hsl(var(--hero-forest) / 0.64)" }}
                    >
                      {item.url}
                    </p>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export const CaseStories = () => (
  <PageLayout>
    <HeroBanner pageTitle="Case Stories" />
    <CardGridSection id="case-stories-grid" title="[Case Stories]" count={6} />
  </PageLayout>
);

export const News = () => (
  <PageLayout>
    <HeroBanner pageTitle="News & Announcements" />
    <CardGridSection id="news-grid" title="[News Articles]" count={6} />
  </PageLayout>
);

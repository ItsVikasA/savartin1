import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CTABanner from "@/components/sections/CTABanner";

const founderParagraphs = [
  "Sadhana Hegde is a prominent animal welfare activist and the founder of the Sahavarthin Animal Welfare Trust in Bengaluru. A former corporate professional with over a decade of experience at Accenture, she transitioned into full-time animal advocacy and entrepreneurship, also founding Krusty's Baking Company.",
  "Sadhana Hegde's vision for coexistence centers on the belief that human-animal conflict across the country can be resolved by curbing habitat displacement through encroachment, structured feeding, legal accountability, community education, and individual social ownership rather than removal or relocation.",
];

const teamIntro =
  "We are a zealous lot of 10 members tied to a single goal of building a compassionate, healthy society that values every life and is worth handing over to our future generation. While we all have our own day jobs, we are committed towards working tirelessly each time and every time there is an opportunity to rescue or improve lives. Here is a peek into a few key members of our organization.";

const teamMembers = [
  {
    name: "Adv. Alka Singh",
    bio: "Associated with Sahavarthin for over 2.5 years, Alka is an important pillar in our goal of fighting and delivering justice for animals and birds every day. A homemaker, mother, feeder, and rescuer, she has donned multiple roles in her personal life. Through Sahavarthin, Alka has revived her career as an advocate focused on animals and birds. She is a multitasker and a strong support system to our team and the people we assist.",
  },
  {
    name: "Pramila Vincent",
    bio: "Pramila symbolizes the saying, 'It is never too late to do good.' She is the most senior member of our team and manages our helpline end to end. Despite her age, she can compete with any millennials or Gen Z in this space. She is an avid learner and an epitome of patience and positivity. Her enthusiasm to learn new skills, adapt, and support a hectic work life like ours is beyond appreciation.",
  },
  {
    name: "Neelam Singh Yadav",
    bio: "Neelam is the silent strength behind many key decisions and leaps Sahavarthin takes. Smart, logical, tactical, and compassion-oriented are apt descriptions of her personality. A software engineer by profession, she manages day-to-day operations and keeps all of us aligned to our goals consistently. She is the glue that binds the team. Rethink, overthink, regroup - she is our go-to person.",
  },
  {
    name: "Vidhya Thiagarajan",
    bio: "Vidhya is a bold bundle of energy, a photographer and mural artist by day, and a highly driven voice of reason by night. She manages media and PR for Sahavarthin. It is easy to increase likes and followers, but very hard to find platforms and media houses that relay our message as it is. In a world filled with voices, she helps us find like-minded supporters to amplify our message for animals and birds, one day at a time.",
  },
];

const sideNotes = [
  "From corporate to compassion.",
  "A vision of proactive coexistence.",
  "A dedicated team of new-age activists.",
];

const AboutPeople = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="About Us" subtitle="About the Founder" />

      <section
        ref={contentRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "#FBF8F2" }}
      >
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
                  The
                  <br />
                  Founder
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
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
              className="rounded-[24px] border p-6 md:p-8 lg:p-10"
              style={{
                backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
                borderColor: "hsl(var(--hero-leaf) / 0.15)",
                boxShadow: "0 20px 58px -36px hsl(var(--hero-forest) / 0.42)",
              }}
            >
              <p className="mb-3 font-hero-body text-xs uppercase tracking-[0.28em]" style={{ color: "hsl(var(--hero-leaf))" }}>
                Founder
              </p>
              <h2 className="mb-6 font-hero-heading text-3xl md:text-4xl leading-[1.15]" style={{ color: "hsl(var(--hero-forest))" }}>
                Sadhana Hegde
              </h2>
              <div className="space-y-5">
                {founderParagraphs.map((text) => (
                  <p
                    key={text}
                    className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] font-light"
                    style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner
        id="about-founder-cta"
        title="Work With Our Founder"
        buttonLabel="Partner With Us"
        buttonHref="/get-involved/partner"
      />
    </PageLayout>
  );
};

export default AboutPeople;

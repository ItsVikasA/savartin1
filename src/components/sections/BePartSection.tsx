import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, HeartHandshake, Landmark, Megaphone, Newspaper, Users, GraduationCap } from "lucide-react";

const participationCards = [
  {
    icon: HeartHandshake,
    title: "Monthly donations",
    description: "Charity doesn’t always mean – handing over pre-loved clothes, household items and food to humans. In a country where lowest budget gets allotted for animals, birds upkeep and maintenance, monthly donations to advocacy organizations can help improve social responsibility towards building healthy environment.",
    href: "/get-involved/partner",
  },
  {
    icon: Landmark,
    title: "CSR grants",
    description: "CSR in India is largely restricted to child education, infrastructure development and environment. Environment is further stereotyped as water, air conservation and a small % of animal welfare. Animal welfare is further stereotyped and limited to wildlife. And wildlife funds are allotted for rescue and rehabilitation or research studies only. There are no CSR grants for animal advocacy, urban animals like horses, pigs, donkeys, monkeys are hardly discussed. There are no programs to support them. If you are a donor or an advocate of Sahavarthin, then help us get CSR grants.",
    href: "/get-involved/partner",
  },
  {
    icon: Megaphone,
    title: "Advocate with us",
    description: "With our Pan India and Pan local reach, you can advertise and advocate compassion with us. We can help reduce your marketing cost while increasing the reach for your products through well curated campaigns.",
    href: "/get-involved/awareness-sessions",
  },
  {
    icon: Newspaper,
    title: "Media partners",
    description: "Part of media? Speak for animals through us. Publish our content.",
    href: "/get-involved/partner",
  },
  {
    icon: Users,
    title: "Volunteer with us",
    description: "It takes a village to even help a single cow. We will always need volunteers who can enhance our projects through their skills, who can provide field support.",
    href: "/get-involved/volunteer",
  },
  {
    icon: GraduationCap,
    title: "Internship",
    description: "If you are a school or college, think beyond usual environment projects of taking students to shelters and zoos. Join us to take up advocacy projects that can help students understand the bigger picture about prevention is better than cure. We need more people to propagate protection and care for species than just treat the wounded.",
    href: "/get-involved/internships",
  },
];

const BePartSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const getOneLineSummary = (text: string) => text.split(".")[0]?.trim() + ".";

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-20 px-6 md:px-8"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.16) 52%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.42) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-12 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="rounded-[30px] border p-7 md:p-9 mb-8"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 24px 68px -44px hsl(var(--hero-forest) / 0.35)",
          }}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2
                className="home-h2 mb-2"
                style={{ color: "hsl(var(--hero-forest))" }}
              >
                Partner With Us
              </h2>
              <p
                className="home-small mb-5 uppercase tracking-[0.38em] font-semibold"
                style={{ color: "hsl(var(--hero-leaf))" }}
              >
                Be A Part Of The Change
              </p>
              <p
                className="home-body max-w-2xl"
                style={{ color: "hsl(var(--hero-forest) / 0.74)" }}
              >
                We are inviting you to be the CHANGE MAKERS who understood the essence of life and nature much before the society caught up and invest in our solutions for a safe future that protects not just water and air but all components of the eco-system.
              </p>
            </div>

            <div
              className="rounded-[22px] border px-5 py-5"
              style={{
                background:
                  "linear-gradient(145deg, hsl(var(--hero-sand) / 0.24), hsl(var(--hero-warm-white)))",
                borderColor: "hsl(var(--hero-leaf) / 0.12)",
              }}
            >
              <p
                className="home-small uppercase tracking-[0.26em] mb-2"
                style={{ color: "hsl(var(--hero-leaf))" }}
              >
                Participation Lanes
              </p>
              <p
                className="home-h3 leading-[1.12]"
                style={{ color: "hsl(var(--hero-forest))" }}
              >
                Volunteer, Partner,
                <br />
                Advocate, Intern.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Action list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
          className="rounded-[20px] border px-4 py-2 md:px-6 md:py-3"
          style={{
            borderColor: "hsl(var(--hero-leaf) / 0.16)",
            backgroundColor: "hsl(var(--hero-warm-white) / 0.78)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
            {participationCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 + 0.05 * i, ease: "easeOut" }}
                  className="flex items-center justify-between gap-4 py-4 border-b"
                  style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)" }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.1)" }}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.8} style={{ color: "hsl(var(--hero-leaf))" }} />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="home-small mb-0 uppercase tracking-[0.16em]"
                        style={{ color: "hsl(var(--hero-saffron) / 0.9)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="home-h3 mb-0 truncate" style={{ color: "hsl(var(--hero-forest))" }}>
                        {card.title}
                      </h3>
                      <p className="home-small mb-0 truncate" style={{ color: "hsl(var(--hero-forest) / 0.72)" }}>
                        {getOneLineSummary(card.description)}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={card.href}
                    className="home-cta home-hover-scale inline-flex items-center gap-1.5 border whitespace-nowrap"
                    style={{
                      color: "hsl(var(--hero-leaf))",
                      borderColor: "hsl(var(--hero-leaf) / 0.2)",
                      backgroundColor: "hsl(var(--hero-sand) / 0.18)",
                    }}
                  >
                    Know More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BePartSection;

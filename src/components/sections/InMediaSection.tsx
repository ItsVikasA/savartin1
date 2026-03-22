import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ExternalLink, Newspaper, Video } from "lucide-react";

const mediaSummaries = [
  {
    icon: Newspaper,
    label: "Print Media",
    title: "Policy, civic, and legal coverage in print archives.",
    summary:
      "A curated ledger of newspaper and publication links covering feeding rights, coexistence policy, civic orders, legal interventions, and public response.",
    bullets: [
      "58+ published references across major outlets",
      "Direct source links for verification and context",
      "Coverage of policy shifts, protests, and implementation gaps",
    ],
    href: "/media/coverage",
  },
  {
    icon: Video,
    label: "Digital Media",
    title: "Interviews and discussions across social platforms.",
    summary:
      "A focused stream of video interviews and public explainers where Sahavarthin’s work, legal perspective, and coexistence messaging are discussed.",
    bullets: [
      "YouTube interviews and public discussion clips",
      "LinkedIn feature entry included",
      "Platform-ready visibility for advocacy campaigns",
    ],
    href: "/media/videos",
  },
];

const InMediaSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.14) 48%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.42) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-12 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-6xl rounded-[30px] border p-7 md:p-9"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 24px 64px -42px hsl(var(--hero-forest) / 0.32)",
          }}
        >
          <div className="mb-8">
            <p
              className="home-small mb-3 uppercase tracking-[0.32em]"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              In The Media
            </p>
            <h2
              className="home-h2 mb-4"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              Shaping Public Awareness Through Media
            </h2>
            <p
              className="home-body max-w-3xl"
              style={{ color: "hsl(var(--hero-forest) / 0.72)" }}
            >
              Across newspapers, interviews, and digital platforms, Sahavarthin brings a steady perspective on coexistence and civic responsibility.
              These conversations highlight legal context, policy shifts, and the importance of constructive public dialogue.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {mediaSummaries.map((item, index) => {
              const Icon = item.icon;
              return (
                  <motion.article
                    key={item.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.08 * index, ease: "easeOut" }}
                    className="home-hover-scale rounded-[24px] border p-6 md:p-7"
                    style={{
                      backgroundColor: "hsl(var(--hero-sand) / 0.45)",
                      borderColor: "hsl(var(--hero-leaf) / 0.28)",
                    }}
                  >
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.1)" }}
                    >
                      <Icon className="h-5 w-5" style={{ color: "hsl(var(--hero-leaf))" }} />
                    </div>
                    <span
                      className="home-small inline-flex items-center gap-1 rounded-full border px-3 py-1 uppercase tracking-[0.24em]"
                      style={{
                        borderColor: "hsl(var(--hero-leaf) / 0.14)",
                        color: "hsl(var(--hero-forest) / 0.6)",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <h3
                    className="home-h3 mb-3"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="home-body mb-4"
                    style={{ color: "hsl(var(--hero-forest) / 0.74)" }}
                  >
                    {item.summary}
                  </p>

                  <ul className="mb-5 space-y-2">
                    {item.bullets.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.56)" }}
                        />
                        <span
                          className="home-small"
                          style={{ color: "hsl(var(--hero-forest) / 0.72)" }}
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={item.href}
                    className="home-cta inline-flex items-center gap-2 border"
                    style={{
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      color: "hsl(var(--hero-leaf))",
                      backgroundColor: "hsl(var(--hero-warm-white) / 0.82)",
                    }}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              to="/media/coverage"
              className="home-cta inline-flex items-center gap-2 !px-0 !py-0 bg-transparent"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Open Media Hub
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InMediaSection;

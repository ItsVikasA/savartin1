import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

type QuickLink = {
  title: string;
  summary: string;
  href: string;
};

const aboutBlocks: QuickLink[] = [
  {
    title: "Why Sahavarthin",
    summary:
      "From lost coexistence to collective care, restoring dignity for urban animals, birds, and shared habitats.",
    href: "/about/story",
  },
  {
    title: "What Are We",
    summary:
      "Vision, mission, five freedoms, and core values built on social responsibility and ecosystem balance.",
    href: "/about/vision",
  },
  {
    title: "How We Do It",
    summary:
      "A structured five-goal model for phased execution, documentation, and measurable public impact.",
    href: "/about/team",
  },
];

const goalBlocks: QuickLink[] = [
  {
    title: "Protect the Core",
    summary: "Empower feeders and caretakers with rights, legal support, and conflict resolution.",
    href: "/our-work/empower-caretakers",
  },
  {
    title: "Strengthen Basic Support",
    summary: "Expand last-mile medical access for animals, especially in remote and under-served areas.",
    href: "/our-work/medical-support",
  },
  {
    title: "Be Their Voice",
    summary: "Raise policy concerns in competent forums and pursue legal action when required.",
    href: "/our-work/legal-advocacy",
  },
  {
    title: "Rightful Benefits",
    summary: "Work with public institutions so animal programs move from paper to implementation.",
    href: "/our-work/government",
  },
  {
    title: "Advocate Coexistence",
    summary: "Build biodiversity literacy through campaigns, civic participation, and urban thought leadership.",
    href: "/our-work/education",
  },
];

const exploreBlocks: QuickLink[] = [
  {
    title: "Testimonials",
    summary: "Field accounts from citizens and feeders supported through harassment and legal escalation.",
    href: "/testimonials",
  },
  {
    title: "Partner With Us",
    summary: "Support advocacy through donations, CSR, media collaboration, volunteering, and internships.",
    href: "/get-involved/partner",
  },
  {
    title: "Print Media",
    summary: "A linked archive of coverage around coexistence, policy, feeding rights, and public action.",
    href: "/media/coverage",
  },
  {
    title: "Digital Media",
    summary: "Video interviews, explainers, and social platform features from ongoing civic conversations.",
    href: "/media/videos",
  },
  {
    title: "Gallery",
    summary: "Visual snapshots from fieldwork, awareness sessions, rescue contexts, and community action.",
    href: "/gallery",
  },
  {
    title: "Blog",
    summary: "Opinion pieces and analysis on policy gaps, coexistence narratives, and urban animal rights.",
    href: "/stories/blog",
  },
  {
    title: "Library",
    summary: "Reference hub for legal documents, circulars, guidelines, and downloadable resources.",
    href: "/media/publications",
  },
  {
    title: "Contact Us",
    summary: "Reach out for case guidance, legal support context, and verified pathways for assistance.",
    href: "/contact",
  },
];

const HomeNavigatorSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.2) 52%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.48) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-[28rem] h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.14) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="max-w-6xl mx-auto rounded-[30px] border p-7 md:p-9 lg:p-10"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 28px 72px -44px hsl(var(--hero-forest) / 0.36)",
          }}
        >
          <p
            className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
            style={{ color: "hsl(var(--hero-leaf))" }}
          >
            Home Overview
          </p>
          <h2
            className="font-hero-heading text-4xl md:text-[3.6rem] leading-[0.98] mb-5"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            Every header,
            <br />
            one clear map.
          </h2>
          <p
            className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] max-w-3xl"
            style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
          >
            This page now summarizes each major section of Sahavarthin with focused context and direct paths. Use
            the cards below to move quickly into the full pages.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto mt-8 space-y-7">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[28px] border p-6 md:p-8"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
            }}
          >
            <p
              className="font-hero-body text-xs uppercase tracking-[0.3em] mb-4"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              About Us
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aboutBlocks.map((block) => (
                <article
                  key={block.title}
                  className="rounded-[20px] border px-5 py-5"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.2)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <h3 className="font-hero-heading text-[2rem] leading-[1.05]" style={{ color: "hsl(var(--hero-forest))" }}>
                    {block.title}
                  </h3>
                  <p className="mt-3 font-hero-body text-[15px] leading-[1.75]" style={{ color: "hsl(var(--hero-forest) / 0.76)" }}>
                    {block.summary}
                  </p>
                  <Link
                    to={block.href}
                    className="mt-4 inline-flex items-center gap-2 font-hero-body text-sm font-semibold"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="rounded-[28px] border p-6 md:p-8"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
            }}
          >
            <p
              className="font-hero-body text-xs uppercase tracking-[0.3em] mb-4"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Goals
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
              {goalBlocks.map((block, index) => (
                <article
                  key={block.title}
                  className="rounded-[20px] border px-4 py-5"
                  style={{
                    backgroundColor:
                      index % 2 === 0 ? "hsl(var(--hero-warm-white) / 0.95)" : "hsl(var(--hero-sand) / 0.24)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <h3 className="font-hero-heading text-[1.9rem] leading-[1.08]" style={{ color: "hsl(var(--hero-forest))" }}>
                    {block.title}
                  </h3>
                  <p className="mt-3 font-hero-body text-[14px] leading-[1.72]" style={{ color: "hsl(var(--hero-forest) / 0.76)" }}>
                    {block.summary}
                  </p>
                  <Link
                    to={block.href}
                    className="mt-4 inline-flex items-center gap-2 font-hero-body text-sm font-semibold"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-[28px] border p-6 md:p-8"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
            }}
          >
            <p
              className="font-hero-body text-xs uppercase tracking-[0.3em] mb-4"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Explore More
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exploreBlocks.map((block, index) => (
                <article
                  key={block.title}
                  className="rounded-[20px] border px-5 py-5"
                  style={{
                    backgroundColor:
                      index % 3 === 0
                        ? "hsl(var(--hero-sand) / 0.2)"
                        : index % 3 === 1
                          ? "hsl(var(--hero-warm-white) / 0.95)"
                          : "hsl(var(--hero-sand) / 0.14)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <h3 className="font-hero-heading text-[2rem] leading-[1.06]" style={{ color: "hsl(var(--hero-forest))" }}>
                    {block.title}
                  </h3>
                  <p className="mt-3 font-hero-body text-[15px] leading-[1.75]" style={{ color: "hsl(var(--hero-forest) / 0.76)" }}>
                    {block.summary}
                  </p>
                  <Link
                    to={block.href}
                    className="mt-4 inline-flex items-center gap-2 font-hero-body text-sm font-semibold"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </section>
  );
};

export default HomeNavigatorSection;

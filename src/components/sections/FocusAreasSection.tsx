import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, HandHeart, Landmark, Scale, Stethoscope } from "lucide-react";

const focusAreas = [
  {
    icon: HandHeart,
    number: "01",
    title: "Protect The Core",
    description:
      "Animal caretakers are the first responders for countless birds and animals. Sahavarthin supports them with guidance, conflict handling, legal clarity, and systems that help keep food, water, and shelter available at the grassroots level.",
    highlight:
      "This goal focuses on protecting feeders from harassment while strengthening the everyday human networks that keep community animals alive.",
    href: "/our-work/empower-caretakers",
  },
  {
    icon: Stethoscope,
    number: "02",
    title: "Strengthen Basic Support",
    description:
      "Basic ailments still kill animals in remote and underserved areas. This goal is about last-mile medical support now, and stronger local veterinary systems later through budget pressure and better public service delivery.",
    highlight:
      "The work starts with immediate support and grows toward structural improvements beyond Tier 1 cities.",
    href: "/our-work/medical-support",
  },
  {
    icon: Scale,
    number: "03",
    title: "Be Their Voice",
    description:
      "When cruelty, relocation, misgovernance, or harmful policy goes unchecked, Sahavarthin steps into legal and institutional forums. The effort is to represent under-served species and challenge decisions that ignore their rights.",
    highlight:
      "This is where litigation, intervention, and formal advocacy turn voiceless harm into accountable public record.",
    href: "/our-work/legal-advocacy",
  },
  {
    icon: Landmark,
    number: "04",
    title: "Get Them Their Rightful Benefits",
    description:
      "Animal welfare programs often exist on paper but fail in implementation. This objective tracks execution, works with local authorities, and pushes government systems to follow through on actual animal protection and support measures.",
    highlight:
      "The goal is not just policy language. It is implementation, monitoring, and civic pressure until benefits become real.",
    href: "/our-work/government",
  },
  {
    icon: BookOpen,
    number: "05",
    title: "Advocate Coexistence",
    description:
      "Coexistence has to be taught, repeated, and normalized. This objective uses education, campaigns, civic participation, and biodiversity-aware thinking to shape urban realities that include animals and birds instead of pushing them out.",
    highlight:
      "It is the long cultural arc of the work: changing attitudes, messages, and public behaviour before conflict escalates.",
    href: "/our-work/education",
  },
];

const FocusAreasSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.12) 48%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute -left-10 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.42) 0%, transparent 72%)" }}
      />
      <div
        aria-hidden
        className="absolute -right-10 bottom-10 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-6xl"
        >
          <div className="mb-10 max-w-4xl">
            <p
              className="home-small mb-4 uppercase tracking-[0.42em]"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Our Work
            </p>
            <h2
              className="home-h2 mb-8"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              Five goals that turn coexistence into structured action.
            </h2>
            <p
              className="home-body max-w-3xl"
              style={{ color: "hsl(var(--hero-forest) / 0.72)" }}
            >
              These five goals are the operational spine of Sahavarthin. They move from
              immediate field support to legal intervention, public systems, and long-term
              social change. Each one has its own dedicated workstream and page.
            </p>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {focusAreas.slice(0, 4).map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.article
                  key={area.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.08 * index, ease: "easeOut" }}
                  className="home-hover-scale rounded-[28px] border p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow duration-300"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "hsl(var(--hero-leaf) / 0.25)",
                    boxShadow: "0 15px 35px -20px hsl(var(--hero-forest) / 0.15)",
                  }}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.1)" }}
                    >
                      <Icon className="h-6 w-6" style={{ color: "hsl(var(--hero-leaf))" }} />
                    </div>
                    <span
                      className="font-hero-heading text-4xl"
                      style={{ color: "hsl(var(--hero-saffron) / 0.8)" }}
                    >
                      {area.number}
                    </span>
                  </div>

                  <h3
                    className="home-h3 mb-4"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    {area.title}
                  </h3>

                  <p
                    className="home-body mb-4"
                    style={{ color: "hsl(var(--hero-forest) / 0.74)" }}
                  >
                    {area.description}
                  </p>

                  <div
                    className="mb-5 rounded-[20px] border px-4 py-4"
                    style={{
                      backgroundColor: "hsl(var(--hero-warm-white) / 0.72)",
                      borderColor: "hsl(var(--hero-leaf) / 0.12)",
                    }}
                  >
                    <p
                      className="home-small"
                      style={{ color: "hsl(var(--hero-forest) / 0.68)" }}
                    >
                      {area.highlight}
                    </p>
                  </div>

                  <Link
                    to={area.href}
                    className="home-cta inline-flex items-center gap-2 border"
                    style={{
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      color: "hsl(var(--hero-leaf))",
                      backgroundColor: "hsl(var(--hero-sand) / 0.16)",
                    }}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              );
            })}
          </div>

          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
            className="home-hover-scale rounded-[30px] border p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            style={{
              backgroundColor: "#FFFFFF",
              borderColor: "hsl(var(--hero-leaf) / 0.25)",
              boxShadow: "0 15px 35px -20px hsl(var(--hero-forest) / 0.15)",
            }}
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
              <div>
                <div className="mb-3 flex items-start justify-between gap-4">
                  <p
                    className="home-small uppercase tracking-[0.42em]"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >

                  </p>
                  <span
                    className="font-hero-heading text-4xl"
                    style={{ color: "hsl(var(--hero-saffron) / 0.8)" }}
                  >
                    {focusAreas[4].number}
                  </span>
                </div>
                <h3
                  className="home-h3 mb-6"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  {focusAreas[4].title}
                </h3>
              </div>

              <div>
                <p
                  className="home-body mb-4"
                  style={{ color: "hsl(var(--hero-forest) / 0.74)" }}
                >
                  {focusAreas[4].description}
                </p>
                <div
                  className="mb-5 rounded-[22px] border px-4 py-4"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.16)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <p
                    className="home-small"
                    style={{ color: "hsl(var(--hero-forest) / 0.68)" }}
                  >
                    {focusAreas[4].highlight}
                  </p>
                </div>
                <Link
                  to={focusAreas[4].href}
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
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
};

export default FocusAreasSection;

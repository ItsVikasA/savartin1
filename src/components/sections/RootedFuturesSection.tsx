import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Leaf, Sprout, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const seedPrograms = [
  {
    icon: Sprout,
    title: "Community Care Circles",
    description:
      "Neighbourhood groups nurturing respectful feeding practices, mediation and local conflict resolution.",
    stat: "120+",
    statLabel: "active caretakers",
  },
  {
    icon: Leaf,
    title: "Humane Habitat Mapping",
    description:
      "Documenting feeding zones, water points and safe resting pockets to guide municipal responses.",
    stat: "48",
    statLabel: "wards covered",
  },
  {
    icon: Sun,
    title: "Legal Literacy Pods",
    description:
      "Monthly sessions that translate animal welfare policy into practical, community-ready guidance.",
    stat: "2,300",
    statLabel: "people reached",
  },
];

const RootedFuturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-20 px-6 md:px-8"
      style={{ backgroundColor: "hsl(var(--hero-warm-white))" }}
    >
      <motion.div
        aria-hidden
        style={{ y: parallaxY }}
        className="absolute -top-20 -right-10 h-72 w-72 rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, hsl(var(--hero-sand) / 0.55) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="container-page max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p
              className="font-hero-body text-xs uppercase tracking-[0.3em] mb-4"
              style={{ color: "hsl(var(--hero-leaf) / 0.8)" }}
            >
              Rooted in the City
            </p>
            <h2
              className="font-hero-heading text-3xl sm:text-4xl md:text-[2.6rem] leading-[1.2] mb-4"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              Cultivating Everyday Coexistence
            </h2>
            <p
              className="font-hero-body text-base md:text-lg font-light leading-relaxed max-w-xl"
              style={{ color: "hsl(var(--hero-forest) / 0.65)" }}
            >
              Our next chapter focuses on steady, soil-level change: mapping humane
              habitats, growing local stewardship and nurturing legal awareness
              so communities can respond with care before conflict arises.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Neighbourhood mediation",
                "Species-sensitive design",
                "Policy translation",
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide"
                  style={{
                    borderColor: "hsl(var(--hero-leaf) / 0.2)",
                    color: "hsl(var(--hero-forest) / 0.7)",
                    backgroundColor: "hsl(var(--hero-sand) / 0.35)",
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="mt-10 font-hero-body font-semibold text-sm tracking-wide rounded-[18px] shadow-none hover:shadow-none"
              style={{
                backgroundColor: "hsl(var(--hero-forest))",
                color: "hsl(var(--hero-warm-white))",
                padding: "14px 28px",
              }}
            >
              <Link to="/get-involved">Join a Care Circle</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="rounded-[22px] border overflow-hidden"
              style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
            >
              <AspectRatio ratio={3 / 4}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full flex items-center justify-center text-center px-6"
                  style={{
                    background:
                      "linear-gradient(160deg, hsl(var(--hero-sand) / 0.65), hsl(var(--hero-warm-white)))",
                    color: "hsl(var(--hero-forest) / 0.7)",
                  }}
                  role="img"
                  aria-label="Placeholder for community workshop photo"
                >
                  <span className="text-xs uppercase tracking-[0.3em]">Workshop Image</span>
                </motion.div>
              </AspectRatio>
            </motion.div>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="rounded-[22px] border overflow-hidden"
              style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
            >
              <AspectRatio ratio={1}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full flex items-center justify-center text-center px-6"
                  style={{
                    background:
                      "linear-gradient(140deg, hsl(var(--hero-warm-white)), hsl(var(--hero-sand) / 0.8))",
                    color: "hsl(var(--hero-forest) / 0.7)",
                  }}
                  role="img"
                  aria-label="Placeholder for humane habitat map"
                >
                  <span className="text-xs uppercase tracking-[0.3em]">Map Image</span>
                </motion.div>
              </AspectRatio>
            </motion.div>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="col-span-2 rounded-[24px] border overflow-hidden"
              style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
            >
              <AspectRatio ratio={16 / 9}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full flex items-center justify-center text-center px-6"
                  style={{
                    background:
                      "linear-gradient(120deg, hsl(var(--hero-sand) / 0.7), hsl(var(--hero-warm-white)))",
                    color: "hsl(var(--hero-forest) / 0.7)",
                  }}
                  role="img"
                  aria-label="Placeholder for community gathering"
                >
                  <span className="text-xs uppercase tracking-[0.3em]">Gathering Image</span>
                </motion.div>
              </AspectRatio>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {seedPrograms.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + 0.08 * index }}
                whileHover={{ y: -6 }}
                className="rounded-[20px] border p-6 md:p-7"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.8)",
                  borderColor: "hsl(var(--hero-leaf) / 0.2)",
                  boxShadow: "0 10px 30px -18px hsl(var(--hero-forest) / 0.35)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.12)" }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.4} style={{ color: "hsl(var(--hero-leaf))" }} />
                </div>
                <h3
                  className="font-hero-heading text-lg mb-2"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-hero-body text-sm font-light leading-relaxed mb-4"
                  style={{ color: "hsl(var(--hero-forest) / 0.6)" }}
                >
                  {item.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-hero-heading text-2xl"
                    style={{ color: "hsl(var(--hero-saffron))" }}
                  >
                    {item.stat}
                  </span>
                  <span
                    className="font-hero-body text-xs uppercase tracking-[0.25em]"
                    style={{ color: "hsl(var(--hero-forest) / 0.5)" }}
                  >
                    {item.statLabel}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RootedFuturesSection;

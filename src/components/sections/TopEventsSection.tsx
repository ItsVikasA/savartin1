import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Sahavarthin in Supreme Court — Stray Dogs Matter",
    description:
      "Check out the video of Sahavarthin in SC about Stray dogs matter.",
    tag: "Video",
  },
  {
    id: 2,
    title: "Brigade Cornerstone Utopia",
    description: "A success story of coexistence.",
    tag: "Case Study",
  },
  {
    id: 3,
    title: "Founder Speaks",
    description:
      "Hear directly from our founder on the vision behind Sahavarthin.",
    tag: "Talk",
  },
];

const TopEventsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p === 0 ? events.length - 1 : p - 1));
  const next = () => setActive((p) => (p === events.length - 1 ? 0 : p + 1));

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ backgroundColor: "hsl(var(--hero-forest))" }}
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p
              className="font-hero-body text-xs uppercase tracking-[0.25em] mb-3"
              style={{ color: "hsl(var(--hero-saffron))" }}
            >
              Highlights
            </p>
            <h2
              className="font-hero-heading text-3xl sm:text-4xl leading-tight"
              style={{ color: "hsl(0 0% 96%)" }}
            >
              Top 3 Events
            </h2>
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
              style={{
                borderColor: "hsl(0 0% 100% / 0.2)",
                color: "hsl(0 0% 90%)",
              }}
              aria-label="Previous event"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
              style={{
                borderColor: "hsl(0 0% 100% / 0.2)",
                color: "hsl(0 0% 90%)",
              }}
              aria-label="Next event"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Cards row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {events.map((event, i) => {
            const isActive = i === active;
            return (
              <button
                key={event.id}
                onClick={() => setActive(i)}
                className={`group relative text-left rounded-lg p-6 md:p-7 transition-all duration-300 border ${
                  isActive
                    ? "scale-[1.02] shadow-2xl"
                    : "hover:scale-[1.01]"
                }`}
                style={{
                  backgroundColor: isActive
                    ? "hsl(var(--hero-leaf) / 0.15)"
                    : "hsl(0 0% 100% / 0.05)",
                  borderColor: isActive
                    ? "hsl(var(--hero-saffron) / 0.5)"
                    : "hsl(0 0% 100% / 0.08)",
                }}
              >
                {/* Number badge */}
                <span
                  className="inline-block font-hero-heading text-5xl font-bold mb-4 opacity-20"
                  style={{
                    color: isActive
                      ? "hsl(var(--hero-saffron))"
                      : "hsl(0 0% 100%)",
                  }}
                >
                  0{event.id}
                </span>

                {/* Tag */}
                <span
                  className="inline-block text-[11px] uppercase tracking-widest font-hero-body font-semibold px-2.5 py-1 rounded-full mb-4"
                  style={{
                    backgroundColor: "hsl(var(--hero-saffron) / 0.15)",
                    color: "hsl(var(--hero-saffron))",
                  }}
                >
                  {event.tag}
                </span>

                <h3
                  className="font-hero-heading text-lg md:text-xl leading-snug mb-2"
                  style={{ color: "hsl(0 0% 95%)" }}
                >
                  {event.title}
                </h3>
                <p
                  className="font-hero-body text-sm leading-relaxed"
                  style={{ color: "hsl(0 0% 100% / 0.55)" }}
                >
                  {event.description}
                </p>

                {/* Active indicator bar */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full transition-opacity duration-300"
                  style={{
                    backgroundColor: "hsl(var(--hero-saffron))",
                    opacity: isActive ? 1 : 0,
                  }}
                />
              </button>
            );
          })}
        </motion.div>

        {/* Dots indicator for mobile */}
        <div className="flex justify-center gap-2 mt-6 md:hidden">
          {events.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="w-2 h-2 rounded-full transition-all duration-200"
              style={{
                backgroundColor:
                  i === active
                    ? "hsl(var(--hero-saffron))"
                    : "hsl(0 0% 100% / 0.25)",
              }}
              aria-label={`Go to event ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopEventsSection;

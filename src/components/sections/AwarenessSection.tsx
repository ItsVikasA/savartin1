import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import coexistenceImg from "@/assets/coexistence-illustration.jpg";

const AwarenessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ backgroundColor: "#FBF8F2" }}
    >
      {/* Subtle paper texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[1300px]"
        >
          <h2
            className="home-h2"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            Understanding Coexistence
          </h2>
          <p
            className="home-h3 mb-8 max-w-3xl"
            style={{ color: "hsl(var(--hero-leaf))", lineHeight: "1.3" }}
          >
            Despite laws, why does suffering continue?
          </p>

          <figure className="w-full sm:w-[78%] lg:w-[44%] lg:float-right lg:ml-10 xl:ml-12 mb-6 lg:mb-4">
            <div className="relative w-full">
              <div
                className="absolute -top-3 -right-3 w-full h-full rounded-sm opacity-20"
                style={{ border: "2px solid hsl(var(--hero-saffron))" }}
              />
              <img
                src={coexistenceImg}
                alt="Illustration of coexistence — birds, trees, a dog, and bees in an Indian neighborhood"
                className="relative w-full aspect-[4/5] object-cover rounded-sm shadow-lg"
                loading="lazy"
              />
            </div>
          </figure>

          <p
            className="home-body mb-5"
            style={{ color: "hsl(var(--hero-forest) / 0.7)" }}
          >
            Despite India rolling out animal protection laws 63 years ago, the plight of animals &amp; birds across the country continues to be deplorable &amp; heart wrenching. India has not done even bare minimum in providing animals and birds in our eco-system food, shelter and freedom.
          </p>
          <p
            className="home-body mb-6"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            The human population explosion &amp; rapid urban development has only worsened the plight of animals &amp; birds through extreme habitat displacement that is yet to be recognized and acknowledged by our government.
          </p>

          <p
            className="home-body mb-3"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            Today an average Indian is oblivious to the fact that:
          </p>
          <ul className="space-y-2 pl-1 mb-6">
            {[
              "We cannot use chemicals everywhere and expect chemical free fruits and vegetables.",
              "We cannot destroy bees as nuisance and then expect good supply of food.",
              "We cannot cut trees indiscriminately and expect clean air to breathe.",
              "We cannot eliminate animals and birds as per our own definition of nuisance and expect ecological balance to prevail.",
            ].map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "hsl(var(--hero-leaf) / 0.5)" }}
                />
                <span
                  className="home-body"
                  style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
                >
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <p
            className="home-body mb-5"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            Our entitlement is costing us dearly &amp; this realization is yet to hit us.
          </p>
          <p
            className="home-body mb-6"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            There are consequences to every act of ours. We are polluting every source of air, water and land. We are destroying habitats of urban animals as well as wildlife. We are constantly meddling and breaking the ecological chain in the name of industrialization and urban development.
          </p>

          <blockquote
            className="relative pl-5 py-3 border-l-2 mb-6"
            style={{ borderColor: "hsl(var(--hero-saffron) / 0.5)" }}
          >
            <p
              className="font-hero-heading text-2xl italic leading-relaxed"
              style={{ color: "hsl(var(--hero-forest) / 0.85)" }}
            >
              "Humans are only consumers and are the alpha predators in the cycle of life. It is high time, we realize we are the invasive species and we are recklessly destroying all the resources around without giving anything back to MOTHER NATURE."
            </p>
          </blockquote>

          <p
            className="home-body mb-5"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            Rescue &amp; rehabilitation of animals &amp; birds is a mere remedy to the symptoms of the core problem called IGNORANCE towards accepting animals &amp; birds as living beings sharing the space with us on earth and that humans are only a small part of the eco-system.
          </p>
          <p
            className="home-body mb-5"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            Our schools and colleges are also contributing to environmental illiteracy by ignoring the basics of bio-diversity principles. Our education system is creating more engineers who build cities than environmentalists today.
          </p>
          <p
            className="home-body mb-3"
            style={{ color: "hsl(var(--hero-forest) / 0.75)" }}
          >
            Unfortunately, our government has contributed to this problem too by making policies that side-lines bio-diversity &amp; ecological balance.
          </p>

          <div className="clear-both mt-10 p-6 md:p-8 rounded-xl bg-white/50 border border-emerald-100/50 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <p
              className="home-h3"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              This is where Sahavarthin steps in…
            </p>
            <Link
              to="/about/story"
              className="home-cta home-hover-scale inline-flex items-center gap-2 bg-[#3E7A5E] hover:bg-[#3E7A5E]/90 text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group"
            >
              Know More
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default AwarenessSection;

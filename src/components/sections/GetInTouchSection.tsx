import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import contactBg from "@/assets/Dog Background.jpg";

const contactBlocks = [
  { icon: Mail, label: "Email", value: "contact@sahavarthin.org" },
  { icon: Phone, label: "Helpline", value: "9535475235" },
  { icon: MapPin, label: "Location", value: "Kodichikkanahalli, Bengaluru – 560076" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sahavarthin-r-5736722a9" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61552602166839&mibextid=ZbWKwL" },
  { label: "Instagram", href: "https://www.instagram.com/sahavarthin?igsh=ZG9kd3BvbHB3NHZj" },
  { label: "YouTube", href: "https://www.youtube.com/@Sahavarthin" },
  { label: "X", href: "https://x.com/sahavarthin?t=n2WJFwO-Zd2G9yN3BcTe5w&s=09" },
];

const GetInTouchSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-24 px-6 md:px-8 overflow-hidden mb-12"
      style={{ backgroundColor: "#1F4D3A" }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={contactBg}
          alt=""
          className="w-full h-full object-cover object-center opacity-45"
          aria-hidden="true"
        />
      </div>

      {/* Earthy overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#153a2b]/86 via-[#1d4f3a]/74 to-[#153a2b]/88" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(232,220,196,0.16),transparent_55%)]" />

      <div className="relative z-10 container-page max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="rounded-[30px] border px-6 py-8 md:px-12 md:py-11 text-center"
          style={{
            borderColor: "rgba(245,241,232,0.26)",
            backgroundColor: "rgba(16,55,39,0.48)",
            boxShadow: "0 24px 60px -35px rgba(10,20,14,0.65)",
          }}
        >
          <h2 className="home-h2 text-hero-warm-white mb-4">
            Get in Touch
          </h2>
          <p className="home-body max-w-2xl mx-auto text-hero-sand/80 mb-10 md:mb-12">
            If you need guidance, awareness support or assistance regarding animal related conflicts, you can reach out to us.
          </p>

          {/* Contact blocks */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 md:mb-12"
          >
            {contactBlocks.map((block, i) => {
              const Icon = block.icon;
              return (
                <div
                  key={i}
                  className="home-hover-scale rounded-2xl border px-4 py-4 flex flex-col items-center gap-2.5"
                  style={{
                    borderColor: "rgba(232,220,196,0.22)",
                    backgroundColor: "rgba(245,241,232,0.06)",
                  }}
                >
                  <Icon className="h-5 w-5 text-hero-sand/70" strokeWidth={1.5} />
                  <span className="home-small uppercase tracking-[0.2em] text-hero-sand/65">
                    {block.label}
                  </span>
                  <span className="home-small text-hero-warm-white/92">
                    {block.value}
                  </span>
                </div>
              );
            })}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="mb-5"
          >
            <Link
              to="/contact"
              className="home-cta home-hover-scale inline-block transition-colors duration-200"
              style={{
                backgroundColor: "#D4704A",
                color: "#F5F1E8",
              }}
            >
              Contact Us
            </Link>
            <p className="home-small text-hero-sand/70 mt-4 text-center mx-auto max-w-none">
              We currently handle cruelty-related guidance within Karnataka jurisdiction.
            </p>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {socialLinks.map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="home-small uppercase tracking-[0.15em] text-hero-sand/62 hover:text-hero-warm-white transition-colors duration-300"
                aria-label={s.label}
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GetInTouchSection;

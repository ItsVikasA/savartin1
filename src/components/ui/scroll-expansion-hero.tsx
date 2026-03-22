"use client";

import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = "image",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileState, setIsMobileState] = useState(false);

  useEffect(() => {
    const updateViewport = () => setIsMobileState(window.innerWidth < 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = Math.max(section.offsetHeight - viewportHeight, 1);
      const consumed = Math.min(Math.max(-rect.top, 0), total);
      setScrollProgress(consumed / total);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const mediaWidth = useMemo(
    () => 320 + scrollProgress * (isMobileState ? 620 : 1080),
    [scrollProgress, isMobileState],
  );
  const mediaHeight = useMemo(
    () => 420 + scrollProgress * (isMobileState ? 180 : 300),
    [scrollProgress, isMobileState],
  );
  const textTranslateX = useMemo(
    () => scrollProgress * (isMobileState ? 14 : 9) * 16,
    [scrollProgress, isMobileState],
  );

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";
  const showContent = scrollProgress > 0.5;

  return (
    <div ref={sectionRef} className="relative min-h-[165vh] overflow-x-hidden md:min-h-[175vh]">
      <section className="sticky top-0 flex min-h-screen flex-col justify-start overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 - scrollProgress * 0.9 }}
          transition={{ duration: 0.12 }}
        >
          <img
            src={bgImageSrc}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,48,38,0.56),rgba(22,48,38,0.3),rgba(22,48,38,0.56))]" />
        </motion.div>

        <div className="container-page relative z-10 flex min-h-screen flex-col items-center justify-start px-4">
          <div className="relative flex min-h-screen w-full flex-col items-center justify-center">
            <div
              className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[28px]"
              style={{
                width: `${mediaWidth}px`,
                height: `${mediaHeight}px`,
                maxWidth: "94vw",
                maxHeight: "82vh",
                boxShadow: "0 30px 90px rgba(0, 0, 0, 0.25)",
              }}
            >
              {mediaType === "video" ? (
                <div className="relative h-full w-full">
                  <video
                    src={mediaSrc}
                    poster={posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover"
                  />
                  <motion.div
                    className="absolute inset-0 bg-black/35"
                    initial={{ opacity: 0.55 }}
                    animate={{ opacity: 0.5 - scrollProgress * 0.25 }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={mediaSrc}
                    alt={title || "Media content"}
                    className="h-full w-full object-cover"
                  />
                  <motion.div
                    className="absolute inset-0 bg-black/30"
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 0.55 - scrollProgress * 0.25 }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              )}

              <div className="absolute bottom-4 left-0 right-0 z-10 flex flex-col items-center text-center">
                {date && (
                  <p
                    className="font-hero-body text-sm uppercase tracking-[0.24em] text-[hsl(var(--hero-sand))]"
                    style={{ transform: `translateX(-${textTranslateX}px)` }}
                  >
                    {date}
                  </p>
                )}
                {scrollToExpand && (
                  <p
                    className="mt-2 font-hero-body text-xs uppercase tracking-[0.28em] text-[hsl(var(--hero-warm-white)/0.9)]"
                    style={{ transform: `translateX(${textTranslateX}px)` }}
                  >
                    {scrollToExpand}
                  </p>
                )}
              </div>
            </div>

            <div
              className={`relative z-10 flex w-full flex-col items-center gap-3 text-center ${
                textBlend ? "mix-blend-screen" : "mix-blend-normal"
              }`}
            >
              <motion.h2
                className="font-hero-heading text-4xl font-semibold text-[hsl(var(--hero-warm-white))] md:text-6xl lg:text-7xl"
                style={{ transform: `translateX(-${textTranslateX}px)` }}
              >
                {firstWord}
              </motion.h2>
              <motion.h2
                className="font-hero-heading text-4xl font-semibold text-[hsl(var(--hero-warm-white))] md:text-6xl lg:text-7xl"
                style={{ transform: `translateX(${textTranslateX}px)` }}
              >
                {restOfTitle}
              </motion.h2>
            </div>
          </div>
        </div>
      </section>

      <motion.section
        className="relative z-20 mt-[6vh] px-6 pb-12 md:mt-[8vh] md:px-8 md:pb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0.18 }}
        transition={{ duration: 0.4 }}
      >
        <div className="container-page">{children}</div>
      </motion.section>
    </div>
  );
};

export default ScrollExpandMedia;

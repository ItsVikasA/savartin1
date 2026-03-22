"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Move, Play, Sparkles, X } from "lucide-react";

export interface MediaItemType {
  id: number;
  type: "image" | "video";
  title: string;
  desc: string;
  url: string;
  span: string;
}

interface InteractiveBentoGalleryProps {
  mediaItems: MediaItemType[];
  title: string;
  description: string;
}

const MediaItem = ({
  item,
  className,
  onClick,
}: {
  item: MediaItemType;
  className?: string;
  onClick?: () => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsInView(entry.isIntersecting));
      },
      { root: null, rootMargin: "60px", threshold: 0.15 },
    );

    const current = videoRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    const handleVideoPlay = async () => {
      if (!videoRef.current || !isInView || !mounted) return;

      try {
        if (videoRef.current.readyState >= 3) {
          setIsBuffering(false);
          await videoRef.current.play();
          return;
        }

        setIsBuffering(true);
        await new Promise((resolve) => {
          if (videoRef.current) videoRef.current.oncanplay = resolve;
        });

        if (mounted && videoRef.current) {
          setIsBuffering(false);
          await videoRef.current.play();
        }
      } catch (error) {
        console.warn("Video playback failed:", error);
      }
    };

    if (isInView) {
      handleVideoPlay();
    } else if (videoRef.current) {
      videoRef.current.pause();
    }

    return () => {
      mounted = false;
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [isInView]);

  if (item.type === "video") {
    return (
      <div className={`${className} relative overflow-hidden`} onClick={onClick}>
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          playsInline
          muted
          loop
          preload="metadata"
          style={{
            opacity: isBuffering ? 0.82 : 1,
            transition: "opacity 0.2s",
            transform: "translateZ(0)",
            willChange: "transform",
          }}
        >
          <source src={item.url} type="video/mp4" />
        </video>
        <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white shadow-md backdrop-blur-sm">
          <Play className="h-3.5 w-3.5 fill-current" />
        </div>
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={item.url}
      alt={item.title}
      className={`${className} cursor-pointer object-cover`}
      onClick={onClick}
      loading="lazy"
      decoding="async"
    />
  );
};

interface GalleryModalProps {
  selectedItem: MediaItemType;
  isOpen: boolean;
  onClose: () => void;
  setSelectedItem: (item: MediaItemType | null) => void;
  mediaItems: MediaItemType[];
}

const GalleryModal = ({
  selectedItem,
  isOpen,
  onClose,
  setSelectedItem,
  mediaItems,
}: GalleryModalProps) => {
  const [dockPosition, setDockPosition] = useState({ x: 0, y: 0 });

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-[hsl(var(--hero-forest)/0.58)] backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      >
        <div
          className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] border"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--hero-warm-white) / 0.96) 0%, hsl(var(--hero-sand) / 0.18) 100%)",
            borderColor: "hsl(var(--hero-leaf) / 0.16)",
            boxShadow: "0 32px 120px -48px hsl(var(--hero-forest) / 0.65)",
          }}
        >
          <div className="flex-1 p-3 md:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedItem.id}
                className="relative mx-auto flex h-full max-h-[72vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-[24px] border"
                style={{
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.85)",
                }}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
              >
                <MediaItem item={selectedItem} className="h-full w-full bg-black/5 object-contain" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 md:p-6">
                  <h3 className="font-heading text-xl text-white md:text-2xl">{selectedItem.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-white/80 md:text-base">{selectedItem.desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            className="absolute right-3 top-3 rounded-full p-2 text-[hsl(var(--hero-forest))] backdrop-blur-sm"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.84)",
              border: "1px solid hsl(var(--hero-leaf) / 0.14)",
            }}
            onClick={onClose}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <X className="h-4 w-4" />
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.08}
        initial={false}
        animate={{ x: dockPosition.x, y: dockPosition.y }}
        onDragEnd={(_, info) => {
          setDockPosition((prev) => ({
            x: prev.x + info.offset.x,
            y: prev.y + info.offset.y,
          }));
        }}
        className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 touch-none"
      >
        <motion.div
          className="relative rounded-2xl border px-3 py-2 backdrop-blur-xl"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.28)",
            borderColor: "hsl(var(--hero-warm-white) / 0.22)",
            boxShadow: "0 20px 48px -34px hsl(var(--hero-forest) / 0.4)",
          }}
        >
          <div className="flex items-center gap-2">
            {mediaItems.map((item, index) => (
              <motion.div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedItem(item);
                }}
                style={{
                  zIndex: selectedItem.id === item.id ? 30 : mediaItems.length - index,
                }}
                className={`relative h-10 w-10 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl ${
                  selectedItem.id === item.id ? "ring-2 ring-white/70" : ""
                }`}
                initial={{ rotate: index % 2 === 0 ? -10 : 10 }}
                animate={{
                  scale: selectedItem.id === item.id ? 1.15 : 1,
                  rotate: selectedItem.id === item.id ? 0 : index % 2 === 0 ? -10 : 10,
                  y: selectedItem.id === item.id ? -6 : 0,
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 0,
                  y: -8,
                  transition: { type: "spring", stiffness: 380, damping: 24 },
                }}
              >
                <MediaItem item={item} className="h-full w-full" onClick={() => setSelectedItem(item)} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-white/15" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

const InteractiveBentoGallery: React.FC<InteractiveBentoGalleryProps> = ({
  mediaItems,
  title,
  description,
}) => {
  const [selectedItem, setSelectedItem] = useState<MediaItemType | null>(null);
  const [items, setItems] = useState(mediaItems);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <motion.h2
            className="font-heading text-3xl text-[hsl(var(--hero-forest))] md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {title}
          </motion.h2>
          <motion.p
            className="mt-3 max-w-2xl text-base leading-8 text-[hsl(var(--hero-forest)/0.74)] md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            {description}
          </motion.p>
        </div>

        <motion.div
          className="grid gap-3 sm:grid-cols-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          {[
            { icon: Sparkles, label: "Tap To Open" },
            { icon: Move, label: "Drag To Reorder" },
            { icon: Play, label: "Video + Photo Mix" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-[20px] border px-4 py-4"
              style={{
                backgroundColor: "hsl(var(--hero-warm-white) / 0.86)",
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
              }}
            >
              <Icon className="mb-2 h-4 w-4 text-[hsl(var(--hero-leaf))]" />
              <p className="font-body text-sm text-[hsl(var(--hero-forest)/0.76)]">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {selectedItem ? (
          <GalleryModal
            selectedItem={selectedItem}
            isOpen
            onClose={() => setSelectedItem(null)}
            setSelectedItem={setSelectedItem}
            mediaItems={items}
          />
        ) : (
          <motion.div
            className="grid auto-rows-[88px] grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-4 md:auto-rows-[88px]"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
          >
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                layoutId={`media-${item.id}`}
                className={`group relative cursor-move overflow-hidden rounded-[24px] border ${item.span}`}
                style={{
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 18px 40px -28px hsl(var(--hero-forest) / 0.28)",
                }}
                onClick={() => !isDragging && setSelectedItem(item)}
                variants={{
                  hidden: { y: 40, scale: 0.96, opacity: 0 },
                  visible: {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    transition: {
                      type: "spring",
                      stiffness: 320,
                      damping: 24,
                      delay: index * 0.04,
                    },
                  },
                }}
                whileHover={{ scale: 1.012 }}
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={1}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={(_, info) => {
                  setIsDragging(false);
                  const moveDistance = info.offset.x + info.offset.y;
                  if (Math.abs(moveDistance) <= 50) return;

                  const newItems = [...items];
                  const draggedItem = newItems[index];
                  const targetIndex =
                    moveDistance > 0
                      ? Math.min(index + 1, items.length - 1)
                      : Math.max(index - 1, 0);

                  newItems.splice(index, 1);
                  newItems.splice(targetIndex, 0, draggedItem);
                  setItems(newItems);
                }}
              >
                <MediaItem
                  item={item}
                  className="absolute inset-0 h-full w-full"
                  onClick={() => !isDragging && setSelectedItem(item)}
                />
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-3 md:p-4"
                  initial={{ opacity: 0.92 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <h3 className="relative line-clamp-1 font-body text-sm font-semibold text-white md:text-base">
                    {item.title}
                  </h3>
                  <p className="relative mt-1 line-clamp-2 text-[11px] text-white/76 md:text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveBentoGallery;

import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import InteractiveBentoGallery, { MediaItemType } from "@/components/ui/interactive-bento-gallery";

const mediaItems: MediaItemType[] = [
  {
    id: 1,
    type: "image",
    title: "Street-Side Care",
    desc: "Placeholder visual for daily feeding, monitoring, and care on the ground.",
    url: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
    span: "sm:col-span-1 sm:row-span-3 md:col-span-1 md:row-span-3",
  },
  {
    id: 2,
    type: "video",
    title: "Quiet Field Motion",
    desc: "A moving placeholder for future rescue footage, outreach activity, or campaign clips.",
    url: "https://cdn.pixabay.com/video/2024/07/24/222837_large.mp4",
    span: "col-span-1 sm:col-span-2 sm:row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Urban Green Edge",
    desc: "Placeholder for biodiversity-led neighbourhood documentation and city coexistence work.",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    span: "sm:col-span-2 sm:row-span-2 md:col-span-1 md:row-span-3",
  },
  {
    id: 4,
    type: "image",
    title: "Workshop Atmosphere",
    desc: "Replace with sessions, volunteer moments, legal workshops, or community meetings.",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    span: "sm:col-span-1 sm:row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    id: 5,
    type: "video",
    title: "Birdlife Placeholder",
    desc: "A video slot for avian rescue, habitat, or awareness-driven storytelling.",
    url: "https://cdn.pixabay.com/video/2020/07/30/46026-447087782_large.mp4",
    span: "sm:col-span-1 sm:row-span-2 md:col-span-1 md:row-span-3",
  },
  {
    id: 6,
    type: "image",
    title: "Canopy And Light",
    desc: "Use this space later for campaign captures, marches, or field interventions.",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    span: "sm:col-span-2 sm:row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    id: 7,
    type: "video",
    title: "Temple Street Rhythm",
    desc: "Reserved for ambient field footage, awareness drives, or event coverage.",
    url: "https://cdn.pixabay.com/video/2020/05/25/40130-424930032_large.mp4",
    span: "sm:col-span-1 sm:row-span-2 md:col-span-1 md:row-span-3",
  },
  {
    id: 8,
    type: "image",
    title: "Compassion In Public Space",
    desc: "Placeholder for coexistence visuals across homes, streets, institutions, and wards.",
    url: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
    span: "sm:col-span-2 sm:row-span-2 md:col-span-2 md:row-span-2",
  },
];

const GalleryPage = () => (
  <PageLayout>
    <HeroBanner
      pageTitle="Gallery"
      subtitle="Field moments, workshops, habitats, and placeholders for future Sahavarthin photo and video archives."
    />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.16) 48%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.46) 0%, transparent 72%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-[28rem] h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <div className="mx-auto mb-10 grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div
            className="rounded-[30px] border p-7 md:p-9"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
              boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.38)",
            }}
          >
            <p
              className="mb-4 font-hero-body text-xs uppercase tracking-[0.32em]"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Visual Archive
            </p>
            <h2
              className="mb-5 font-hero-heading text-4xl leading-[0.98] md:text-[3.5rem]"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              A gallery that feels
              <br />
              alive, movable,
              <br />
              and ready for
              <br />
              real field memory.
            </h2>
            <p
              className="max-w-2xl font-hero-body text-[16px] leading-[1.85] md:text-[17px]"
              style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
            >
              This section uses a draggable bento gallery so future uploads do not feel like a
              flat album. For now, it holds high-quality placeholders for rescues, civic
              action, awareness sessions, habitats, and coexistence-led storytelling.
            </p>
          </div>

          <div
            className="rounded-[30px] border p-5 md:p-6"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.88)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
              boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.3)",
            }}
          >
            <div className="grid grid-cols-2 gap-4">
              {["Rescues", "Workshops", "Community Dogs", "Habitats"].map((label) => (
                <div
                  key={label}
                  className="rounded-[22px] border px-4 py-8 text-center"
                  style={{
                    background:
                      "linear-gradient(145deg, hsl(var(--hero-sand) / 0.32), hsl(var(--hero-warm-white)))",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <span
                    className="font-hero-body text-xs uppercase tracking-[0.28em]"
                    style={{ color: "hsl(var(--hero-forest) / 0.72)" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mx-auto max-w-6xl rounded-[34px] border px-2 py-2 md:px-4 md:py-4"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.72)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 32px 80px -48px hsl(var(--hero-forest) / 0.3)",
          }}
        >
          <InteractiveBentoGallery
            mediaItems={mediaItems}
            title="Field Gallery, Reimagined"
            description="Open any frame to expand it, drag the tiles to rearrange the flow, and later replace these placeholders with Sahavarthin’s own photos and videos."
          />
        </div>
      </div>
    </section>
  </PageLayout>
);

export default GalleryPage;

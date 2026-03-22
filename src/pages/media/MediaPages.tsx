import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import CardGridSection from "@/components/sections/CardGridSection";
import VideoSection from "@/components/sections/VideoSection";
import SectionBlock from "@/components/sections/SectionBlock";
import CTABanner from "@/components/sections/CTABanner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import linkedInImage from "@/assets/LinkedIn.png";

const printMediaLinks = [
  "https://bangaloremirror.indiatimes.com/bangalore/civic/where-are-the-feeding-spots/articleshow/124831829.cms",
  "https://udayavani.com/specials/hounded-for-kindness-the-silent-battle-of-bengalurus-stray-dog-feeders-560672?lang=en",
  "https://www.deccanherald.com/india/karnataka/bengaluru/dog-attack-in-bengaluru-highlights-lapses-in-pet-handling-3885467",
  "https://www.thehindu.com/news/national/karnataka/animal-lovers-activists-protest-demand-effective-implementation-of-various-measures-for-stray-dogs-in-karnataka/article69971779.ece",
  "https://bangaloremirror.indiatimes.com/bangalore/cover-story/dont-bite-the-hands-that-feed/articleshow/127830467.cms",
  "https://salarnews.in/special-news/details/34314/apartment-locks-up-dog-without-giving-food-shelter",
  "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-how-to-protect-community-dogs-3615012",
  "https://www.newindianexpress.com/cities/bengaluru/2024/Oct/13/festival-of-dogs-to-be-celebrated-on-oct-17",
  "https://www.thehindu.com/news/national/karnataka/woman-booked-for-killing-pet-dog-in-bengaluru-apartment/article69749070.ece",
  "https://www.aninews.in/news/national/general-news/bengaluru-civic-body-to-celebrate-kukur-tihar-festival-of-dogs-on-oct-1720241012222702/",
  "https://www.deccanherald.com/india/karnataka/bengaluru/loud-crackers-more-strays-reported-missing-this-year-3778434",
  "https://newskarnataka.com/bengaluru/activists-march-in-bengaluru-to-oppose-sc-order-on-stray-dogs/17082025",
  "https://newstrailindia.com/inner.php?id=24411",
  "https://www.timesnownews.com/bengaluru/video-bengaluru-celebrates-kukur-tihar-why-dog-lovers-cant-miss-this-festival-article-114309510",
  "https://www.news9live.com/city/bengaluru/bengaluru-bbmp-to-impose-common-guidelines-in-societies-for-managing-stray-dogs-feeder-cards-to-be-issued-2505171",
  "https://www.deccanherald.com/india/karnataka/bengaluru/bbmp-signs-pact-to-spread-animal-awareness-2937439",
  "https://www.thehindu.com/news/cities/bangalore/bengaluru-civic-body-to-celebrate-festival-of-dogs-on-october-17/article68745781.ece",
  "https://timesofindia.indiatimes.com/city/bengaluru/animal-welfare-activists-protest-karnataka-governments-apathy-towards-stray-animals/articleshow/123488609.cms",
  "https://english.gujaratsamachar.com/news/national/bengaluru-civic-body-to-host-kukur-tihar-celebrating-coexistence-76734194621.html",
  "https://www.deccanherald.com/india/karnataka/bengaluru/activists-hail-bbmp-s-stray-dog-meal-plan-3632207",
  "https://bangaloremirror.indiatimes.com/bangalore/cover-story/anythings-pawsible/articleshow/109443432.cms",
  "https://aninews.in/news/national/general-news/bbmp-to-launch-daily-feeding-programme-for-stray-dogs-in-bengaluru20250711083458/",
  "https://www.scribd.com/document/960744039/Mirror-Bengaluru-04-12-2025",
  "https://newsfirstprime.com/bbmp-expands-campaign-to-feed-stray-dogs-with-hotel-food-across-bengaluru/",
  "https://www.newindianexpress.com/states/karnataka/2024/Oct/07/reining-in-strays-feeding-dogs-can-blunt-aggression",
  "https://www.countryandpolitics.in/2024/10/15/celebration-of-kukur-tiharon-17th-october-2024-by-bbmp-suralkar-vikas-kishore/",
  "https://bangaloremirror.indiatimes.com/bangalore/others/new-campaign-educates-citizens-on-animal-welfare/articleshow/118743186.cms",
  "https://www.deccanherald.com/india/karnataka/bengaluru/a-month-into-bbmp-s-feeding-plan-few-stray-dogs-continue-to-stay-feisty-3296473",
  "https://newskarnataka.com/bengaluru/karnataka-reports-3-1-lakh-dogbite-cases-in-2025-bengaluru-worst-hit/29082025",
  "https://bangaloremirror.indiatimes.com/bangalore/others/bengaluru-leads-with-robust-stray-management/articleshow/123311876.cms",
  "https://www.deccanherald.com/india/karnataka/bengaluru/mixed-reactions-for-bbmp-s-dog-feeding-initiative-3218776",
  "https://bangaloremirror.indiatimes.com/bangalore/others/dog-sop-draws-fire-from-animal-lovers/articleshow/125755540.cms",
  "https://www.deccanherald.com/india/karnataka/bengaluru/paws-for-peace-bbmp-launches-pilot-feeding-programme-for-bengalurus-stray-dogs-3237437",
  "https://bangaloremirror.indiatimes.com/bangalore/crime/cries-for-better-management-of-strays-after-womans-death/articleshow/112874956.cms",
  "https://www.deccanherald.com/india/karnataka/bengaluru/strays-cattle-worst-hit-by-hospitals-relocation-2836590",
  "https://timesofindia.indiatimes.com/city/bengaluru/designated-feeding-areas-for-stray-dogs/articleshow/110096467.cms",
  "https://timesofindia.indiatimes.com/city/bengaluru/stringschimes-to-keep-pigeons-away/articleshow/119338888.cms",
  "https://bangaloremirror.indiatimes.com/bangalore/civic/streeties-have-their-plates-full-thanks-to-bbmp-initiative/articleshow/115538601.cms",
  "https://www.deccanherald.com/india/karnataka/bengaluru/activists-in-bengaluru-oppose-supreme-courts-stray-dog-order-3684208",
  "https://timesofindia.indiatimes.com/city/bengaluru/how-they-care-for-community-dogs/articleshow/112755065.cms",
  "https://www.deccanherald.com/india/karnataka/ban-on-violent-breeds-harsh-activists-2984652",
  "https://bangaloremirror.indiatimes.com/bangalore/cover-story/rules-of-coexistence/articleshow/111969019.cms",
  "https://bangaloremirror.indiatimes.com/bangalore/cover-story/the-hand-that-feeds/articleshow/123474960.cms",
  "https://timesofindia.indiatimes.com/city/bengaluru/karnataka-records-3-1-lakh-dogbite-cases-in-2025-most-in-bengaluru-region/articleshow/123571070.cms",
  "https://bangaloremirror.indiatimes.com/bangalore/others/bbmp-to-expand-stray-dog-feeding-program/articleshow/121239838.cms",
  "https://bangaloremirror.indiatimes.com/bangalore/civic/tipper-tales-bbmp-autos-deliver-pawsitive-lessons/articleshow/112819939.cms",
  "https://timesofindia.indiatimes.com/city/bengaluru/stray-dogs-and-monkeys-create-chaos-at-bengalurus-victoria-hospital-safety-concerns-grow/articleshow/114743392.cms",
  "https://timesofindia.indiatimes.com/city/bengaluru/many-bengaluru-residential-complexes-have-to-deal-with-monkeys-snakes/articleshow/115585631.cms",
  "https://www.prajavani.net/district/bengaluru-city/bengaluru-dogs-festival-on-august-17-3004334",
  "https://kannada.news18.com/news/bengaluru-urban/bbmp-plan-for-chicken-dinner-rice-for-5000-dogs-in-bengaluru-sns-local18-ws-l-2126556.html",
  "https://klive.news/2024/10/15/53468/",
  "https://www.kannadaprabha.com/karnataka/2024/Oct/17/news-highlights-of-the-day-17-10-2024",
  "https://suddicircle.com/news/local.php?News=87",
  "https://bangaloremirror.indiatimes.com/bangalore/crime/women-dog-feeders-vulnerable-to-assault/articleshow/101806212.cms",
  "https://bangaloremirror.indiatimes.com/bangalore/others/reel-cute-but-dont-go-on-dog-shopping-spree/articleshow/91774291.cms",
  "https://www.deccanherald.com/metrolife/metrolife-your-bond-with-bengaluru/trust-seeks-support-for-animal-feeders-1221994.html",
];

const digitalMediaItems = [
  {
    type: "youtube",
    title: "Is Your Family At Risk? Watch This First #Kannadapodcast #Wilddogpodcast Ft Sadhana Hegde",
    url: "https://youtu.be/OUYgM6vgMDQ?si=sR-MLFd80PHYf7o6",
  },
  {
    type: "youtube",
    title: "Men’s Rights & Animal Welfare In India - Sadhana Hegde: Sahavarthin Welfare Trust",
    url: "https://youtu.be/ei1lnahegFY?si=ODSZJHmUATuKduuv",
  },
  {
    type: "youtube",
    title: "ಬೀದಿನಾಯಿಗಳ ಬಗ್ಗೆ ನಾಯಿ ಪ್ರಿಯರ ವಾದವೇನು? | Guarantee News",
    url: "https://youtu.be/r5sIq7HRna4?si=gkxCFWcirZVTC1yN",
  },
  {
    type: "youtube",
    title: "ನಾಯಿಗಳ ಪರ ನಿಂತ ಬಾಲಿವುಡ್, ಸ್ಯಾಂಡಲ್‌ವುಡ್‌ ಸ್ಟಾರ್ಸ್‌ | Guarantee News",
    url: "https://youtu.be/pAtgN3BUi14?si=ta4OPm5XqcBWs4xG",
  },
  {
    type: "youtube",
    title: "ರಾಜಧಾನಿಯಲ್ಲಿ ಮಿತಿಮೀರಿದ ಬೀದಿ ನಾಯಿಗಳ ಹಾವಳಿ..! | Guarantee News",
    url: "https://youtu.be/eVnYfoduWEg?si=JnYwKyN-ADYCZ2CF",
  },
  {
    type: "youtube",
    title: "Bengaluru: ಗುಬ್ಬು ವಾಸನೆ ಮಧ್ಯೆಯೇ ಮನೆಯಲ್ಲಿ Triparna ವಾಸ | Mahadevapura | Dog Incident | @newsfirst",
    url: "https://youtu.be/XgJiETLr8-c?si=GKHTaZC2Hns-etqc",
  },
  {
    type: "linkedin",
    title: "Sahavarthin LinkedIn Media Feature",
    url: "https://www.linkedin.com/in/sahavarthin-r-5736722a9/overlay/1704902489800/single-media-viewer/?profileId=ACoAAEpQn6cBNBDVSjbx5Co0nSzDswXtk5BAQO4",
  },
] as const;

const getYouTubeId = (url: string) => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "");
    }
    if (parsed.hostname.includes("youtube.com")) {
      return parsed.searchParams.get("v");
    }
    return null;
  } catch {
    return null;
  }
};

const sourceLabel = (url: string) => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return toTitleCase(host.split(".")[0].replace(/-/g, " "));
  } catch {
    return "Source";
  }
};

const customTitles: Record<string, string> = {
  "https://newstrailindia.com/inner.php?id=24411":
    "Curbing Rabies: Educating Community On Prevention & Responsible Animal Care The Key",
  "https://klive.news/2024/10/15/53468/":
    "Bangalore BBMP ಬಿಬಿಎಂಪಿಯಿಂದ ನಾಯಿಗಳ ಹಬ್ಬ",
  "https://suddicircle.com/news/local.php?News=87":
    "ಬಿಬಿಎಂಪಿಯಿಂದ 17ರಂದು ನಾಯಿಗಳ ಉತ್ಸವ (Kukur Tihar): ಸುರಳ್ಕರ್ ವಿಕಾಸ್ ಕಿಶೋರ್",
  "https://www.scribd.com/document/960744039/Mirror-Bengaluru-04-12-2025":
    "Dog SOP Draws Fire From Animal Lovers",
};

const toTitleCase = (value: string) =>
  value.replace(/\b([a-zA-Z][a-zA-Z']*)\b/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());

const titleFromUrl = (url: string) => {
  try {
    if (customTitles[url]) {
      return customTitles[url];
    }

    const parsed = new URL(url);
    const segments = parsed.pathname.split("/").filter(Boolean);

    let raw = segments.at(-1) || "";

    if (/^article\d+/i.test(raw) || /^articleshow$/i.test(raw) || /^\d[\d-]*$/i.test(raw)) {
      raw = segments.at(-2) || raw;
    }

    if (segments.includes("articleshow")) {
      const articleShowIndex = segments.indexOf("articleshow");
      raw = segments.at(articleShowIndex - 1) || raw;
    }

    raw = raw
      .replace(/\?.*$/, "")
      .replace(/\.(cms|html?|ece)$/i, "")
      .replace(/^article\d+/i, "")
      .replace(/[-_](articleshow|article)\d*$/i, "")
      .replace(/[-_]\d{4,}$/i, "")
      .replace(/\d{5,}$/g, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!raw) {
      raw = segments.at(-2) || parsed.hostname;
    }

    return toTitleCase(raw);
  } catch {
    return url;
  }
};

export const MediaCoverage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="In the Media" subtitle="Print Media" />

      <section
        ref={sectionRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.16) 50%, hsl(var(--hero-warm-white)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.5) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-[36rem] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 gap-8 items-start mb-12">
              <div
                className="rounded-[30px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.38)",
                }}
              >
                <p
                  className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
                  style={{ color: "hsl(var(--hero-leaf))" }}
                >
                  Print Media Archive
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-end">
                  <h2
                    className="font-hero-heading text-4xl md:text-[3.5rem] leading-[1.04] mb-0"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    A press trail of coexistence, conflict, and civic change.
                  </h2>
                  <p
                    className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] max-w-none mb-0"
                    style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                  >
                    This page gathers print and publication coverage around feeding rights,
                    policy, civic action, dog management, cruelty cases, and public
                    awareness. Every entry below is a live hyperlink.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="rounded-[30px] border p-6 md:p-8"
              style={{
                backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
                boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.34)",
              }}
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p
                    className="font-hero-body text-xs uppercase tracking-[0.32em] mb-2"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    All Links
                  </p>
                  <h3
                    className="font-hero-heading text-3xl md:text-[2.6rem] leading-[1.02]"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    Print media ledger
                  </h3>
                </div>
                <div
                  className="rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em]"
                  style={{
                    borderColor: "hsl(var(--hero-leaf) / 0.14)",
                    backgroundColor: "hsl(var(--hero-sand) / 0.2)",
                    color: "hsl(var(--hero-forest) / 0.62)",
                  }}
                >
                  Click any entry to open source
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {printMediaLinks.map((url, index) => (
                  <motion.a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.015 * Math.min(index, 16) }}
                    className="group rounded-[22px] border p-5 transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor:
                        index % 3 === 0
                          ? "hsl(var(--hero-sand) / 0.24)"
                          : index % 3 === 1
                            ? "hsl(var(--hero-warm-white))"
                            : "hsl(var(--hero-warm-white) / 0.88)",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      boxShadow: "0 16px 36px -28px hsl(var(--hero-forest) / 0.25)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <span
                        className="font-hero-heading text-3xl leading-none"
                        style={{ color: "hsl(var(--hero-saffron) / 0.82)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.22em]"
                        style={{
                          borderColor: "hsl(var(--hero-leaf) / 0.14)",
                          color: "hsl(var(--hero-forest) / 0.58)",
                        }}
                      >
                        {sourceLabel(url)}
                      </span>
                    </div>

                    <p
                      className="font-hero-heading text-2xl leading-[1.08] mb-3 break-words"
                      style={{ color: "hsl(var(--hero-forest))" }}
                    >
                      {titleFromUrl(url) || `Print media item ${index + 1}`}
                    </p>

                    <div className="flex items-center justify-between gap-4">
                      <p
                        className="font-hero-body text-xs leading-[1.65] break-all max-w-[80%]"
                        style={{ color: "hsl(var(--hero-forest) / 0.62)" }}
                      >
                        {url}
                      </p>
                      <ExternalLink
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: "hsl(var(--hero-leaf))" }}
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        id="print-media-cta"
        title="Explore More Media Coverage"
        buttonLabel="Contact Us"
        buttonHref="/contact"
      />
    </PageLayout>
  );
};

export const MediaVideos = () => (
  <PageLayout>
    <HeroBanner pageTitle="In the Media" subtitle="Digital Media" />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.14) 50%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.5) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-[34rem] h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-8 items-start mb-12">
          <div
            className="rounded-[30px] border p-7 md:p-9"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
              borderColor: "hsl(var(--hero-leaf) / 0.14)",
              boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.38)",
            }}
          >
            <p
              className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
              style={{ color: "hsl(var(--hero-leaf))" }}
            >
              Digital Media Archive
            </p>
            <h2
              className="font-hero-heading text-4xl md:text-[3.4rem] leading-[0.98] mb-6"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              Screen voices,
              <br />
              interviews,
              <br />
              debates,
              <br />
              and platform traces.
            </h2>
            <p
              className="font-hero-body text-[16px] md:text-[17px] leading-[1.85] max-w-xl"
              style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
            >
              This page gathers interviews, civic debate clips, channel discussions, and
              social media visibility around coexistence, stray animal policy, and urban
              advocacy. Watch directly below or open the original source.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {digitalMediaItems
            .filter((item) => item.type === "youtube")
            .map((item, index) => {
              const videoId = getYouTubeId(item.url);
              return (
                <article
                  key={item.url}
                  className="rounded-[28px] border p-5 md:p-6"
                  style={{
                    backgroundColor:
                      index % 2 === 0 ? "hsl(var(--hero-warm-white) / 0.92)" : "hsl(var(--hero-sand) / 0.22)",
                    borderColor: "hsl(var(--hero-leaf) / 0.14)",
                    boxShadow: "0 20px 48px -34px hsl(var(--hero-forest) / 0.3)",
                  }}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-hero-heading text-3xl" style={{ color: "hsl(var(--hero-saffron) / 0.82)" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.22em]"
                      style={{
                        borderColor: "hsl(var(--hero-leaf) / 0.14)",
                        color: "hsl(var(--hero-forest) / 0.58)",
                      }}
                    >
                      YouTube
                    </span>
                  </div>
                  <AspectRatio ratio={16 / 9}>
                    {videoId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full rounded-[20px] border"
                        style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)" }}
                      />
                    ) : (
                      <div
                        className="h-full w-full rounded-[20px] border flex items-center justify-center"
                        style={{
                          borderColor: "hsl(var(--hero-leaf) / 0.14)",
                          backgroundColor: "hsl(var(--hero-sand) / 0.2)",
                        }}
                      >
                        Video unavailable
                      </div>
                    )}
                  </AspectRatio>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p
                        className="font-hero-body text-[10px] uppercase tracking-[0.22em] mb-2"
                        style={{ color: "hsl(var(--hero-leaf) / 0.78)" }}
                      >
                        {sourceLabel(item.url)} · Video
                      </p>
                      <p className="font-hero-heading text-2xl leading-[1.08]" style={{ color: "hsl(var(--hero-forest))" }}>
                        {item.title}
                      </p>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm shrink-0"
                      style={{ color: "hsl(var(--hero-leaf))" }}
                    >
                      Open
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              );
            })}
        </div>

        <div
          className="rounded-[30px] border p-7 md:p-8"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.34)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 items-start">
            <div>
              <p
                className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
                style={{ color: "hsl(var(--hero-leaf))" }}
              >
                Social Feature
              </p>
              <h3
                className="font-hero-heading text-3xl md:text-[2.6rem] leading-[1.04] mb-4"
                style={{ color: "hsl(var(--hero-forest))" }}
              >
                LinkedIn visibility and long-form platform presence.
              </h3>
              <p
                className="font-hero-body text-[16px] leading-[1.8] mb-5"
                style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
              >
                
              </p>
              <a
                href={digitalMediaItems.find((item) => item.type === "linkedin")?.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm"
                style={{
                  borderColor: "hsl(var(--hero-leaf) / 0.16)",
                  color: "hsl(var(--hero-forest))",
                  backgroundColor: "hsl(var(--hero-sand) / 0.22)",
                }}
              >
                Open LinkedIn Feature
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div
              className="rounded-[24px] border p-5"
              style={{
                background:
                  "linear-gradient(145deg, hsl(var(--hero-sand) / 0.26), hsl(var(--hero-warm-white)))",
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
              }}
            >
              <AspectRatio ratio={16 / 9}>
                <img
                  src={linkedInImage}
                  alt="LinkedIn media visual"
                  className="h-full w-full rounded-[20px] border object-cover"
                  style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)" }}
                  loading="lazy"
                />
              </AspectRatio>
            </div>
          </div>
        </div>

      </div>
    </section>

    <CTABanner
      id="digital-media-cta"
      title="Explore Sahavarthin Across Platforms"
      buttonLabel="Contact Us"
      buttonHref="/contact"
    />
  </PageLayout>
);

export const PressMentions = () => (
  <PageLayout>
    <HeroBanner pageTitle="Press Mentions" />
    <CardGridSection id="press-grid" title="[Press Mentions]" count={6} />
  </PageLayout>
);

export const Publications = () => (
  <PageLayout>
    <HeroBanner pageTitle="Publications & Library" />
    <SectionBlock id="publications-filters" title="[Category Filters]" />
    <CardGridSection id="publications-grid" title="[Publications]" count={6} variant="muted" />
  </PageLayout>
);

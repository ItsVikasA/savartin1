import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const founderParagraphs = [
  "Thank you for visiting our website to know more about Sahavarthin which in itself is a first step towards choosing coexistence.",
  "An average human being has about 6000 - 60000 thoughts per day. Today we were one of those thoughts. But animals and birds don’t make it to this thought list if they are not food - cloth - leather - transport or entertainment.",
  "Except human beings, all other species are doers and givers. Even with the shortest life span, animals and birds give their best and die. The birth of a baby, the naming ceremony, upanayanam, marriage and birth again is the cycle of life for a human. But for most of the animals and birds around it is birth - suffering - survival - killed.",
  "We are in 2026. It’s been 200,000 years since humans evolved & the development of complex culture, language, and advanced tools, marking a transition to modern human behaviour [behavioural modernity], occurred around 50,000 years ago. We have developed multitudes of technology, tools and theories. Sadly, amongst all inventions, we could never invent or preserve kindness and compassion for anybody beyond ourselves.",
  "After spending more than a decade and a half of working and selling tools and services in corporate world, I decided to take a plunge to build a compassionate India by using my skills, my voice and my time to speak and fight for animals and birds around us who are largely ignored & invisible.",
  "Charity doesn’t have to be for humans only. Environment doesn’t mean wildlife only. Animals need not mean the one that can be used only. India needs to unlearn and learn coexistence, ecosystem management along with population management in a scientific way.",
  "As a native of Bengaluru, I am a witness to our garden city wilting day by day. Armed with a team of individuals who are as passionate as I am, we are working tirelessly in building safe space for humans and non-humans who are both essential components of a healthy and thriving ecosystem.",
  "We are confident that our efforts will definitely inspire more people to choose kindness over elimination, knowledge over indifference, ownership over passing over in the next decade",
  "Your support in any form to amplify our effort is always welcome.",
];

const keyStats = [
  "350+ feeders supported in Bengaluru",
  "More than 75K handouts distributed in various events encouraging compassion for animals.",
  "Supported in concept – design and execution of over 50+ street plays & 200+ flash mobs across Bengaluru with BBMP & Brando communications",
  "60+ queries handled through our helpline daily",
  "25+ Dedicated awareness sessions conducted in RWAs, Hospital, Tech Parks",
  "50+ RWAs assisted in feeding spot assignment and conflict resolution related to dog issues.",
  "15+ workshops conducted for feeders, pet parents, officials in various platforms",
  "Community animals’ guidelines has helped reduce over 50% of the issues stemming in apartments on animal management in Bengaluru.",
  "Over 350+ cows rescued from slaughter in and around Bengaluru.",
  "25+ extreme animal cruelty cases handled, pet bans revoked",
];

const HighlightPageShell = ({ title, children }: { title: string; children: ReactNode }) => (
  <PageLayout>
    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.14) 100%)",
      }}
    >
      <div className="container-page px-6 md:px-8 lg:px-12">
        <div
          className="mx-auto max-w-5xl rounded-[30px] border p-6 md:p-9"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 24px 60px -38px hsl(var(--hero-forest) / 0.3)",
          }}
        >
          <Link
            to="/"
            className="home-cta inline-flex items-center gap-2 border mb-6"
            style={{
              borderColor: "hsl(var(--hero-leaf) / 0.2)",
              color: "hsl(var(--hero-forest))",
              backgroundColor: "hsl(var(--hero-sand) / 0.18)",
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="home-h2 mb-6" style={{ color: "hsl(var(--hero-forest))" }}>
            {title}
          </h1>
          {children}
        </div>
      </div>
    </section>
  </PageLayout>
);

export const OurFightInSCPage = () => (
  <HighlightPageShell title="Our fight in SC">
    <p className="home-body mb-6" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
      Check out the video of Sahavarthin in SC about Stray dogs matter:
    </p>
    <Link
      to="/media/videos"
      className="home-cta inline-flex items-center gap-2 border"
      style={{
        borderColor: "hsl(var(--hero-leaf) / 0.2)",
        color: "hsl(var(--hero-forest))",
        backgroundColor: "hsl(var(--hero-sand) / 0.18)",
      }}
    >
      Open Video
      <ExternalLink className="h-4 w-4" />
    </Link>
  </HighlightPageShell>
);

export const SahavarthinSoFarPage = () => (
  <HighlightPageShell title="Sahavarthin so far">
    <p className="home-body mb-6" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
      A success story of coexistence
    </p>
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
      {keyStats.map((stat) => (
        <li
          key={stat}
          className="py-3 border-b"
          style={{ borderColor: "hsl(var(--hero-leaf) / 0.16)" }}
        >
          <p className="home-body" style={{ color: "hsl(var(--hero-forest) / 0.78)" }}>
            {stat}
          </p>
        </li>
      ))}
    </ul>
  </HighlightPageShell>
);

export const FounderSpeaksPage = () => (
  <HighlightPageShell title="Founder Speaks">
    <div className="space-y-5">
      {founderParagraphs.map((text) => (
        <p key={text} className="home-body" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
          {text}
        </p>
      ))}
    </div>
  </HighlightPageShell>
);

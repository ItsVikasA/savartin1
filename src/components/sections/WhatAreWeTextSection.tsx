import { Link } from "react-router-dom";

const highlights = [
  {
    id: 1,
    title: "Our fight in SC",
    description: "Check out the video of Sahavarthin in SC about Stray dogs matter.",
    href: "/highlights/our-fight-in-sc",
  },
  {
    id: 2,
    title: "Sahavarthin so far",
    description: "A success story of coexistence",
    href: "/highlights/sahavarthin-so-far",
  },
  {
    id: 3,
    title: "Founder Speaks",
    description: "Thank you for visiting our website to know more about Sahavarthin.",
    href: "/highlights/founder-speaks",
  },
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

const WhatAreWeTextSection = () => {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.14) 100%)",
      }}
    >
      <div className="container-page px-6 md:px-8 lg:px-12">
        <div
          className="mx-auto max-w-6xl rounded-[34px] border px-6 py-7 md:px-8 md:py-9"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.32)",
          }}
        >
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>

              <h2 className="home-h2 mb-0" style={{ color: "hsl(var(--hero-forest))" }}>
                Sahavarthin Highlights
              </h2>
            </div>
            <Link
              to="/about/story"
              className="home-cta inline-flex border"
              style={{
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
                color: "hsl(var(--hero-forest))",
                backgroundColor: "hsl(var(--hero-sand) / 0.18)",
              }}
            >
              Explore About Us
            </Link>
          </div>

          <p className="home-h3 mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Top 3
          </p>
          <div className="mb-8 overflow-x-auto pb-2">
            <div className="flex gap-4 min-w-full snap-x snap-mandatory">
              {highlights.map((item) => (
                <article
                  key={item.id}
                  className="snap-start min-w-[280px] md:min-w-0 md:flex-1 rounded-[24px] border p-5 md:p-6 flex flex-col"
                  style={{
                    borderColor: "rgba(232,220,196,0.22)",
                    background:
                      "linear-gradient(160deg, #1A4D2E 0%, #2C5F2D 100%)",
                  }}
                >
                  <p className="home-small uppercase tracking-[0.26em] mb-2" style={{ color: "#E8DCC4" }}>
                    {String(item.id).padStart(2, "0")} / 03
                  </p>
                  <h4 className="home-h3 mb-3" style={{ color: "#F5F1E8" }}>
                    {item.title}
                  </h4>
                  <p className="home-small mb-5" style={{ color: "#E8DCC4" }}>
                    {item.description}
                  </p>
                  <Link
                    to={item.href}
                    className="home-cta inline-flex items-center justify-center border mt-auto"
                    style={{
                      borderColor: "rgba(232,220,196,0.35)",
                      color: "#F5F1E8",
                      backgroundColor: "rgba(245,241,232,0.12)",
                    }}
                  >
                    Read more
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mx-auto mt-8 max-w-6xl rounded-[34px] border px-6 py-7 md:px-8 md:py-9"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.32)",
          }}
        >
          <h2 className="home-h2 mb-8" style={{ color: "hsl(var(--hero-forest))" }}>
            OUR WORK IN A NUTSHELL
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {keyStats.map((stat) => (
              <li
                key={stat}
                className="py-4 border-b"
                style={{ borderColor: "hsl(var(--hero-leaf) / 0.16)" }}
              >
                <p className="home-body" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
                  {stat}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhatAreWeTextSection;

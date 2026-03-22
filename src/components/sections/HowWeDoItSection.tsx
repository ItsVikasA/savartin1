import { Link } from "react-router-dom";

const goals = [
  {
    title: "Protect The Core",
    text: "Empower animal caretakers with support, legal clarity, and grassroots conflict resolution.",
  },
  {
    title: "Strengthen Basic Support",
    text: "Push last-mile medical access for animals, especially in remote and under-served regions.",
  },
  {
    title: "Be Their Voice",
    text: "Take animal concerns into government forums, policy conversations, and legal intervention when needed.",
  },
  {
    title: "Rightful Benefits",
    text: "Monitor whether public animal programs are implemented rather than left as paper promises.",
  },
  {
    title: "Advocate Coexistence",
    text: "Build long-term public awareness around biodiversity, urban planning, and compassion-led civic life.",
  },
];

const HowWeDoItSection = () => {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.1) 48%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.4) 0%, transparent 72%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-10 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <div
          className="mx-auto max-w-6xl rounded-[34px] border px-6 py-7 md:px-8 md:py-9"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.28)",
          }}
        >
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 font-hero-body text-xs uppercase tracking-[0.32em]" style={{ color: "hsl(var(--hero-leaf))" }}>
                About Us Summary
              </p>
              <h2 className="mb-4 font-hero-heading text-4xl leading-[1.02] md:text-[3.5rem]" style={{ color: "hsl(var(--hero-forest))" }}>
                How we turn concern into a working structure.
              </h2>
              <p className="font-hero-body text-[16px] leading-[1.9] md:text-[17px]" style={{ color: "hsl(var(--hero-forest) / 0.74)" }}>
                Sahavarthin organizes its work under five goals so action does not remain
                reactive or fragmented. The structure moves from immediate feeder support
                and medical access to legal advocacy, public accountability, and long-term
                coexistence education.
              </p>
            </div>

            <Link
              to="/about/team"
              className="inline-flex rounded-full border px-5 py-3 font-hero-body text-sm"
              style={{
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
                color: "hsl(var(--hero-forest))",
                backgroundColor: "hsl(var(--hero-sand) / 0.18)",
              }}
            >
              Read Full Framework
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {goals.map((goal, index) => (
              <div
                key={goal.title}
                className={`rounded-[24px] border px-5 py-5 md:px-6 md:py-6 ${
                  index === 4 ? "md:col-span-2" : ""
                }`}
                style={{
                  backgroundColor:
                    index % 2 === 0 ? "hsl(var(--hero-warm-white) / 0.84)" : "hsl(var(--hero-sand) / 0.14)",
                  borderColor: "hsl(var(--hero-leaf) / 0.12)",
                }}
              >
                <p className="mb-2 font-hero-heading text-2xl md:text-[2rem]" style={{ color: "hsl(var(--hero-forest))" }}>
                  {goal.title}
                </p>
                <p className="font-hero-body text-[15px] leading-[1.8] md:text-base" style={{ color: "hsl(var(--hero-forest) / 0.72)" }}>
                  {goal.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-[24px] border px-5 py-5 md:px-6" style={{ backgroundColor: "hsl(var(--hero-forest) / 0.03)", borderColor: "hsl(var(--hero-leaf) / 0.12)" }}>
            <p className="font-hero-body text-[16px] leading-[1.85] md:text-[17px]" style={{ color: "hsl(var(--hero-forest) / 0.76)" }}>
              The larger goal is a long-term shift in socio-environmental responsibility:
              moving citizens, institutions, and local systems from conflict and neglect
              toward informed, durable coexistence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeDoItSection;

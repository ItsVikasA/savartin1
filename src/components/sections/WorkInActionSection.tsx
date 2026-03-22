import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";

const WorkInActionSection = () => {
  const marqueeTestimonials = testimonials.map((item) => ({
    author: {
      name: item.authorName,
      handle: item.authorHandle,
      avatar: item.avatar,
      gender: item.gender,
    },
    text: item.quote,
  }));

  return (
    <section
      className="relative overflow-hidden pt-8 pb-14 md:pt-10 md:pb-16"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.12) 46%, hsl(var(--hero-warm-white)) 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.42) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-10 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
      />

      <div className="container-page px-6 md:px-8 lg:px-12">
        <div
          className="mx-auto max-w-6xl rounded-[34px] border px-4 py-3 md:px-6 md:py-5"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.76)",
            borderColor: "hsl(var(--hero-leaf) / 0.14)",
            boxShadow: "0 30px 80px -48px hsl(var(--hero-forest) / 0.28)",
          }}
        >
          <TestimonialsSection
            title="Voices From The Ground"
            description="These testimonials come directly from the full Testimonials page: feeders, residents, workshop participants, and community members who received real support during conflict, harassment, legal escalation, and rescue-related distress."
            testimonials={marqueeTestimonials}
          />

          <div className="flex justify-center pb-6 md:pb-8">
            <Link
              to="/testimonials"
              className="home-cta inline-flex items-center gap-2 border"
              style={{
                borderColor: "hsl(var(--hero-leaf) / 0.14)",
                color: "hsl(var(--hero-leaf))",
                backgroundColor: "hsl(var(--hero-sand) / 0.16)",
              }}
            >
              Read All Testimonials
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkInActionSection;

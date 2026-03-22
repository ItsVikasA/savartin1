import { cn } from "@/lib/utils";
import { TestimonialAuthor, TestimonialCard } from "@/components/ui/testimonial-card";

interface TestimonialsSectionProps {
  title: string;
  description: string;
  testimonials: Array<{
    author: TestimonialAuthor;
    text: string;
    href?: string;
  }>;
  className?: string;
}

export function TestimonialsSection({
  title,
  description,
  testimonials,
  className,
}: TestimonialsSectionProps) {
  return (
    <section
      className={cn("py-6 sm:py-10 md:py-12 px-0 text-foreground", className)}
      style={{ backgroundColor: "transparent" }}
    >
      <div className="mx-auto flex max-w-container flex-col items-center gap-6 text-center sm:gap-10">
        <div className="flex flex-col items-center gap-4 px-4 sm:gap-6">
          <h2
            className="home-h2 max-w-[820px]"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            {title}
          </h2>
          <p
            className="home-body max-w-[720px]"
            style={{ color: "hsl(var(--hero-forest) / 0.66)" }}
          >
            {description}
          </p>
        </div>

        <div className="group relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:140s]">
            <div
              className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row"
              style={{ animationPlayState: "running" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.animationPlayState = "paused";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.animationPlayState = "running";
              }}
            >
              {[...Array(6)].map((_, setIndex) =>
                testimonials.map((testimonial, i) => (
                  <TestimonialCard key={`${setIndex}-${i}`} {...testimonial} />
                )),
              )}
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 sm:block"
            style={{ background: "linear-gradient(to right, hsl(var(--hero-warm-white)) 0%, transparent 100%)" }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 sm:block"
            style={{ background: "linear-gradient(to left, hsl(var(--hero-warm-white)) 0%, transparent 100%)" }}
          />
        </div>
      </div>
    </section>
  );
}

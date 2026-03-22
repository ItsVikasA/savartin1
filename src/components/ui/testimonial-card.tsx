import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface TestimonialAuthor {
  name: string;
  handle: string;
  avatar: string;
  gender?: "M" | "F";
}

export interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  href?: string;
  className?: string;
}

export function TestimonialCard({ author, text, href, className }: TestimonialCardProps) {
  const Card = href ? "a" : "div";
  const initials = author.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const placeholderAvatar = `https://placehold.co/80x80/F5F1E8/2C5F2D?text=${initials}`;

  return (
    <Card
      {...(href ? { href } : {})}
      className={cn(
        "flex h-[400px] max-w-[320px] flex-col rounded-[24px] border p-5 text-start transition-colors duration-300 sm:h-[420px] sm:max-w-[340px] sm:p-6 home-hover-scale",
        className,
      )}
      style={{
        background: "linear-gradient(180deg, hsl(var(--hero-warm-white) / 0.96), hsl(var(--hero-sand) / 0.18))",
        borderColor: "hsl(var(--hero-leaf) / 0.14)",
        boxShadow: "0 18px 36px -30px hsl(var(--hero-forest) / 0.28)",
      }}
    >
      <div className="flex items-center gap-3">
        <Avatar
          className="h-12 w-12 border"
          style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
        >
          <AvatarImage
            src={placeholderAvatar}
            alt={`[Portrait placeholder for ${author.name}]`}
          />
          <AvatarFallback
            className="font-hero-body text-sm font-semibold"
            style={{ backgroundColor: "#F5F1E8", color: "#2C5F2D" }}
          >
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col items-start">
          <h3 className="font-hero-body text-base font-semibold leading-tight text-[hsl(var(--hero-forest))]">
            {author.name}
          </h3>
          <p className="home-small uppercase tracking-[0.08em] text-[hsl(var(--hero-forest)/0.6)]">{author.handle}</p>
        </div>
      </div>
      <p className="mt-4 home-body text-[hsl(var(--hero-forest)/0.78)] line-clamp-10">
        {text}
      </p>
    </Card>
  );
}

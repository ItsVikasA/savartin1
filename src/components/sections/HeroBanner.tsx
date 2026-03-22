import { useLocation } from "react-router-dom";
import villageBg01 from "@/assets/BGImages/village-bg-01.jpeg";
import villageBg02 from "@/assets/BGImages/village-bg-02.jpeg";
import villageBg03 from "@/assets/BGImages/village-bg-03.jpeg";
import villageBg04 from "@/assets/BGImages/village-bg-04.jpeg";
import villageBg05 from "@/assets/BGImages/village-bg-05.jpeg";
import villageBg06 from "@/assets/BGImages/village-bg-06.jpeg";
import villageBg07 from "@/assets/BGImages/village-bg-07.jpg";
import villageBg08 from "@/assets/BGImages/village-bg-08.jpg";

interface HeroBannerProps {
  pageTitle: string;
  subtitle?: string;
}

const heroBackgrounds = [
  villageBg01,
  villageBg02,
  villageBg03,
  villageBg04,
  villageBg05,
  villageBg06,
  villageBg07,
  villageBg08,
];

const getBackgroundForPath = (path: string) => {
  let hash = 0;
  for (let i = 0; i < path.length; i += 1) {
    hash = (hash << 5) - hash + path.charCodeAt(i);
    hash |= 0;
  }
  return heroBackgrounds[Math.abs(hash) % heroBackgrounds.length];
};

const HeroBanner = ({ pageTitle, subtitle }: HeroBannerProps) => {
  const { pathname } = useLocation();
  const backgroundImage = getBackgroundForPath(pathname);

  return (
    <section
      className="relative py-20 md:py-28 px-4 lg:px-8"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(16, 42, 29, 0.72), rgba(25, 66, 44, 0.52)), url(${backgroundImage})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container-page relative z-10 text-center">
        <h1 className="font-heading text-3xl md:text-5xl text-primary-foreground mb-4">{pageTitle}</h1>
        {subtitle && <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
};

export default HeroBanner;

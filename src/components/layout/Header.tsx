import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { useIsMobile } from "@/hooks/use-mobile";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) { setVisible(true); return; }
    const onScroll = () => {
      const currentY = window.scrollY;
      setVisible(currentY < lastScrollY.current || currentY < 10);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  return (
    <header
      className="sticky top-0 z-50 transition-transform duration-300"
      style={{
        backgroundColor: "#FBF8F2",
        borderBottom: "1px solid #E6DFCF",
        transform: !visible && isMobile ? "translateY(-100%)" : "translateY(0)",
      }}
    >
      <div
        className="mx-auto grid w-full max-w-[1680px] grid-cols-[auto_1fr_auto] items-center gap-6 px-5 md:px-8 lg:px-10"
        style={{
          minHeight: isMobile ? "76px" : "98px",
        }}
      >
        {/* Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-3 md:gap-4">
          <div
            className="flex items-center justify-center rounded-[18px] border p-1.5 md:p-2"
            style={{
              backgroundColor: "#FBF8F2",
              borderColor: "rgba(62,122,94,0.14)",
            }}
          >
            <img
              src={logo}
              alt="Sahavarthin Animal Welfare Trust"
              className="h-12 w-12 object-contain md:h-[60px] md:w-[60px]"
            />
          </div>
          <div className="hidden min-w-0 sm:block">
            <span className="block font-heading text-[1.9rem] leading-none" style={{ color: "hsl(var(--hero-forest))" }}>
              Sahavarthin
            </span>
            <span className="mt-2 block text-[10px] uppercase tracking-[0.34em] font-medium" style={{ color: "hsl(var(--hero-leaf))" }}>
              PROTECT AND COEXIST
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-w-0 justify-self-center lg:block">
          <MegaMenu />
        </nav>

        {/* Actions */}
        <div className="flex items-center justify-self-end gap-3">
          <Button
            asChild
            className="hidden sm:inline-flex text-white hover:brightness-90"
            style={{
              backgroundColor: "#3E7A5E",
              borderRadius: "999px",
              paddingInline: "22px",
              height: isMobile ? "40px" : "50px",
            }}
          >
            <Link to="/donate">
              Donate
            </Link>
          </Button>
          <button
            className="lg:hidden rounded-full p-2.5 text-foreground"
            style={{ backgroundColor: "rgba(230,216,182,0.28)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
};

export default Header;

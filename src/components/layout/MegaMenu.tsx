import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const HOVER_BG = "#E6D8B6";
const ACTIVE_BG = "#E6D8B6";
const ACTIVE_TEXT = "#0A2419"; 
const TEXT_COLOR = "#0D1A14"; 

const aboutLinks = [
  { label: "Why Sahavarthin", href: "/about/story" },
  { label: "What Are We", href: "/about/vision" },
  { label: "How we do it", href: "/about/team" },
  { label: "About the Founder", href: "/about/people" },
];

const goalsLinks = [
  { label: "Protect the Core", href: "/our-work/empower-caretakers" },
  { label: "Strengthen basic support", href: "/our-work/medical-support" },
  { label: "Be their Voice", href: "/our-work/legal-advocacy" },
  { label: "Rightful Benefits", href: "/our-work/government" },
  { label: "Advocate Coexistence", href: "/our-work/education" },
];

const mediaLinks = [
  { label: "Print Media", href: "/media/coverage" },
  { label: "Digital Media", href: "/media/videos" },
];

const NavDropdown = ({
  label,
  links,
  basePath,
}: {
  label: string;
  links: { label: string; href: string }[];
  basePath: string;
}) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();
  const isActive = location.pathname.startsWith(basePath);

  const handleEnter = () => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[16px] font-semibold transition-all duration-200"
        style={{
          color: isActive ? ACTIVE_TEXT : TEXT_COLOR,
          backgroundColor: isActive || open ? ACTIVE_BG : "transparent",
        }}
        onMouseEnter={(e) => {
          if (!isActive) e.currentTarget.style.backgroundColor = HOVER_BG;
        }}
        onMouseLeave={(e) => {
          if (!isActive && !open) e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        {label}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className="ml-0.5 mt-px transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
      <div
        className="absolute left-0"
        style={{
          top: "calc(100% + 8px)",
          minWidth: "280px",
          zIndex: 50,
          backgroundColor: "#FBF8F2",
          border: "1px solid #E6DFCF",
          borderRadius: "14px",
          boxShadow: "0 14px 30px -22px rgba(31,77,58,0.22)",
        }}
      >
          <ul className="py-2">
            {links.map((link) => {
              const isLinkActive = location.pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="mx-2 block rounded-xl px-4 py-3 text-[15px] transition-all duration-150"
                    style={{
                      color: isLinkActive ? ACTIVE_TEXT : TEXT_COLOR,
                      backgroundColor: isLinkActive ? ACTIVE_BG : "transparent",
                      fontWeight: isLinkActive ? 600 : 400,
                    }}
                    onMouseEnter={(e) => {
                      if (!isLinkActive) e.currentTarget.style.backgroundColor = HOVER_BG;
                    }}
                    onMouseLeave={(e) => {
                      if (!isLinkActive) e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

const NavLink = ({ label, href }: { label: string; href: string }) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <Link
      to={href}
      className="rounded-xl px-3.5 py-2.5 text-[16px] font-semibold transition-all duration-200"
      style={{
        color: isActive ? ACTIVE_TEXT : TEXT_COLOR,
        backgroundColor: isActive ? ACTIVE_BG : "transparent",
      }}
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.backgroundColor = HOVER_BG;
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      {label}
    </Link>
  );
};

const MegaMenu = () => {
  return (
    <nav className="flex items-center gap-1.5 xl:gap-2">
      <NavLink label="Home" href="/" />
      <NavDropdown label="About Us" links={aboutLinks} basePath="/about" />
      <NavDropdown label="Goals" links={goalsLinks} basePath="/our-work" />
      <NavLink label="Testimonials" href="/testimonials" />
      <NavLink label="Partner With Us" href="/get-involved/partner" />
      <NavDropdown label="In the media" links={mediaLinks} basePath="/media" />
      <NavLink label="Blog" href="/stories/blog" />
      <NavLink label="Contact Us" href="/contact" />
    </nav>
  );
};

export default MegaMenu;

import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface MobileMenuProps {
  onClose: () => void;
}

const menuItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Why Sahavarthin", href: "/about/story" },
      { label: "What Are We", href: "/about/vision" },
      { label: "How we do it", href: "/about/team" },
      { label: "Our People", href: "/about/people" },
    ],
  },
  {
    label: "Goals",
    children: [
      { label: "Protect the Core", href: "/our-work/empower-caretakers" },
      { label: "Strengthen basic support", href: "/our-work/medical-support" },
      { label: "Be their Voice", href: "/our-work/legal-advocacy" },
      { label: "Rightful Benefits", href: "/our-work/government" },
      { label: "Advocate Coexistence", href: "/our-work/education" },
    ],
  },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Partner With Us", href: "/get-involved/partner" },
  {
    label: "In the media",
    children: [
      { label: "Print Media", href: "/media/coverage" },
      { label: "Digital Media", href: "/media/videos" },
    ],
  },
  { label: "Blog", href: "/stories/blog" },
  { label: "Contact Us", href: "/contact" },
];

const MobileMenu = ({ onClose }: MobileMenuProps) => {
  return (
    <div className="lg:hidden border-t border-border bg-card max-h-[80vh] overflow-y-auto">
      <div className="p-4">
        <Button asChild className="w-full mb-4">
          <Link to="/donate" onClick={onClose}>
            <Heart className="mr-2 h-4 w-4" />
            Donate Now
          </Link>
        </Button>

        <Accordion type="single" collapsible className="w-full">
          {menuItems.map((item, i) =>
            item.children ? (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-sm font-medium">{item.label}</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 pl-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        onClick={onClose}
                        className="py-2 px-3 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ) : (
              <div key={i} className="border-b border-border">
                <Link
                  to={item.href!}
                  onClick={onClose}
                  className="flex py-4 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              </div>
            )
          )}
        </Accordion>
      </div>
    </div>
  );
};

export default MobileMenu;

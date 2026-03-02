import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Rentals", href: "#rentals" },
  { label: "Hotels", href: "#hotels" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-forest/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3"
            onClick={() => handleNavClick("#home")}
          >
            <img
              src="/assets/generated/purbanchal-logo-transparent.dim_400x400.png"
              alt="Purbanchal Tours Logo"
              className="h-10 w-10 object-contain"
            />
            <div>
              <div className="font-display font-bold text-lg text-cream leading-none tracking-tight">
                Purbanchal Tours
              </div>
              <div className="text-gold text-xs tracking-widest uppercase font-medium">
                Northeast & Bhutan
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-2 text-cream/80 hover:text-gold text-sm font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+917002604265"
              className="flex items-center gap-1.5 text-gold text-sm font-medium hover:text-cream transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 70026 04265
            </a>
            <Button
              size="sm"
              className="bg-gold hover:bg-gold-dark text-forest-DEFAULT font-bold text-xs px-4"
              onClick={() => handleNavClick("#contact")}
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden text-cream p-2 rounded"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 z-40 pt-20 pb-6 bg-forest/98 backdrop-blur-md shadow-xl"
          >
            <nav className="container mx-auto px-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block px-4 py-3 text-cream/80 hover:text-gold text-base font-medium border-b border-white/10 last:border-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <a
                  href="tel:+917002604265"
                  className="flex items-center gap-2 text-gold text-sm font-medium px-4"
                >
                  <Phone className="w-4 h-4" />
                  +91 70026 04265
                </a>
                <Button
                  className="bg-gold hover:bg-gold-dark text-forest font-bold mx-4 mt-1"
                  onClick={() => {
                    setMobileOpen(false);
                    handleNavClick("#contact");
                  }}
                >
                  Get a Quote
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

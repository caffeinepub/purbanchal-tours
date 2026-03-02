import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";

const currentYear = new Date().getFullYear();
const hostname =
  typeof window !== "undefined" ? window.location.hostname : "purbanchaltours";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Rentals", href: "#rentals" },
  { label: "Hotels", href: "#hotels" },
  { label: "Contact", href: "#contact" },
];

const destinations = [
  "Bhutan Tours",
  "Meghalaya Tours",
  "Kaziranga Safari",
  "Sikkim Tours",
  "Arunachal Tours",
  "Darjeeling Tours",
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gold text-forest">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/purbanchal-logo-transparent.png"
                alt="Purbanchal Tours"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-display font-bold text-forest text-lg leading-none">
                  Purbanchal Tours
                </div>
                <div className="text-forest/70 text-xs tracking-widest uppercase font-medium mt-0.5">
                  Northeast & Bhutan
                </div>
              </div>
            </div>
            <p className="text-forest/70 text-sm leading-relaxed mb-5">
              Your trusted travel partner for unforgettable journeys through
              Northeast India and Bhutan since 2008.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: SiFacebook, href: "#", label: "Facebook" },
                { icon: SiInstagram, href: "#", label: "Instagram" },
                { icon: SiYoutube, href: "#", label: "YouTube" },
                {
                  icon: SiWhatsapp,
                  href: "https://wa.me/917002604265",
                  label: "WhatsApp",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-forest/10 hover:bg-forest/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-forest font-semibold text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-forest/70 hover:text-forest transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display text-forest font-semibold text-lg mb-4">
              Destinations
            </h4>
            <ul className="space-y-2">
              {destinations.map((dest) => (
                <li key={dest}>
                  <button
                    type="button"
                    onClick={() => handleNavClick("#packages")}
                    className="text-forest/70 hover:text-forest transition-colors text-sm text-left"
                  >
                    {dest}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-forest font-semibold text-lg mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+917002604265"
                    className="text-forest/80 hover:text-forest text-sm transition-colors block"
                  >
                    +91 70026 04265
                  </a>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <a
                  href="mailto:purbanchaltours@gmail.com"
                  className="text-forest/80 hover:text-forest text-sm transition-colors"
                >
                  purbanchaltours@gmail.com
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <span className="text-forest/70 text-sm">
                  14 GS Road, Bhangagarh
                  <br />
                  Guwahati, Assam 781005
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-forest/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-forest/60 text-sm">
            © {currentYear} Purbanchal Tours. All rights reserved.
          </p>
          <p className="text-forest/50 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest/70 hover:text-forest transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

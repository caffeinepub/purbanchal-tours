import { Button } from "@/components/ui/button";
import { ChevronDown, Star } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onExplorePackages: () => void;
  onBookRental: () => void;
}

export function HeroSection({
  onExplorePackages,
  onBookRental,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-northeast.dim_1600x700.jpg')",
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1a0e]/70 via-[#0a1a0e]/55 to-[#0a1a0e]/80" />

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-gold/15 border border-gold/40 text-gold text-sm font-medium px-4 py-1.5 rounded-full mb-6"
        >
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          Trusted Since 2008 · 15+ Years of Adventures
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-display font-bold text-cream leading-tight mb-4"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            letterSpacing: "-0.03em",
          }}
        >
          Explore Northeast India
          <br />
          <span className="text-gold">&amp; Bhutan</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-cream/75 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Your trusted travel partner for unforgettable journeys through Bhutan,
          Meghalaya, Sikkim, Kaziranga, Arunachal & beyond.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-gold hover:bg-gold-dark text-forest font-bold px-8 py-6 text-base shadow-lg"
            onClick={onExplorePackages}
          >
            Explore Packages
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-cream/50 text-cream hover:bg-cream/10 hover:border-cream px-8 py-6 text-base"
            onClick={onBookRental}
          >
            Book a Rental
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          {[
            { value: "15+", label: "Years Experience" },
            { value: "12,000+", label: "Happy Travellers" },
            { value: "30+", label: "Destinations" },
            { value: "500+", label: "Tours Completed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-gold">
                {stat.value}
              </div>
              <div className="text-cream/60 text-xs tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/50"
        style={{ animation: "bounce 2s infinite" }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

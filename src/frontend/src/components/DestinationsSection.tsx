import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const destinations = [
  {
    name: "Bhutan",
    tagline: "Land of the Thunder Dragon",
    image: "/assets/generated/bhutan-monastery.dim_800x600.jpg",
    span: "col-span-2",
  },
  {
    name: "Meghalaya",
    tagline: "Abode of Clouds",
    image: "/assets/generated/meghalaya-bridge.dim_800x600.jpg",
    span: "",
  },
  {
    name: "Sikkim",
    tagline: "Himalayan Kingdom",
    image: "/assets/generated/sikkim-gangtok.dim_800x600.jpg",
    span: "",
  },
  {
    name: "Kaziranga",
    tagline: "Rhino Country",
    image: "/assets/generated/kaziranga-rhino.dim_800x600.jpg",
    span: "",
  },
  {
    name: "Arunachal Pradesh",
    tagline: "Land of the Rising Sun",
    image: "/assets/generated/arunachal-valley.dim_800x600.jpg",
    span: "col-span-2",
  },
  {
    name: "Darjeeling",
    tagline: "Queen of Hills",
    image: "/assets/generated/darjeeling-tea.dim_800x600.jpg",
    span: "",
  },
];

export function DestinationsSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            Where We Go
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Destinations
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Six extraordinary corners of Northeast India and Bhutan — each with
            its own character, culture, and natural wonder.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
              style={{
                minHeight: dest.span === "col-span-2" ? "280px" : "220px",
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                style={{ transition: "transform 0.5s ease" }}
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-gold text-xs font-medium tracking-widest uppercase mb-1">
                      {dest.tagline}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {dest.name}
                    </h3>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-gold/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="w-4 h-4 text-forest" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

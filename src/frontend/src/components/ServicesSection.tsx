import { Bike, Car, Hotel, MapPin } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Car,
    title: "Car Rental",
    description:
      "Well-maintained SUVs, sedans and 4WDs perfect for mountain passes and scenic highways of the Northeast.",
    color: "bg-forest/10 text-forest",
  },
  {
    icon: Bike,
    title: "Bike Rental",
    description:
      "Adventure-ready motorcycles for those who want to feel every turn of Northeast's legendary roads.",
    color: "bg-gold/15 text-gold-dark",
  },
  {
    icon: MapPin,
    title: "Package Holidays",
    description:
      "Curated itineraries covering Bhutan, Meghalaya, Kaziranga, Sikkim, Arunachal & Darjeeling.",
    color: "bg-forest/10 text-forest",
  },
  {
    icon: Hotel,
    title: "Hotel Booking",
    description:
      "Handpicked stays from boutique guesthouses to heritage properties across the region.",
    color: "bg-gold/15 text-gold-dark",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            What We Offer
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From self-drive adventures to fully guided tours — we handle every
            detail so you can focus on the journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-7 shadow-card card-hover border border-border group"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${service.color}`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-forest mb-3 group-hover:text-gold-dark transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

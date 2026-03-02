import { Award, Heart, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Shield,
    title: "Safe & Reliable",
    desc: "Every vehicle in our fleet is regularly serviced. Your safety on mountain roads is non-negotiable.",
  },
  {
    icon: Heart,
    title: "Locally Rooted",
    desc: "Born in the Northeast, we know every pass, monastery, and hidden waterfall that doesn't make the maps.",
  },
  {
    icon: Award,
    title: "Award Winning",
    desc: "Recognized by Tourism Authority of India for excellence in responsible travel services.",
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "Our guides and drivers are certified, multilingual, and passionate about sharing their homeland.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-forest relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold text-sm font-semibold tracking-widest uppercase mb-4 block">
              Our Story
            </span>
            <h2 className="section-heading text-4xl md:text-5xl text-cream mb-6 leading-tight">
              Northeast's Most
              <br />
              <span className="text-gold">Trusted</span> Travel Partner
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-5">
              Founded in 2008 by Rajesh Giri — a Guwahati native with an
              obsession for the region's uncharted roads — Purbanchal Tours
              started as a single-jeep operation ferrying tourists to Kaziranga.
              Today, we're the Northeast's most recommended independent travel
              company.
            </p>
            <p className="text-cream/70 leading-relaxed mb-8">
              From the dzongs of Bhutan to the living root bridges of Meghalaya,
              from dawn at Tiger Hill to dusk at Nathula Pass — every trip we
              craft carries the weight of local knowledge no algorithm can
              replicate. We don't do cookie-cutter tours. We build journeys that
              feel like memories before they've even been made.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15">
              {[
                { value: "15+", label: "Years" },
                { value: "12K+", label: "Travellers" },
                { value: "30+", label: "Destinations" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-3xl font-bold text-gold">
                    {stat.value}
                  </div>
                  <div className="text-cream/50 text-xs tracking-wide uppercase mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/8 border border-white/15 rounded-2xl p-6 hover:bg-white/12 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center mb-4">
                  <val.icon className="w-5 h-5 text-gold" />
                </div>
                <h4 className="font-display text-cream font-semibold text-lg mb-2">
                  {val.title}
                </h4>
                <p className="text-cream/60 text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

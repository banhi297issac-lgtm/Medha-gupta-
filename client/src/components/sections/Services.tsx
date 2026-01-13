import { motion } from "framer-motion";
import { Flower, Wind, Moon, Sun, Heart, Leaf } from "lucide-react";

const services = [
  {
    icon: Flower,
    title: "Hatha Yoga",
    description: "Balance body and mind with classic postures and breathing exercises suitable for all levels."
  },
  {
    icon: Wind,
    title: "Vinyasa Flow",
    description: "Dynamic movement synchronized with breath to build strength, flexibility and heat."
  },
  {
    icon: Moon,
    title: "Restorative",
    description: "Deep relaxation through supported poses to release tension and calm the nervous system."
  },
  {
    icon: Sun,
    title: "Morning Flow",
    description: "Energizing sequences to wake up the body and start your day with intention."
  },
  {
    icon: Heart,
    title: "Meditation",
    description: "Guided mindfulness practices to cultivate presence, clarity and emotional balance."
  },
  {
    icon: Leaf,
    title: "Wellness Workshops",
    description: "Deep dive sessions into nutrition, philosophy, and specialized yoga practices."
  }
];

export function Services() {
  return (
    <section id="classes" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Our Offerings</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground">
            Comprehensive Yoga & <br/>Meditation Services
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            Explore our diverse range of classes designed to meet you wherever you are on your journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <service.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium mb-3">{service.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

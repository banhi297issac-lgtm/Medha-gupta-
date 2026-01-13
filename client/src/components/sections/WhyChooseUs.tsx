import { motion } from "framer-motion";
import whyChooseUsImage from "@assets/generated_images/yoga_meditation_group_session.png";

const stats = [
  {
    value: "25 +",
    label: "Years Of Experience",
    icon: "https://api.iconify.design/solar:medal-ribbon-bold-duotone.svg",
  },
  {
    value: "150 K+",
    label: "Satisfied Clients",
    icon: "https://api.iconify.design/solar:users-group-rounded-bold-duotone.svg",
  },
  {
    value: "30 +",
    label: "Countries Reached",
    icon: "https://api.iconify.design/solar:global-bold-duotone.svg",
  },
  {
    value: "2 K+",
    label: "Classes Conducted",
    icon: "https://api.iconify.design/solar:video-library-bold-duotone.svg",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
                <div className="w-4 h-4 bg-primary" style={{ maskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
              </div>
              <span className="text-primary font-medium tracking-widest text-sm uppercase">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-medium mb-4 text-foreground leading-tight">
              Experience excellence in <br />
              <span className="text-primary/60 italic font-normal">
                yoga and meditation
              </span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:pt-14"
          >
            <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-xl">
              Join us to experience expert-guided yoga and meditation practices
              designed to enhance your physical health, mental clarity, and
              overall well-being.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-1 rounded-3xl overflow-hidden aspect-[4/3]"
          >
            <img
              src={whyChooseUsImage}
              alt="Meditation group"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#3d4a3e] p-10 rounded-3xl text-white flex flex-col justify-center"
          >
            <div className="mb-8">
              <img
                src="https://api.iconify.design/solar:stretching-bold.svg?color=white"
                className="w-12 h-12 mb-6 opacity-60"
                alt="stretching"
              />
              <h3 className="text-2xl font-serif font-medium mb-4">
                Yoga For Balance
              </h3>
              <p className="text-white/70 font-light leading-relaxed">
                Achieve harmony of body and spirit through gent practices
                designed to enhance physical stability, mental clarity.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-gray-100 p-10 rounded-3xl shadow-sm flex flex-col justify-center"
          >
            <div className="mb-8">
              <img
                src="https://api.iconify.design/solar:moon-sleep-bold-duotone.svg?color=%233d4a3e"
                className="w-12 h-12 mb-6"
                alt="meditation"
              />
              <h3 className="text-2xl font-serif font-medium mb-4 text-[#3d4a3e]">
                Inner Peace Workshops
              </h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                Achieve harmony of body and spirit through gent practices
                designed to enhance physical stability, mental clarity.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-gray-100">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-primary shrink-0">
                <img src={stat.icon} className="w-6 h-6" alt={stat.label} />
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-foreground uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

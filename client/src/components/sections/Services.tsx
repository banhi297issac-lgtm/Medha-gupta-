import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    title: "Beginner Yoga Classes",
    description: "Learn foundational poses and techniques yoga journey."
  },
  {
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    title: "Stress Relief Sessions",
    description: "Learn foundational poses and techniques yoga journey."
  },
  {
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    title: "Mindful Meditation",
    description: "Learn foundational poses and techniques yoga journey."
  },
  {
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    title: "Mental Clarity Meditation",
    description: "Learn foundational poses and techniques yoga journey."
  }
];

export function Services() {
  return (
    <section id="classes" className="py-24 bg-[#faf9f6]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
                <div className="w-4 h-4 bg-primary" style={{ maskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
              </div>
              <span className="text-primary font-medium tracking-widest text-sm uppercase">Services</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-medium text-foreground leading-tight">
              Comprehensive yoga and <br/>
              <span className="text-primary/60 italic font-normal">meditation services</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button className="rounded-md px-8 h-14 bg-[#3d4a3e] text-white hover:bg-[#2d3a2e] flex items-center gap-3 group">
              View All Services
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 hover:shadow-xl hover:border-primary/10 transition-all duration-500 group relative"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 flex items-center justify-center text-primary">
                  <img src={service.icon} className="w-12 h-12 opacity-80" alt={service.title} />
                </div>
                <div className="w-10 h-10 rounded-full bg-[#3d4a3e] flex items-center justify-center text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </div>
              </div>
              
              <h3 className="text-2xl font-serif font-medium mb-4 text-foreground leading-tight">{service.title}</h3>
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


import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import benefitsImage from "@assets/generated_images/seated_yoga_pose_centered.png";

const benefits = [
  {
    title: "Expert Instructors",
    description: "We focus on connection, offering a complete wellness experience that nurtures your physical",
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    position: "left"
  },
  {
    title: "Stress Reduction",
    description: "We focus on connection, offering a complete wellness experience that nurtures your physical",
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    position: "left"
  },
  {
    title: "Emotional Balance",
    description: "We focus on connection, offering a complete wellness experience that nurtures your physical",
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    position: "right"
  },
  {
    title: "Mind-Body Harmony",
    description: "We focus on connection, offering a complete wellness experience that nurtures your physical",
    icon: "https://api.iconify.design/solar:stretching-bold.svg",
    position: "right"
  }
];

export function OurBenefits() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
                <div className="w-4 h-4 bg-primary" style={{ maskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
              </div>
              <span className="text-primary font-medium tracking-widest text-sm uppercase">Our Benefits</span>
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
              Contact Now
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </motion.div>
        </div>

        <div className="relative">
          {/* Central Image Wrapper */}
          <div className="flex justify-center items-center relative z-10 py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative max-w-[500px] w-full"
            >
              <img src={benefitsImage} alt="Benefits visualization" className="w-full h-auto" />
            </motion.div>
          </div>

          {/* Benefits Grid (Desktop) */}
          <div className="absolute inset-0 hidden lg:grid grid-cols-2 gap-x-[600px] content-center pointer-events-none">
            <div className="space-y-32 pointer-events-auto">
              {benefits.filter(b => b.position === 'left').map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="max-w-[280px]"
                >
                  <img src={benefit.icon} className="w-12 h-12 mb-6 text-primary" alt={benefit.title} />
                  <h3 className="text-2xl font-serif font-medium mb-3 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="space-y-32 pointer-events-auto text-left">
              {benefits.filter(b => b.position === 'right').map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="max-w-[280px]"
                >
                  <img src={benefit.icon} className="w-12 h-12 mb-6 text-primary" alt={benefit.title} />
                  <h3 className="text-2xl font-serif font-medium mb-3 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Benefits List */}
          <div className="grid lg:hidden grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {benefits.map((benefit, i) => (
              <div key={i} className="text-center flex flex-col items-center">
                <img src={benefit.icon} className="w-12 h-12 mb-6 text-primary" alt={benefit.title} />
                <h3 className="text-2xl font-serif font-medium mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed max-w-xs">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

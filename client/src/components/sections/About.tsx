import { motion } from "framer-motion";
import aboutImage from "@assets/generated_images/yoga_pose_with_green_half-circle_background.png";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Users, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image with geometric shapes */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[600px]">
              <img
                src={aboutImage}
                alt="Yoga practitioner"
                className="relative z-10 w-full h-auto"
              />
              
              {/* Vertical "ABOUT US" text with outline style */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 rotate-90 origin-center hidden xl:block">
                <span className="text-[120px] font-bold text-transparent stroke-gray-200 stroke-1 uppercase tracking-widest whitespace-nowrap" style={{ WebkitTextStroke: '1px #e5e7eb' }}>
                  ABOUT US
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pl-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
                 <img src="https://api.iconify.design/solar:lotus-bold-duotone.svg" className="w-4 h-4" alt="lotus" />
              </div>
              <span className="text-primary font-medium tracking-widest text-sm uppercase">About Us</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif font-medium mb-8 text-foreground leading-tight">
              Transforming lives through <br/>
              <span className="text-primary/60 italic font-normal">yoga and meditation</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-12 font-light leading-relaxed max-w-xl">
              Discover inner peace and well-being through yoga Our practice combines physical movement, mindfulness, and breathing techniques to help you achieve balance, reduce stress, and foster personal growth.
            </p>

            <div className="space-y-10 mb-12">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
                  <Users className="text-primary w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-medium mb-2">Community Support and Encouragement</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
                  <Zap className="text-primary w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-medium mb-2">Enhanced Physical Flexibility and Strength</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.
                  </p>
                </div>
              </div>
            </div>

            <Button className="rounded-md px-8 h-14 bg-[#3d4a3e] text-white hover:bg-[#2d3a2e] flex items-center gap-3 group">
              More About Us 
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


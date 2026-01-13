import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import whatWeDoImage from "@assets/generated_images/two_people_practicing_yoga_together.png";

export function WhatWeDo() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={whatWeDoImage}
              alt="Yoga practitioners"
              className="w-full h-auto"
            />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-primary">
                <div className="w-4 h-4 bg-primary" style={{ maskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: 'url("https://api.iconify.design/solar:lotus-bold-duotone.svg")', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
              </div>
              <span className="text-primary font-medium tracking-widest text-sm uppercase">What We Do</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif font-medium mb-8 text-foreground leading-tight">
              Transforming minds and <br/>
              <span className="text-primary/60 italic font-normal">bodies through yoga</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-12 font-light leading-relaxed max-w-xl">
              Unlock the power of yoga to harmonize your mind and body. Our practice integrates mindful movement, meditation, and breathing techniques to promote physical strength, mental clarity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {[
                { text: "Mindful Movement For Balance", icon: "https://api.iconify.design/solar:walking-bold.svg" },
                { text: "Guided Meditation For Clarity", icon: "https://api.iconify.design/solar:moon-sleep-bold.svg" },
                { text: "Personalized Wellness Programs", icon: "https://api.iconify.design/solar:heart-bold.svg" },
                { text: "Yoga For Every Skill Level", icon: "https://api.iconify.design/solar:stretching-bold.svg" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                    <div 
                      className="w-3 h-3 bg-primary" 
                      style={{ 
                        maskImage: `url("${item.icon}")`, 
                        maskRepeat: 'no-repeat', 
                        maskPosition: 'center', 
                        maskSize: 'contain', 
                        WebkitMaskImage: `url("${item.icon}")`, 
                        WebkitMaskRepeat: 'no-repeat', 
                        WebkitMaskPosition: 'center', 
                        WebkitMaskSize: 'contain' 
                      }} 
                    />
                  </div>
                  <span className="text-muted-foreground font-light">{item.text}</span>
                </div>
              ))}
            </div>

            <Button className="rounded-md px-8 h-14 bg-[#3d4a3e] text-white hover:bg-[#2d3a2e] flex items-center gap-3 group">
              Contact Now
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

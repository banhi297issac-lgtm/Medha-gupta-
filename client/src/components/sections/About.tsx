import { motion } from "framer-motion";
import aboutImage from "@assets/generated_images/meditation_hands_close_up.png";
import featureImage from "@assets/generated_images/yoga_instructor_teaching.png";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-6">
        {/* First Block */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-t-full overflow-hidden relative z-10">
              <img
                src={aboutImage}
                alt="Meditation hands"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative circle */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full -z-0 blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">About Us</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground leading-tight">
              Transforming Lives Through <br/> Yoga And Meditation
            </h2>
            <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed">
              We believe that yoga is more than just a physical practice; it is a journey of self-discovery and transformation. Our studio provides a sanctuary where you can disconnect from the noise of the world and reconnect with yourself.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Expert instructors with years of experience",
                "Peaceful, nature-inspired studio environment",
                "Holistic approach to wellness and mindfulness"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/80">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Check size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <Button className="rounded-full px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90">
              Read More
            </Button>
          </motion.div>
        </div>

        {/* Second Block */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
           <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Experience Excellence</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground leading-tight">
              Unlock Wellness Through <br/> Unique Yoga Practices
            </h2>
            <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed">
              Our unique approach combines ancient wisdom with modern understanding of the body. Whether you are a beginner or an advanced practitioner, we have a path for you.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-serif text-3xl font-bold text-primary mb-2">15+</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">Years Experience</p>
              </div>
              <div>
                <h4 className="font-serif text-3xl font-bold text-primary mb-2">5k+</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">Happy Members</p>
              </div>
            </div>

            <Button variant="outline" className="rounded-full px-8 h-12 border-primary text-primary hover:bg-primary/5">
              View Schedule
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-1 md:order-2"
          >
             <div className="aspect-square rounded-full overflow-hidden relative z-10 border-8 border-background shadow-xl">
              <img
                src={featureImage}
                alt="Yoga teaching"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background shape */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

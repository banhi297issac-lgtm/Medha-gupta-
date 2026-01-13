import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/serene_yoga_hero_image.png";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Yoga in nature"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />{" "}
        {/* Subtle overlay for text readability */}
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white max-w-xl"
        >
          <span className="uppercase font-serif font-bold leading-tight mb-4 ">
            A Journey Within
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
            Transform Your Life Through Yoga And Meditation
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 font-light">
            Discover the path to inner peace and physical wellness through our
            holistic approach to yoga.
          </p>
          <div className="flex gap-4">
            <Button
              size="lg"
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8 text-lg h-12"
            >
              Start Your Journey
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white text-white hover:bg-white/20 px-8 text-lg h-12 backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

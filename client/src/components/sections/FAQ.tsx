import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export function FAQ() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground">
            Answers To Common <br/> Questions
          </h2>
          <p className="text-muted-foreground text-lg font-light mb-8">
            Everything you need to know about joining our studio and starting your practice.
          </p>
          <div className="rounded-2xl overflow-hidden h-64 md:h-auto bg-primary/5">
             {/* Placeholder for an image or decorative element */}
             <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-multiply"></div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border border-border/50 rounded-lg px-6 bg-card data-[state=open]:border-primary/20">
              <AccordionTrigger className="text-lg font-serif font-medium hover:no-underline">What should I bring to class?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light text-base leading-relaxed">
                We recommend bringing a water bottle and comfortable clothing. We provide high-quality mats and props for free, but you are welcome to bring your own if you prefer.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border border-border/50 rounded-lg px-6 bg-card data-[state=open]:border-primary/20">
              <AccordionTrigger className="text-lg font-serif font-medium hover:no-underline">Do I need to book in advance?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light text-base leading-relaxed">
                While walk-ins are welcome if there is space, we highly recommend booking online to secure your spot, especially for evening classes which tend to fill up quickly.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border border-border/50 rounded-lg px-6 bg-card data-[state=open]:border-primary/20">
              <AccordionTrigger className="text-lg font-serif font-medium hover:no-underline">I'm a beginner, which class is best?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light text-base leading-relaxed">
                Our "Hatha Yoga" and "Restorative" classes are perfect for beginners. The instructors provide modifications for all levels. We also offer a "Intro to Yoga" workshop monthly.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border border-border/50 rounded-lg px-6 bg-card data-[state=open]:border-primary/20">
              <AccordionTrigger className="text-lg font-serif font-medium hover:no-underline">Is there parking available?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light text-base leading-relaxed">
                Yes, we have a dedicated parking lot for our members behind the studio building. Street parking is also available on the adjacent streets.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Regular Member",
    content: "Restraint has completely transformed my morning routine. The instructors are incredibly knowledgeable and the studio atmosphere is pure magic.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Yoga Teacher",
    content: "I've practiced at studios all over the world, and this is by far one of the most authentic and welcoming communities I've found.",
    rating: 5
  },
  {
    name: "Emma Davis",
    role: "Beginner",
    content: "I was intimidated to try yoga, but the beginner classes here made me feel so comfortable. Now I can't imagine my week without it.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground">
            What Our Community Says
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2 pl-6">
                  <div className="p-1">
                    <Card className="border-border/50 bg-secondary/10 h-full">
                      <CardContent className="flex flex-col justify-between h-full p-8">
                        <div>
                          <div className="flex gap-1 mb-4 text-accent">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} size={16} fill="currentColor" />
                            ))}
                          </div>
                          <p className="text-muted-foreground font-light text-lg mb-6 leading-relaxed">
                            "{testimonial.content}"
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-serif font-bold">
                            {testimonial.name[0]}
                          </div>
                          <div>
                            <p className="font-serif font-medium">{testimonial.name}</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-wide">{testimonial.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-12 border-primary/20 hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="-right-12 border-primary/20 hover:bg-primary hover:text-primary-foreground" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

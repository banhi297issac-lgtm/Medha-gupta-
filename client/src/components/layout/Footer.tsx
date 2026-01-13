import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to subscribe");
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success("Thank you for subscribing!");
      setEmail("");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a
              href="/"
              className="text-2xl font-serif font-bold flex items-center gap-2 mb-6"
            >
              <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-sans text-sm">
                M
              </span>
              Medha Gupta
            </a>
            <p className="text-primary-foreground/70 font-light mb-6">
              Transform your life through the power of yoga and meditation. Join
              our community today.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3 font-light text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-accent transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#classes"
                  className="hover:text-accent transition-colors"
                >
                  Classes
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-accent transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Contact</h4>
            <ul className="space-y-4 font-light text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-accent" />
                <span>
                  1700/3, Near Samania Gate,
                  <br />
                  Patiala, Punjab 147001, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-accent" />
                <span>075088 94704</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent" />
                <span>hello@medhagupta.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Newsletter</h4>
            <p className="text-primary-foreground/70 font-light mb-4">
              Subscribe for yoga tips and inspiration.
            </p>
            <form 
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                newsletterMutation.mutate(email);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-4 py-2 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-accent"
              />
              <Button 
                type="submit"
                disabled={newsletterMutation.isPending}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60 font-light">
          <p>© 2026 Medha Gupta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

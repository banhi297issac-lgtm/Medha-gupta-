import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Drop In",
    price: "$29",
    period: "/ class",
    description: "Perfect for travelers or occasional visits.",
    features: [
      "Access to any single class",
      "Mat rental included",
      "Towel service",
      "Lounge access",
    ],
    highlight: false,
  },
  {
    name: "Monthly Unlimited",
    price: "$119",
    period: "/ month",
    description: "Our most popular plan for dedicated practitioners.",
    features: [
      "Unlimited class access",
      "Priority booking",
      "10% off workshops",
      "Free guest pass monthly",
      "Online video library access",
    ],
    highlight: true,
  },
  {
    name: "Class Pack",
    price: "$199",
    period: "/ 10 classes",
    description: "Flexible option with a 6-month expiry.",
    features: [
      "10 classes anytime",
      "Shareable with a friend",
      "Mat rental included",
      "6 month validity",
      "Online video library access",
    ],
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">
            Membership
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-foreground">
            Flexible Pricing For Your <br /> Yoga Journey
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative p-8 rounded-2xl border flex flex-col
                ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105 z-10"
                    : "bg-card text-card-foreground border-border/50 hover:shadow-lg hover:border-primary/20"
                }
              `}
            >
              <div className="mb-6">
                <h3 className="text-xl font-serif font-medium mb-2">
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${plan.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                >
                  {plan.description}
                </p>
              </div>

              {/* <div className="mb-8 flex items-baseline gap-1">
                <span className="text-4xl font-serif font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>
 */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div
                      className={`
                      w-5 h-5 rounded-full flex items-center justify-center shrink-0
                      ${plan.highlight ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}
                    `}
                    >
                      <Check size={12} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`
                  w-full rounded-full h-12
                  ${
                    plan.highlight
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }
                `}
              >
                Choose Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

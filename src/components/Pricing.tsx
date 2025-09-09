import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "$49",
    period: "/month",
    description: "Perfect for small businesses and individuals getting started with Telegram automation.",
    features: [
      "Up to 5 Telegram accounts",
      "Basic group monitoring",
      "1,000 messages/month",
      "CSV exports",
      "Email support",
      "Basic analytics"
    ],
    isPopular: false,
  },
  {
    name: "Professional",
    price: "$149",
    period: "/month",
    description: "Ideal for growing businesses that need advanced automation and monitoring capabilities.",
    features: [
      "Up to 25 Telegram accounts",
      "Advanced group monitoring",
      "10,000 messages/month",
      "Automated promotions",
      "User data extraction",
      "Advanced analytics",
      "Priority Support",
      "API access"
    ],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "$499",
    period: "/month",
    description: "For large organizations requiring unlimited scale and premium support.",
    features: [
      "Unlimited Telegram accounts",
      "Unlimited monitoring",
      "Unlimited messages",
      "Advanced automation",
      "Custom Features",
      "Dedicated Onboarding",
      "Full API access",
      "24/7 premium support",
      "Custom integrations"
    ],
    isPopular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-gradient-to-b from-muted/10 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Simple <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Pricing</span> That Scales
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Choose the perfect plan for your Telegram automation needs. All plans include 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col ${
                plan.isPopular
                  ? "border-primary ring-2 ring-primary/30 scale-105"
                  : "border-border/50"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-muted-foreground mb-6">{plan.description}</CardDescription>
                <div className="text-center">
                  <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  className={plan.isPopular 
                    ? "w-full bg-gradient-to-r from-primary to-accent hover:shadow-glow transition-all duration-300" 
                    : "w-full border-primary/20 hover:border-primary/40"
                  }
                  variant={plan.isPopular ? "default" : "outline"}
                  size="lg"
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional info */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">All plans include:</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
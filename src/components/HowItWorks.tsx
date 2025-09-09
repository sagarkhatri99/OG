import { UserPlus, Settings, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Connect Your Accounts",
    description: "Simple account verification process with secure session management and trust scoring.",
    details: ["Add multiple Telegram accounts", "Verify with phone numbers", "Monitor account status", "Secure authentication"]
  },
  {
    icon: Settings,
    step: "02", 
    title: "Configure Your Campaigns",
    description: "Set up monitoring, messaging, or promotion jobs with advanced targeting options.",
    details: ["Create monitoring jobs", "Set up mass messaging", "Schedule promotions", "Configure targeting"]
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Monitor & Download Results", 
    description: "Real-time tracking with comprehensive analytics and downloadable CSV reports.",
    details: ["Real-time job monitoring", "Detailed analytics", "CSV exports", "Error handling"]
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with TG Tools in three simple steps and begin automating your Telegram operations
          </p>
        </div>

        <div className="relative">
          {/* Connection lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 transform -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step card */}
                  <div className="bg-gradient-to-br from-card to-muted/20 rounded-2xl border border-border/50 p-8 text-center hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
                    {/* Step number */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 border-2 border-primary/20 rounded-full mb-6 relative z-10">
                      <span className="text-2xl font-bold text-primary">{step.step}</span>
                    </div>
                    
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-semibold mb-4 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Details */}
                    <ul className="space-y-2 text-left">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span className="text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-20">
                      <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center">
                        <div className="w-6 h-0.5 bg-primary"></div>
                        <div className="absolute right-1 w-2 h-2 border-r-2 border-t-2 border-primary transform rotate-45"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
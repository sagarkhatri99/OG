import { Button } from "@/components/ui/button";
import { PlayCircle, ArrowRight, Shield, MessageSquare } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32 relative">
      {/* Left Side: Copy */}
      <div className="text-center lg:text-left">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
          <Shield className="w-4 h-4 mr-2" />
          Trusted by 1000+ businesses
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Automate Your
          <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Telegram Marketing
          </span>
          <br />
          at Scale
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
          Powerful containerized platform for managing multiple Telegram accounts, 
          automating promotions, monitoring groups, and scaling your outreach efforts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
          <Button size="lg" className="text-lg px-8 py-6">
            Start Free Trial
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary/20 hover:border-primary/40">
            <PlayCircle className="w-5 h-5 mr-2" />
            View Demo
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          No credit card required • 14-day free trial
        </p>
      </div>

      {/* Right Side: Product Screenshot Placeholder */}
      <div className="relative">
        <div className="bg-gradient-to-br from-card to-muted/20 rounded-2xl border border-border/50 p-8 backdrop-blur-sm shadow-2xl animate-float">
          <div className="text-center text-muted-foreground">
            <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center">
              <MessageSquare className="w-16 h-16 text-primary/60" />
            </div>
            <p className="text-xl font-semibold mb-2">TG Tools Dashboard</p>
            <p className="text-sm">Manage accounts, monitor groups, automate campaigns</p>
          </div>
        </div>
        {/* Floating elements */}
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/20 rounded-full animate-pulse delay-1000"></div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
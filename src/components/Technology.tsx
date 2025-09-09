import { Container, Zap, Shield, TrendingUp } from "lucide-react";

const techFeatures = [
  {
    icon: Container,
    title: "Containerized Architecture",
    description: "Docker-based deployment ensures reliability, scalability, and consistent performance across all environments.",
    benefits: ["Docker containers", "Easy deployment", "Consistent environments", "Scalable infrastructure"]
  },
  {
    icon: Zap,
    title: "Modern Tech Stack",
    description: "Built with cutting-edge technologies including React frontend, FastAPI backend, and Celery workers for optimal performance.",
    benefits: ["React frontend", "FastAPI backend", "Celery workers", "Modern architecture"]
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Advanced session management with pause/resume capabilities and secure authentication protocols.",
    benefits: ["Session management", "Secure authentication", "Data encryption", "Privacy protection"]
  },
  {
    icon: TrendingUp,
    title: "Highly Scalable",
    description: "Handle multiple accounts and simultaneous jobs with intelligent load balancing and resource optimization.",
    benefits: ["Multi-account support", "Concurrent processing", "Load balancing", "Resource optimization"]
  }
];

const Technology = () => {
  return (
    <section id="technology" className="py-20 md:py-32 bg-gradient-to-b from-muted/10 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built with <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Modern Technology</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade infrastructure designed for reliability, security, and scale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-card to-muted/20 rounded-2xl border border-border/50 p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-3 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {feature.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span className="text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech stack logos/badges */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-8">Powered by industry-leading technologies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">React</div>
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">FastAPI</div>
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">Docker</div>
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">Celery</div>
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">Redis</div>
            <div className="px-4 py-2 bg-card border border-border/50 rounded-lg text-sm font-medium">PostgreSQL</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
const stats = [
  { value: "10M+", label: "Messages Automated" },
  { value: "50K+", label: "Groups Monitored" },
  { value: "1,000+", label: "Active Businesses" },
  { value: "99.9%", label: "Uptime Guarantee" },
];

const testimonials = [
  {
    quote: "TG Tools helped us scale our Telegram marketing from 100 to 10,000+ daily messages while maintaining high engagement rates.",
    author: "Sarah Chen",
    role: "Marketing Director at TechFlow",
    avatar: "SC"
  },
  {
    quote: "The group monitoring feature is incredible. We track 200+ groups and never miss important conversations about our brand.",
    author: "Marcus Rodriguez", 
    role: "Community Manager at CryptoVault",
    avatar: "MR"
  },
  {
    quote: "Automated our entire Telegram outreach process. ROI increased by 400% in just 3 months of using TG Tools.",
    author: "Elena Petrov",
    role: "Growth Lead at StartupHub",
    avatar: "EP"
  },
];

const SocialProof = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Growing Businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of businesses already scaling their Telegram operations with TG Tools
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {stat.value}
              </p>
              <p className="text-sm md:text-base text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-gradient-to-br from-card to-muted/20 rounded-2xl border border-border/50 p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div className="ml-4 text-left">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <blockquote className="text-muted-foreground leading-relaxed italic">
                "{testimonial.quote}"
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;

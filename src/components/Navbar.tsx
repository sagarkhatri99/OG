import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <MessageSquare className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TG Tools
            </span>
          </a>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#features"
            >
              Features
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#how-it-works"
            >
              How It Works
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#technology"
            >
              Technology
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#pricing"
            >
              Pricing
            </a>
          </nav>
        </div>
        <div className="flex md:hidden">
          <a className="flex items-center space-x-2" href="/">
            <MessageSquare className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TG Tools
            </span>
          </a>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center">
            <Button
              className="text-sm"
              variant="ghost"
            >
              Login
            </Button>
            <Button
              className="text-sm bg-gradient-to-r from-primary to-accent hover:shadow-glow transition-all duration-300"
            >
              Start Free Trial
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import { Button } from '@/components/ui/button';
import { Sparkles, Zap, Code, Cpu, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dark tech background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 tech-grid opacity-20" />
      
      {/* Floating tech orbs */}
      <div className="tech-orb w-96 h-96 top-10 left-10 animate-float" style={{ animationDelay: '0s' }} />
      <div className="tech-orb w-64 h-64 top-40 right-20 animate-float" style={{ animationDelay: '2s' }} />
      <div className="tech-orb w-48 h-48 bottom-20 left-1/4 animate-float" style={{ animationDelay: '4s' }} />
      
      {/* Floating tech icons */}
      <div className="floating-element top-20 left-1/4">
        <Code className="w-8 h-8 text-primary animate-glow-pulse" />
      </div>
      <div className="floating-element top-32 right-1/3">
        <Cpu className="w-6 h-6 text-accent animate-tech-spin" />
      </div>
      <div className="floating-element bottom-32 right-1/4">
        <Zap className="w-10 h-10 text-primary-glow animate-glow-pulse" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Futuristic Badge */}
          <div className="inline-flex items-center px-8 py-3 rounded-full mb-8 section-glass border animate-glow-pulse">
            <Sparkles className="w-5 h-5 text-primary mr-3" />
            <span className="text-primary font-semibold tracking-wider">INNOVATIVE TECH SOLUTIONS</span>
          </div>
          
          {/* Dynamic headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            The Future is
            <br />
            <span className="gradient-text animate-glow-pulse">created</span>
          </h1>
          
          {/* Engaging subtext */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Join a community of innovators building tomorrow's solutions today. MMQ TECH empowers businesses 
            and individuals with cutting-edge web development, app development, and Python education.
          </p>
          
          {/* Modern CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button size="lg" className="tech-button text-lg px-12 py-6 group">
              <span className="mr-2">Join the Lab</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-12 py-6 section-glass border-primary/30 hover:border-primary/60 hover:bg-primary/10">
              <span className="mr-2">Explore Projects</span>
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Tech stats with animations */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="text-5xl font-bold gradient-text mb-2 group-hover:animate-pulse">150+</div>
              <div className="text-muted-foreground font-medium">Projects Launched</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold gradient-text mb-2 group-hover:animate-pulse">500+</div>
              <div className="text-muted-foreground font-medium">Innovation Hours</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold gradient-text mb-2 group-hover:animate-pulse">50+</div>
              <div className="text-muted-foreground font-medium">Tech Solutions</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold gradient-text mb-2 group-hover:animate-pulse">24/7</div>
              <div className="text-muted-foreground font-medium">Lab Access</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-12 border-2 border-primary/60 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-4 bg-primary rounded-full mt-2 animate-pulse-glow" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
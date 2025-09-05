import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Brain, Cpu, Database, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Deep space gradient background */}
      <div className="absolute inset-0 hero-gradient"></div>
      
      {/* Floating tech particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-glow rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animation: `pulse-blue ${3 + Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">The Future is</span>
              <br />
              <span className="gradient-text glow-blue">created</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-lg">
              Join a community of innovators building tomorrow's solutions today
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-auctus text-white px-8 py-4 text-lg font-semibold">
                Join the Lab
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="btn-secondary-auctus text-blue-glow border-blue-glow hover:text-white px-8 py-4 text-lg font-semibold">
                Explore Projects
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Right visual element - Tech showcase */}
          <div className="relative animate-float">
            <div className="relative w-full max-w-md mx-auto">
              {/* Main tech card */}
              <div className="glass-card rounded-2xl p-8 hover-lift">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-hover rounded-xl mx-auto mb-4 flex items-center justify-center glow-blue">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-blue-glow font-semibold mb-2">Lab #1</div>
                  <h3 className="text-white font-bold text-lg">AI Innovation Hub</h3>
                </div>
                
                {/* Tech visual elements */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[Cpu, Database, Zap].map((Icon, i) => (
                    <div key={i} className="glass-card rounded-lg p-3 text-center hover-glow">
                      <Icon className="w-6 h-6 text-blue-glow mx-auto mb-2" />
                      <div className="w-full h-1 bg-blue-glow/20 rounded-full">
                        <div 
                          className="h-full bg-blue-glow rounded-full" 
                          style={{ width: `${60 + Math.random() * 40}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Status indicators */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-blue"></div>
                    <span className="text-sm text-gray-300">Active</span>
                  </div>
                  <div className="text-sm text-blue-glow font-semibold">98% Efficiency</div>
                </div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-glow/20 rounded-full glass-card flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-glow rounded-full animate-pulse-blue"></div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary/10 rounded-full glass-card flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-blue-glow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
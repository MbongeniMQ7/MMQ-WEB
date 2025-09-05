import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Brain, Cpu, Database, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 px-4 sm:px-6 lg:px-8">
      {/* Deep space gradient background */}
      <div className="absolute inset-0 hero-gradient"></div>
      
      {/* Floating tech particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-glow rounded-full opacity-60 hidden sm:block"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animation: `pulse-blue ${3 + Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-white">The Future is</span>
              <br />
              <span className="gradient-text glow-blue">created</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0">
              Join a community of innovators building tomorrow's solutions today
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button size="lg" className="btn-auctus text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold w-full sm:w-auto">
                Join the Lab
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Button variant="outline" size="lg" className="btn-secondary-auctus text-blue-glow border-blue-glow hover:text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold w-full sm:w-auto">
                Explore Projects
                <Sparkles className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
          
          {/* Right visual element - Tech showcase */}
          <div className="relative animate-float order-1 lg:order-2 mb-8 lg:mb-0">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              {/* Main tech card */}
              <div className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8 hover-lift">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-primary to-primary-hover rounded-xl mx-auto mb-3 sm:mb-4 flex items-center justify-center glow-blue">
                    <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div className="text-xs sm:text-sm text-blue-glow font-semibold mb-1 sm:mb-2">Lab #1</div>
                  <h3 className="text-white font-bold text-base sm:text-lg">AI Innovation Hub</h3>
                </div>
                
                {/* Tech visual elements */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                  {[Cpu, Database, Zap].map((Icon, i) => (
                    <div key={i} className="glass-card rounded-lg p-2 sm:p-3 text-center hover-glow">
                      <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-blue-glow mx-auto mb-1 sm:mb-2" />
                      <div className="w-full h-1 bg-blue-glow/20 rounded-full">
                        <div 
                          className="h-full bg-blue-glow rounded-full transition-all duration-1000" 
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
                    <span className="text-xs sm:text-sm text-gray-300">Active</span>
                  </div>
                  <div className="text-xs sm:text-sm text-blue-glow font-semibold">98% Efficiency</div>
                </div>
              </div>
              
              {/* Floating accent elements - hidden on very small screens */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-blue-glow/20 rounded-full glass-card flex items-center justify-center hidden xs:flex">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-glow rounded-full animate-pulse-blue"></div>
              </div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-8 h-8 sm:w-12 sm:h-12 bg-primary/10 rounded-full glass-card flex items-center justify-center hidden xs:flex">
                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-blue-glow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
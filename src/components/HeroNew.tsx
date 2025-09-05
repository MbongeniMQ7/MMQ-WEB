import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Brain, Cpu, Database, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Deep space gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      {/* Floating tech particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">The Future is</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">created</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Join a community of innovators building tomorrow's solutions today
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg transition-colors duration-200">
                Join the Lab
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Button variant="outline" size="lg" className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg transition-colors duration-200">
                Explore Projects
                <Sparkles className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
          
          {/* Right visual element - Tech showcase */}
          <div className="relative mt-8 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm mx-auto lg:max-w-md">
              {/* Main tech card */}
              <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div className="text-sm text-blue-400 font-semibold mb-2">Lab #1</div>
                  <h3 className="text-white font-bold text-lg">AI Innovation Hub</h3>
                </div>
                
                {/* Tech visual elements */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                  {[Cpu, Database, Zap].map((Icon, i) => (
                    <div key={i} className="bg-gray-800/50 border border-gray-600 rounded-lg p-2 sm:p-3 text-center hover:bg-gray-700/50 transition-colors duration-200">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400 mx-auto mb-2" />
                      <div className="w-full h-1 bg-gray-600 rounded-full">
                        <div 
                          className="h-full bg-blue-400 rounded-full transition-all duration-1000" 
                          style={{ width: `${60 + Math.random() * 40}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Status indicators */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Active</span>
                  </div>
                  <div className="text-sm text-blue-400 font-semibold">98% Efficiency</div>
                </div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-blue-400/20 rounded-full border border-blue-400/30 flex items-center justify-center">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-400 rounded-full animate-pulse"></div>
              </div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-8 h-8 sm:w-12 sm:h-12 bg-purple-400/10 rounded-full border border-purple-400/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

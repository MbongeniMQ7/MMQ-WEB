import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Services from '@/components/Services';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Award, TrendingUp, CheckCircle, Star } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  
  const rotatingMessages = [
    "Building tomorrow's technology today. We transform visionary ideas into",
    "Empowering businesses through innovation. We turn ambitious concepts into",
    "Crafting digital solutions that matter. We convert bold visions into",
    "Pioneering the future of technology. We reshape groundbreaking ideas into",
    "Creating cutting-edge digital experiences. We develop revolutionary thoughts into",
    "Delivering next-generation solutions. We materialize innovative dreams into"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
    }, 3000); // Change message every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      
      {/* Professional Hero Section with back.jpg */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/back.jpg" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%239C92AC&quot; fill-opacity=&quot;0.05&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;1&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30 z-10"></div>
        
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
                MMQ TECH
              </span>
            </h1>
            
            <div className="text-2xl md:text-3xl text-gray-300 mb-12 leading-relaxed">
              <span 
                key={currentMessageIndex}
                className="inline-block animate-fade-in"
                style={{
                  animation: 'fadeIn 0.5s ease-in-out'
                }}
              >
                {rotatingMessages[currentMessageIndex]}
              </span>
              <span className="text-blue-400 font-bold"> exceptional digital experiences</span>.
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 px-8 py-4 text-lg font-semibold rounded-lg"
                onClick={() => navigate('/contact')}
              >
                Join the team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-blue-400 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg">
                Explore
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">5+</div>
                <div className="text-gray-400">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
                <div className="text-gray-400">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of companies that trust MMQ TECH for their digital transformation journey.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg">
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

     
      {/*<section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Enterprise-Grade <span className="text-blue-400">Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We provide comprehensive technology solutions that scale with your business ambitions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Cybersecurity</h3>
              <p className="text-gray-300">Advanced security frameworks to protect your digital assets and infrastructure.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-purple-600/20 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">AI & Analytics</h3>
              <p className="text-gray-300">Intelligent data solutions that drive actionable insights and business growth.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-green-600/20 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Cloud Infrastructure</h3>
              <p className="text-gray-300">Scalable cloud architectures built for performance, security, and reliability.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-orange-600/20 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Custom Software</h3>
              <p className="text-gray-300">Bespoke applications tailored to your unique business requirements and workflows.</p>
            </div>
          </div>
        </div>
      </section>*/}

      {/* Services 3D Carousel */}
      <Services />

      

      {/* Trusted Partners Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              In Partnership <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">With</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We've had the privilege of partnering with remarkable companies across various industries, 
              driving digital transformation and innovation at scale.
            </p>
          </div>
          
          {/* Animated Partners Slideshow */}
          <div className="relative overflow-hidden py-4 mb-16">
            <div className="flex animate-scroll space-x-8 items-center">
              {/* First set of logos */}
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-blue-600/20 to-blue-500/30 backdrop-blur-sm rounded-lg border border-blue-500/20 flex items-center justify-center hover:border-blue-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-blue-400 transition-colors">Teens In AI</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-purple-600/20 to-purple-500/30 backdrop-blur-sm rounded-lg border border-purple-500/20 flex items-center justify-center hover:border-purple-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-purple-400 transition-colors">Tech-OverLoad</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-green-600/20 to-green-500/30 backdrop-blur-sm rounded-lg border border-green-500/20 flex items-center justify-center hover:border-green-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-green-400 transition-colors">Auctus Labs</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-orange-600/20 to-orange-500/30 backdrop-blur-sm rounded-lg border border-orange-500/20 flex items-center justify-center hover:border-orange-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-orange-400 transition-colors">MMQ TECH</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-teal-600/20 to-teal-500/30 backdrop-blur-sm rounded-lg border border-teal-500/20 flex items-center justify-center hover:border-teal-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-teal-400 transition-colors">METech Solutions</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-pink-600/20 to-pink-500/30 backdrop-blur-sm rounded-lg border border-pink-500/20 flex items-center justify-center hover:border-pink-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-pink-400 transition-colors">Y2K COLLEGE</span>
                </div>
              </div>

              {/* Duplicate set for seamless loop */}
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-blue-600/20 to-blue-500/30 backdrop-blur-sm rounded-lg border border-blue-500/20 flex items-center justify-center hover:border-blue-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-blue-400 transition-colors">MMT Solutions</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-purple-600/20 to-purple-500/30 backdrop-blur-sm rounded-lg border border-purple-500/20 flex items-center justify-center hover:border-purple-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-purple-400 transition-colors">Qwabe Dynasties</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-green-600/20 to-green-500/30 backdrop-blur-sm rounded-lg border border-green-500/20 flex items-center justify-center hover:border-green-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-green-400 transition-colors">Teens In AI</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-orange-600/20 to-orange-500/30 backdrop-blur-sm rounded-lg border border-orange-500/20 flex items-center justify-center hover:border-orange-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-orange-400 transition-colors">Tech-OverLoad</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-teal-600/20 to-teal-500/30 backdrop-blur-sm rounded-lg border border-teal-500/20 flex items-center justify-center hover:border-teal-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-teal-400 transition-colors">Auctus Labs</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="h-14 w-20 bg-gradient-to-br from-pink-600/20 to-pink-500/30 backdrop-blur-sm rounded-lg border border-pink-500/20 flex items-center justify-center hover:border-pink-400/40 transition-all duration-300 hover:scale-105 p-2">
                  <span className="text-white font-bold text-xs text-center group-hover:text-pink-400 transition-colors">Y2K COLLEGE</span>
                </div>
              </div>
            </div>
          </div>

        
          
        </div>
      </section>

      {/* 
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Core Values at <span className="text-blue-400">MMQ TECH</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our fundamental principles that guide every decision, project, and partnership we make.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="text-center bg-gradient-to-br from-blue-900/30 to-blue-800/30 backdrop-blur-xl rounded-2xl p-8 border border-blue-600/30">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Excellence</h3>
              <p className="text-gray-300 leading-relaxed">
                We deliver nothing short of exceptional quality in every project. Our commitment to excellence drives us to exceed expectations and set new industry standards.
              </p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-purple-900/30 to-purple-800/30 backdrop-blur-xl rounded-2xl p-8 border border-purple-600/30">
              <div className="text-6xl mb-6">💡</div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                We embrace cutting-edge technologies and creative problem-solving. Innovation is at the heart of everything we do, pushing boundaries to create tomorrow's solutions.
              </p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-green-900/30 to-green-800/30 backdrop-blur-xl rounded-2xl p-8 border border-green-600/30">
              <div className="text-6xl mb-6">🤝</div>
              <h3 className="text-2xl font-bold text-green-400 mb-4">Integrity</h3>
              <p className="text-gray-300 leading-relaxed">
                Trust and transparency form the foundation of our relationships. We operate with honesty, accountability, and ethical practices in all our interactions.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="text-center bg-gradient-to-br from-orange-900/30 to-orange-800/30 backdrop-blur-xl rounded-2xl p-8 border border-orange-600/30">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Growth Mindset</h3>
              <p className="text-gray-300 leading-relaxed">
                We believe in continuous learning and improvement. Every challenge is an opportunity to grow, adapt, and become better versions of ourselves and our company.
              </p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-teal-900/30 to-teal-800/30 backdrop-blur-xl rounded-2xl p-8 border border-teal-600/30">
              <div className="text-5xl mb-6">❤️</div>
              <h3 className="text-2xl font-bold text-teal-400 mb-4">Client Success</h3>
              <p className="text-gray-300 leading-relaxed">
                Your success is our success. We're not just service providers; we're partners invested in achieving your goals and driving your business forward.
              </p>
            </div>
          </div>
        </div>
      </section>Core Values Section */}

      
      
      <Footer />
    </div>
  );
};

export default HomePage;

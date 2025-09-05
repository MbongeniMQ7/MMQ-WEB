import { useState, useEffect } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Globe, Smartphone, Code, User, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
      features: [
        'Responsive Design',
        'SEO Optimization', 
        'E-commerce Solutions',
        'CMS Integration'
      ],
      gradient: 'from-blue-500 to-purple-600',
      backgroundImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      code: `function createWebsite() {
  const tech = {
    frontend: 'React/Next.js',
    backend: 'Node.js',
    database: 'MongoDB',
    hosting: 'Vercel'
  };
  return buildAwesome(tech);
}`
    },
    {
      icon: Smartphone,
      title: 'App Development', 
      description: 'Native and cross-platform mobile applications that engage users and drive business growth.',
      features: [
        'iOS & Android',
        'Cross-Platform',
        'UI/UX Design',
        'App Store Optimization'
      ],
      gradient: 'from-purple-500 to-pink-600',
      backgroundImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      code: `const mobileApp = {
  platform: ['iOS', 'Android'],
  framework: 'React Native',
  features: [
    'Push Notifications',
    'Offline Support',
    'Analytics Integration'
  ]
};`
    },
    {
      icon: Code,
      title: 'Python Tutoring',
      description: 'Comprehensive Python education programs designed to equip learners with essential programming skills.',
      features: [
        'Beginner to Advanced',
        'One-on-One Sessions',
        'Project-Based Learning',
        'Career Guidance'
      ],
      gradient: 'from-green-500 to-blue-600',
      backgroundImage: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=400&h=300&fit=crop',
      code: `def learn_python():
    skills = [
        'Data Structures',
        'Web Development',
        'Machine Learning',
        'API Development'
    ]
    return master(skills)`
    },
    {
      icon: User,
      title: 'Mentoring',
      description: 'Strategic guidance and personalized coaching to accelerate your entrepreneurial journey and business growth.',
      features: [
        'Strategic Planning',
        'Leadership Development',
        'Market Analysis',
        'Growth Strategies'
      ],
      gradient: 'from-orange-500 to-red-600',
      backgroundImage: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
      code: `const mentorship = {
  approach: 'Personalized',
  focus: ['Strategy', 'Leadership'],
  outcome: 'Accelerated Growth',
  sessions: 'Weekly 1-on-1'
};`
    }
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % services.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-l from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-r from-purple-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            We offer comprehensive technology solutions to help your business thrive in the digital age.
          </p>
        </div>

        {/* Mobile Card Layout (visible on small screens) */}
        <div className="block lg:hidden">
          <div className="relative">
            {/* Current service card */}
            <div className="bg-card/80 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl mx-4">
              <div 
                className="h-48 bg-cover bg-center relative"
                style={{
                  backgroundImage: `url(${services[currentIndex].backgroundImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${services[currentIndex].gradient} flex items-center justify-center mb-2`}>
                    {React.createElement(services[currentIndex].icon, { className: "w-6 h-6 text-white" })}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {services[currentIndex].title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {services[currentIndex].description}
                </p>
                
                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {services[currentIndex].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button
                  onClick={() => navigate('/contact')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Mobile Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-blue-400 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
            
            {/* Mobile Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop 3D Carousel (hidden on small screens) */}
        <div className="hidden lg:block">
          <div className="relative h-[600px] flex items-center justify-center perspective-1000">
            <div className="relative w-full max-w-6xl">
            
            {/* Carousel */}
            <div 
              className="relative h-[500px] transform-style-preserve-3d transition-transform duration-600 ease-out touch-pan-y"
              style={{
                transform: `rotateY(${-currentIndex * 120}deg)`
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {services.map((service, index) => {
                const angle = index * 120;
                const isActive = index === currentIndex;
                
                return (
                  <div
                    key={index}
                    className={`absolute top-0 left-1/2 w-[400px] h-[500px] transform-style-preserve-3d transition-all duration-600 ${
                      isActive ? 'z-20' : 'z-10'
                    }`}
                    style={{
                      transform: `translateX(-50%) rotateY(${angle}deg) translateZ(300px)`,
                      transformOrigin: 'center center'
                    }}
                  >
                    {/* Service Card */}
                    <div className={`relative w-full h-full backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl transform transition-all duration-300 ${
                      isActive ? 'scale-110' : 'scale-100'
                    }`}>
                      
                      {/* Background Image - More Visible */}
                      <div 
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `url(${service.backgroundImage})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      ></div>
                      
                      {/* Gradient overlay for readability - Less opaque */}
                      <div className={`absolute inset-0 bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70`}></div>
                      
                      {/* Card Header */}
                      <div className="relative z-10 p-6 border-b border-white/10 backdrop-blur-sm bg-black/20">
                        <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl mb-4 shadow-lg`}>
                          {React.createElement(service.icon, { className: "w-8 h-8 text-white" })}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="relative z-10 p-6 backdrop-blur-sm bg-black/20">
                        <div className="space-y-3 mb-6">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-3">
                              <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full`}></div>
                              <span className="text-sm font-medium text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Button 
                          className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 transition-opacity group`}
                          onClick={() => navigate('/contact')}
                        >
                          Acquire
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-3 z-30">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => !isAnimating && setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button 
            className="tech-button text-lg px-8 py-4"
            onClick={() => navigate('/contact')}
          >
            Get a Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
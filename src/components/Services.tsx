import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Globe, Smartphone, Code, User, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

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

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We offer comprehensive technology solutions to help your business thrive in the digital age.
          </p>
        </div>

        {/* 3D Carousel Container */}
        <div className="relative h-[600px] flex items-center justify-center perspective-1000">
          <div className="relative w-full max-w-6xl">
            
            {/* Carousel */}
            <div 
              className="relative h-[500px] transform-style-preserve-3d transition-transform duration-600 ease-out"
              style={{
                transform: `rotateY(${-currentIndex * 120}deg)`
              }}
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
                          <service.icon className="w-8 h-8 text-white" />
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
import { Button } from '@/components/ui/button';
import { 
  Zap, 
  Shield, 
  Users, 
  Trophy, 
  Clock, 
  HeartHandshake,
  Lightbulb,
  Target 
} from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Zap,
      title: 'INNOVATION',
      subtitle: 'Cutting-Edge Technology',
      description: 'The latest technologies and frameworks ensure your project is future-proof and scalable with modern solutions.',
      price: '$299 / 5 Days',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=400&q=80',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'SECURITY',
      subtitle: 'Secure & Reliable',
      description: 'Your data security is our priority with industry-standard security practices implemented in every project.',
      price: '$499 / 7 Days',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=400&q=80',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: Users,
      title: 'EXPERTISE',
      subtitle: 'Expert Team',
      description: 'Our diverse team of experts brings years of experience across multiple technologies and industries.',
      price: '$399 / 6 Days',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Trophy,
      title: 'RESULTS',
      subtitle: 'Proven Track Record',
      description: '100+ successful projects delivered with 99% client satisfaction rate and on-time delivery guaranteed.',
      price: '$599 / 8 Days',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
      color: 'from-blue-400 to-purple-500'
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            <span className="text-blue-400">Product </span>
            <span className="gradient-text">Cards</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            <span className="text-gray-300">with </span>
            <span className="text-white font-semibold">Flip Design</span>
          </p>
        </div>

        {/* Flip Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="group perspective-1000 h-[400px]">
              <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
                
                {/* Front Side */}
                <div className="absolute inset-0 w-full h-full backface-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
                    
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={reason.image} 
                        alt={reason.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Title Overlay */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white text-2xl font-bold tracking-wider">
                          {reason.title}
                        </h3>
                        <div className="w-12 h-0.5 bg-white mt-2"></div>
                        <p className="text-gray-300 text-sm mt-2">
                          {reason.subtitle}
                        </p>
                      </div>
                    </div>
                    
                    {/* Front Content */}
                    <div className="p-6 flex flex-col justify-between h-[calc(100%-12rem)]">
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${reason.color} rounded-lg mb-4`}>
                        <reason.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="mt-auto">
                        <div className="text-2xl font-bold text-white mb-2">
                          {reason.price}
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                          Professional service package
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600/95 to-blue-800/95 backdrop-blur-xl rounded-2xl border border-blue-500/50 overflow-hidden shadow-2xl">
                    <div className="p-6 h-full flex flex-col justify-between">
                      
                      {/* Back Header */}
                      <div className="text-center">
                        <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${reason.color} rounded-xl mb-4 shadow-lg`}>
                          <reason.icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2">
                          {reason.subtitle}
                        </h3>
                      </div>

                      {/* Description */}
                      <div className="flex-1 flex items-center">
                        <p className="text-white/90 text-sm leading-relaxed text-center">
                          {reason.description}
                        </p>
                      </div>

                      {/* Bottom Section */}
                      <div className="text-center">
                        <div className="text-xl font-bold text-white mb-4">
                          {reason.price}
                        </div>
                        <Button className="w-full bg-black hover:bg-gray-900 text-white border-0">
                          BUY NOW
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
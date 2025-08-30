import { Card, CardContent } from '@/components/ui/card';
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
      title: 'Cutting-Edge Technology',
      description: 'We use the latest technologies and frameworks to ensure your project is future-proof and scalable.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data security is our priority. We implement industry-standard security practices in every project.',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our diverse team of experts brings years of experience across multiple technologies and industries.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Trophy,
      title: 'Proven Track Record',
      description: '100+ successful projects delivered with 99% client satisfaction rate and on-time delivery.',
      color: 'from-blue-400 to-purple-500'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock support ensures your business never stops running. We\'re here when you need us.',
      color: 'from-red-400 to-pink-500'
    },
    {
      icon: HeartHandshake,
      title: 'Personalized Service',
      description: 'Every client is unique. We tailor our solutions to meet your specific needs and business goals.',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description: 'We don\'t just follow trends - we create them. Our innovative approach sets you ahead of competition.',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on delivering measurable results that drive your business growth and success.',
      color: 'from-emerald-400 to-cyan-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 tech-grid opacity-5"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">MMQ TECH</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine innovation, quality, and personalized service to deliver exceptional 
            results that exceed your expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <Card 
              key={index} 
              className="group hover-lift border-primary/20 overflow-hidden fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center relative">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${reason.color} rounded-xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <reason.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20">
          <Card className="card-glow border-primary/20 overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div className="fade-in" style={{ animationDelay: '0.1s' }}>
                  <div className="text-4xl font-bold gradient-text mb-2">100+</div>
                  <div className="text-muted-foreground">Projects Completed</div>
                </div>
                <div className="fade-in" style={{ animationDelay: '0.2s' }}>
                  <div className="text-4xl font-bold gradient-text mb-2">99%</div>
                  <div className="text-muted-foreground">Client Satisfaction</div>
                </div>
                <div className="fade-in" style={{ animationDelay: '0.3s' }}>
                  <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                  <div className="text-muted-foreground">Happy Clients</div>
                </div>
                <div className="fade-in" style={{ animationDelay: '0.4s' }}>
                  <div className="text-4xl font-bold gradient-text mb-2">3+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
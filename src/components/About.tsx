import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Delivering high-quality, tailored solutions that drive real business results.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Building lasting partnerships through personalized service and support.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Leveraging cutting-edge technology to create tomorrow\'s solutions today.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining the highest standards in every project we undertake.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">MMQ TECH</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are a cutting-edge technology company specializing in transforming ideas into 
            powerful digital experiences through innovative web development, app creation, and Python education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="fade-in">
            <h3 className="text-3xl font-bold mb-6 text-primary">Our Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At MMQ TECH, we're committed to delivering high-quality, tailored solutions while 
              equipping learners with Python skills to thrive in a tech-driven world. We believe 
              in empowering businesses and individuals through technology.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our team combines technical expertise with creative vision to build solutions that 
              not only meet today's needs but anticipate tomorrow's challenges.
            </p>
          </div>
          
          <div className="fade-in">
            <div className="relative">
              <div className="absolute inset-0 gradient-bg rounded-2xl blur-3xl opacity-20"></div>
              <Card className="relative hover-lift card-glow border-primary/20">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-2">99%</div>
                    <div className="text-muted-foreground mb-4">Client Satisfaction</div>
                    <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                    <div className="text-muted-foreground mb-4">Support Available</div>
                    <div className="text-3xl font-bold gradient-text mb-2">100%</div>
                    <div className="text-muted-foreground">Quality Guaranteed</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="hover-lift border-primary/20 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
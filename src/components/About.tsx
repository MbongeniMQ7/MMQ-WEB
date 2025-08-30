import { Lightbulb, Target, Users, Rocket, Brain, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 tech-gradient opacity-30" />
      <div className="tech-orb w-80 h-80 top-20 right-10 opacity-30" />
      <div className="tech-orb w-60 h-60 bottom-20 left-10 opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 fade-in">
          <div className="inline-flex items-center px-6 py-2 rounded-full section-glass border mb-6">
            <Rocket className="w-5 h-5 text-primary mr-2" />
            <span className="text-primary font-semibold">INNOVATION LABS</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Revolutionary <span className="gradient-text">Systems</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Explore the cutting-edge platforms and technologies we've developed to solve 
            complex real-world challenges and drive the future of innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="interactive-card p-8 rounded-2xl fade-in hover-lift group">
            <div className="relative">
              <div className="w-16 h-16 card-gradient rounded-2xl flex items-center justify-center mb-6 tech-glow group-hover:animate-pulse">
                <Brain className="w-8 h-8 text-primary-glow" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">AI Innovation Lab</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Research and develop AI, ML, predictive systems, and autonomous agents 
              that revolutionize how we interact with technology.
            </p>
            <div className="flex items-center text-primary text-sm font-semibold">
              <span className="mr-2">39% Active Research</span>
              <div className="skill-meter flex-1">
                <div className="skill-fill w-[39%]" />
              </div>
            </div>
          </div>

          <div className="interactive-card p-8 rounded-2xl fade-in hover-lift group">
            <div className="relative">
              <div className="w-16 h-16 card-gradient rounded-2xl flex items-center justify-center mb-6 tech-glow group-hover:animate-pulse">
                <Globe className="w-8 h-8 text-primary-glow" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">Systems Lab</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Builds all software systems, integrations, and platforms across MMQ TECH, 
              creating robust infrastructure for tomorrow's solutions.
            </p>
            <div className="flex items-center text-primary text-sm font-semibold">
              <span className="mr-2">28% Development</span>
              <div className="skill-meter flex-1">
                <div className="skill-fill w-[28%]" />
              </div>
            </div>
          </div>

          <div className="interactive-card p-8 rounded-2xl fade-in hover-lift group">
            <div className="relative">
              <div className="w-16 h-16 card-gradient rounded-2xl flex items-center justify-center mb-6 tech-glow group-hover:animate-pulse">
                <Users className="w-8 h-8 text-primary-glow" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">HumanTech Lab</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Develop human-centric computing, UX, assistive technologies, and interfaces 
              that bridge the gap between human needs and technological capability.
            </p>
            <div className="flex items-center text-primary text-sm font-semibold">
              <span className="mr-2">12% Innovation</span>
              <div className="skill-meter flex-1">
                <div className="skill-fill w-[12%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats section with futuristic design */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold mb-12 gradient-text">Innovation Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="group">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:animate-pulse">50+</div>
              <div className="text-muted-foreground">Team Members</div>
              <div className="text-xs text-primary mt-1">Brilliant minds from all provinces</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:animate-pulse">25+</div>
              <div className="text-muted-foreground">Patents Filed</div>
              <div className="text-xs text-primary mt-1">Groundbreaking innovations protected</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:animate-pulse">15+</div>
              <div className="text-muted-foreground">Startups Launched</div>
              <div className="text-xs text-primary mt-1">Companies born from our innovations</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:animate-pulse">1M+</div>
              <div className="text-muted-foreground">Impact Generated</div>
              <div className="text-xs text-primary mt-1">Value created across all ventures</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Linkedin, Twitter, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const Team = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const teamMembers = [
    {
      name: 'Mbongeni Qwabe',
      role: 'SOFTWARE DEVELOPER & FOUNDER',
      bio: 'Visionary leader and founder of MMQ TECH, driving innovation and excellence in technology solutions.',
      image: '/img/mbongeni.jpg',
      skills: ['Leadership', 'Strategy', 'Business Development', 'Tech Vision'],
      social: {
        linkedin: 'https://www.linkedin.com/in/mbongeni-qwabe-476b4431a?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BUGLs9RyjTAKEnsWoRcP5BA%3D%3D',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Tafara Edmund Shava',
      role: 'LEAD DEVELOPER',
      bio: 'Full-stack developer with expertise in modern web technologies and scalable application architecture.',
      image: '/img/tafara.jpg',
      skills: ['React', 'Node.js', 'Python', 'Cloud Computing'],
      social: {
        linkedin: 'https://linkedin.com/in/tafara-shava',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Modise Mogane',
      role: 'TECH SPECIALIST & DIRECTOR',
      bio: 'Technology specialist focused on innovative solutions and cutting-edge development practices.',
      image: '/img/modise.jpg',
      skills: ['JavaScript', 'System Architecture', 'DevOps', 'AI/ML'],
      social: {
        linkedin: 'https://www.linkedin.com/in/modise-mogane-0125122b9?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bk5eTrHEARYm04uzBE5Ogvw%3D%3D',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Kamohelo Kele',
      role: 'UI/UX DESIGNER',
      bio: 'Creative designer passionate about crafting beautiful, user-centered digital experiences.',
      image: '/img/kamohelo.jpg',
      skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping'],
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Tankiso Siyabonga Nyapisi',
      role: 'DATA ANALYST',
      bio: 'Data specialist with expertise in analytics, insights, and data-driven decision making.',
      image: '/img/tankiso.jpg',
      skills: ['Data Analysis', 'Python', 'SQL', 'Data Visualization'],
      social: {
        linkedin: 'https://www.linkedin.com/in/tankiso-nyapisi-332b92307?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BcciS%2FB1iRBmrqiw%2FgYFNdw%3D%3D',
        twitter: '#',
        github: '#'
      }
    }
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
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
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="team" className="py-12 sm:py-16 lg:py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-r from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-l from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-wide">
            <span className="text-gray-300">OUR </span>
            <span className="gradient-text">TEAM</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Meet the talented individuals behind MMQ TECH's success
          </p>
        </div>

        {/* Modern Carousel Container */}
        <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
          <div className="relative w-full max-w-5xl">
            
            {/* Team Member Cards Container */}
            <div 
              className="relative h-[350px] sm:h-[450px] lg:h-[500px] flex items-center justify-center touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              
              {/* Background Cards */}
              <div className="absolute flex items-center justify-center w-full">
                {teamMembers.map((member, index) => {
                  const offset = index - currentIndex;
                  const isCenter = offset === 0;
                  const isLeft = offset === -1 || (offset === teamMembers.length - 1 && currentIndex === 0);
                  const isRight = offset === 1 || (offset === -(teamMembers.length - 1) && currentIndex === teamMembers.length - 1);
                  
                  let transform = 'translateX(-50%) scale(0.8) translateZ(-200px)';
                  let opacity = 0.3;
                  let zIndex = 1;
                  
                  if (isCenter) {
                    transform = 'translateX(-50%) scale(1) translateZ(0px)';
                    opacity = 1;
                    zIndex = 10;
                  } else if (isLeft) {
                    transform = 'translateX(-150%) scale(0.85) translateZ(-100px) rotateY(25deg)';
                    opacity = 0.6;
                    zIndex = 5;
                  } else if (isRight) {
                    transform = 'translateX(50%) scale(0.85) translateZ(-100px) rotateY(-25deg)';
                    opacity = 0.6;
                    zIndex = 5;
                  }

                  return (
                    <div
                      key={index}
                      className="absolute left-1/2 transition-all duration-600 ease-out"
                      style={{
                        transform,
                        opacity,
                        zIndex,
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {/* Team Member Card */}
                      <div className="w-[280px] sm:w-[320px] lg:w-[350px] h-[350px] sm:h-[400px] lg:h-[450px] bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-3xl border border-gray-700/50 overflow-hidden shadow-2xl">
                        
                        {/* Profile Image */}
                        <div className="relative h-[220px] sm:h-[250px] lg:h-[280px] overflow-hidden">
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                            style={{
                              objectPosition: 'center top'
                            }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = '/img/placeholder.svg';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          
                          {/* Social Icons */}
                          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3">
                            <a 
                              href={member.social.linkedin} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                              <Linkedin className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                            </a>
                            <a 
                              href={member.social.twitter} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                              <Twitter className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                            </a>
                            <a 
                              href={member.social.github} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                              <Github className="w-4 h-4 text-white" />
                            </a>
                          </div>
                        </div>
                        
                        {/* Member Info */}
                        <div className="p-4 sm:p-5 lg:p-6 text-center">
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1">
                            {member.name}
                          </h3>
                          <div className="text-blue-400 font-semibold text-xs sm:text-sm tracking-wider mb-2 sm:mb-3">
                            {member.role}
                          </div>
                          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                            {member.bio}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>            {/* Dots Indicator */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {teamMembers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => !isAnimating && setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-blue-400' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-2">Want to Join Our Team?</h3>
              <p className="text-muted-foreground">We're always looking for talented individuals to join our growing team.</p>
            </div>
            <Button className="tech-button shrink-0">
              View Openings
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Linkedin, Twitter, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const Team = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
      skills: ['UI Design', 'UX Research', 'Figma', 'Adobe Creative Suite'],
      social: {
        linkedin: 'https://linkedin.com/in/kamohelo-kele',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Tankiso Modise',
      role: 'BACKEND DEVELOPER',
      bio: 'Backend specialist with a passion for building robust, scalable server-side applications.',
      image: '/img/tankiso.jpg',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      social: {
        linkedin: 'https://linkedin.com/in/tankiso-modise',
        twitter: '#',
        github: '#'
      }
    }
  ];

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  if (isMobile) {
    // Mobile Layout - Simple card stack
    return (
      <section className="min-h-screen bg-black relative overflow-hidden py-16 px-4">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-black to-purple-900/10"></div>
        
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gray-300">OUR </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">TEAM</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Meet the talented individuals behind MMQ TECH's success
            </p>
          </div>

          {/* Mobile Team Member */}
          <div className="max-w-sm mx-auto">
            <div className="bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
              
              {/* Profile Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={teamMembers[currentIndex].image} 
                  alt={teamMembers[currentIndex].name}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.src = '/placeholder.svg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Social Icons */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                  <a 
                    href={teamMembers[currentIndex].social.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300"
                  >
                    <Linkedin className="w-4 h-4 text-white" />
                  </a>
                  <a 
                    href={teamMembers[currentIndex].social.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300"
                  >
                    <Twitter className="w-4 h-4 text-white" />
                  </a>
                  <a 
                    href={teamMembers[currentIndex].social.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300"
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>
              
              {/* Member Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {teamMembers[currentIndex].name}
                </h3>
                <p className="text-blue-400 text-sm font-medium mb-3">
                  {teamMembers[currentIndex].role}
                </p>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {teamMembers[currentIndex].bio}
                </p>
                
                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {teamMembers[currentIndex].skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevSlide}
                className="text-white hover:text-blue-400 hover:bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {teamMembers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-blue-400 w-6' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={nextSlide}
                className="text-white hover:text-blue-400 hover:bg-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Desktop Layout - 3D Carousel
  return (
    <section className="min-h-screen bg-black relative overflow-hidden py-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-black to-purple-900/20"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            <span className="text-gray-300">OUR </span>
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">TEAM</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Meet the talented individuals behind MMQ TECH's success
          </p>
        </div>

        {/* Desktop Carousel Container */}
        <div className="relative h-[600px] flex items-center justify-center">
          <div className="relative w-full max-w-5xl">
            
            {/* Team Member Cards Container */}
            <div className="relative h-[500px] flex items-center justify-center">
              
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
                      className="absolute left-1/2 transition-all duration-600 ease-out cursor-pointer"
                      style={{
                        transform,
                        opacity,
                        zIndex,
                        transformStyle: 'preserve-3d'
                      }}
                      onClick={() => goToSlide(index)}
                    >
                      {/* Team Member Card */}
                      <div className="w-[350px] h-[450px] bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-3xl border border-gray-700/50 overflow-hidden shadow-2xl">
                        
                        {/* Profile Image */}
                        <div className="relative h-[280px] overflow-hidden">
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                            onError={(e) => {
                              const img = e.target as HTMLImageElement;
                              img.src = '/placeholder.svg';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          
                          {/* Social Icons */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                            <a 
                              href={member.social.linkedin} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                              <Linkedin className="w-4 h-4 text-white" />
                            </a>
                            <a 
                              href={member.social.twitter} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                              <Twitter className="w-4 h-4 text-white" />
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
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">
                            {member.name}
                          </h3>
                          <p className="text-blue-400 text-sm font-semibold mb-3 tracking-wider">
                            {member.role}
                          </p>
                          <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                            {member.bio}
                          </p>
                          
                          {/* Skills */}
                          <div className="flex flex-wrap gap-2">
                            {member.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex}
                                className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30 backdrop-blur-sm"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
              <Button
                variant="ghost"
                size="lg"
                onClick={prevSlide}
                className="pointer-events-auto -ml-16 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:text-blue-400 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="lg"
                onClick={nextSlide}
                className="pointer-events-auto -mr-16 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:text-blue-400 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-12">
          {teamMembers.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-blue-400 scale-125 shadow-lg shadow-blue-400/50' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

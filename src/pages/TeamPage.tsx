import Navigation from '@/components/Navigation';
import Team from '@/components/Team';
import Footer from '@/components/Footer';

const TeamPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20"> {/* Add padding to account for fixed navigation */}
        {/* About MMQ TECH Section */}
        <section className="py-20 bg-background relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                About <span className="text-blue-400">MMQ TECH</span>
              </h2>
              
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div className="text-left space-y-6">
                  <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/30">
                    <h3 className="text-2xl font-bold text-blue-400 mb-4">Our Beginning</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Founded in <span className="text-white font-semibold">2024</span>, MMQ TECH emerged from a simple yet powerful vision: 
                      to bridge the gap between innovative technology and practical business solutions. What started as a passion project 
                      by a group of dedicated developers has grown into a trusted partner for businesses seeking digital transformation.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-xl rounded-2xl p-8 border border-blue-700/30">
                    <h3 className="text-2xl font-bold text-blue-400 mb-4">Our Motivation</h3>
                    <p className="text-gray-300 leading-relaxed">
                      We believe that every great idea deserves exceptional execution. Our motivation stems from seeing businesses 
                      struggle with outdated systems and recognizing the transformative power of modern technology. We're driven by 
                      the opportunity to turn complex challenges into elegant, scalable solutions.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-green-900/30 to-teal-900/30 backdrop-blur-xl rounded-2xl p-8 border border-green-700/30">
                    <h3 className="text-2xl font-bold text-green-400 mb-4">Our Mission</h3>
                    <p className="text-gray-300 leading-relaxed">
                      To empower businesses through innovative web development, mobile applications, and comprehensive Python education. 
                      We strive to create digital experiences that not only meet today's needs but anticipate tomorrow's challenges.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-2xl p-8 border border-purple-700/30">
                    <h3 className="text-2xl font-bold text-purple-400 mb-4">Our Values</h3>
                    <ul className="text-gray-300 space-y-2">
                      <li className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span>Innovation through collaboration</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>Quality without compromise</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>Continuous learning and growth</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span>Client success as our priority</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/30">
                <h3 className="text-3xl font-bold text-white mb-4">The Journey Continues</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  From our humble beginnings to becoming a trusted technology partner, MMQ TECH has consistently delivered 
                  cutting-edge solutions across web development, mobile applications, and educational services. Today, we're 
                  proud to work with businesses of all sizes, helping them navigate the digital landscape with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <Team />
      </div>
      <Footer />
    </div>
  );
};

export default TeamPage;

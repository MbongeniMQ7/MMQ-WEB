import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/home', type: 'route' },
    { name: 'Team', href: '/team', type: 'route' },
    { name: 'Contact', href: '/contact', type: 'route' },
  ];

  const handleNavClick = (itemName: string) => {
    setActiveItem(itemName);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/80 backdrop-blur-2xl border-b border-blue-500/20 shadow-lg shadow-blue-500/10' 
        : 'bg-gradient-to-r from-black/40 via-black/60 to-black/40 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo with enhanced styling */}
          <Link to="/home" className="flex items-center space-x-3 group">
            <div className="relative">
              <img 
                src="/lovable-uploads/376ff17f-b1d5-4740-b69a-2a5a58b8bed5.png" 
                alt="MMQ TECH Logo" 
                className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="text-white font-bold text-2xl tracking-wide bg-gradient-to-r from-blue-400 via-white to-purple-400 bg-clip-text text-transparent">
              MMQ TECH
            </span>
          </Link>

          {/* Desktop Navigation - Enhanced Modern Style */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleNavClick(item.name)}
                className={`relative text-lg font-semibold transition-all duration-300 px-6 py-3 rounded-xl group ${
                  activeItem === item.name 
                    ? 'text-white bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 shadow-lg shadow-blue-500/20' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-blue-500/20'
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                
                {/* Animated background gradient */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  activeItem === item.name ? 'opacity-100' : ''
                }`}></div>
                
                {/* Active indicator line */}
                {activeItem === item.name && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                )}
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/0 via-blue-400/5 to-purple-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button - Enhanced */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative p-3 text-white hover:text-blue-400 transition-all duration-300 rounded-xl hover:bg-white/5 border border-transparent hover:border-blue-500/20"
          >
            <div className="relative z-10">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </div>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Enhanced Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-2xl border-t border-blue-500/20 shadow-lg">
          <nav className="container mx-auto px-6 py-8">
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => {
                    setIsOpen(false);
                    handleNavClick(item.name);
                  }}
                  className={`text-lg font-semibold py-4 px-6 rounded-xl transition-all duration-300 border ${
                    activeItem === item.name
                      ? 'text-white bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-500/30 shadow-lg shadow-blue-500/20'
                      : 'text-gray-300 hover:text-white hover:bg-white/5 border-transparent hover:border-blue-500/20'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.name}</span>
                    {activeItem === item.name && (
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navigation;
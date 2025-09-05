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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white transition-colors duration-200"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-sm border-t border-gray-800">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleNavClick(item.name)}
                className={`block px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  activeItem === item.name
                    ? 'text-white bg-blue-600'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200 mt-4"
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navigation;
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { navigateTo } = useNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-900 text-white py-2 hidden lg:block">
        <div className="container mx-auto px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone size={14} />
                <span>+90 555 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} />
                <span>info@plicesslife.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={14} />
                <span>Pazartesi - Cumartesi: 09:00 - 18:00</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={14} />
              <span>İstanbul, Türkiye</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-2xl border-b border-gray-100' 
          : 'bg-white/90 backdrop-blur-sm'
      } ${isScrolled ? 'lg:top-0' : 'lg:top-10'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl lg:text-2xl font-serif">P</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-luxury-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-primary-900 font-serif tracking-tight">
                  Plicess Life
                </div>
                <div className="text-xs lg:text-sm text-primary-600 font-medium tracking-wide">
                  PREMIUM PLISSE SYSTEMS
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {[
                { id: 'home', label: 'Ana Sayfa' },
                { id: 'products', label: 'Ürünler' },
                { id: 'campaigns', label: 'Kampanyalar' },
                { id: 'order', label: 'Sipariş Ver' },
                { id: 'contact', label: 'İletişim' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'home' || item.id === 'products' || item.id === 'campaigns' || item.id === 'order') {
                      navigateTo(item.id as any);
                    } else {
                      scrollToSection(item.id);
                    }
                  }}
                  className="relative px-6 py-3 text-primary-700 hover:text-accent-600 font-medium text-base transition-all duration-300 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-accent-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => navigateTo('order')}
                className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-3 rounded-xl font-semibold text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Ücretsiz Teklif Al
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative z-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-8 h-8 flex items-center justify-center">
                {isMenuOpen ? (
                  <X size={28} className="text-primary-900" />
                ) : (
                  <Menu size={28} className="text-primary-900" />
                )}
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden fixed inset-0 bg-white z-40 transition-all duration-500 ${
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}>
            <div className="pt-32 pb-8 px-8">
              <nav className="space-y-2">
                {[
                  { id: 'home', label: 'Ana Sayfa' },
                  { id: 'products', label: 'Ürünler' },
                  { id: 'campaigns', label: 'Kampanyalar' },
                  { id: 'order', label: 'Sipariş Ver' },
                  { id: 'contact', label: 'İletişim' }
                ].map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'home' || item.id === 'products' || item.id === 'campaigns' || item.id === 'order') {
                        navigateTo(item.id as any);
                        setIsMenuOpen(false);
                      } else {
                        scrollToSection(item.id);
                      }
                    }}
                    className={`block w-full text-left py-4 px-6 text-2xl font-semibold text-primary-800 hover:text-accent-600 hover:bg-accent-50 rounded-xl transition-all duration-300 transform hover:translate-x-2 ${
                      isMenuOpen ? 'animate-slide-up' : ''
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="space-y-4">
                  <a href="tel:+905551234567" className="flex items-center space-x-3 text-primary-700 hover:text-accent-600 transition-colors duration-200">
                    <Phone size={20} />
                    <span className="text-lg font-medium">0555 123 45 67</span>
                  </a>
                  <a href="mailto:info@plicesslife.com" className="flex items-center space-x-3 text-primary-700 hover:text-accent-600 transition-colors duration-200">
                    <Mail size={20} />
                    <span className="text-lg font-medium">info@plicesslife.com</span>
                  </a>
                </div>
                
                <button
                  onClick={() => {
                    navigateTo('order');
                    setIsMenuOpen(false);
                  }}
                  className="w-full mt-8 bg-gradient-to-r from-accent-500 to-accent-600 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Ücretsiz Teklif Al
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
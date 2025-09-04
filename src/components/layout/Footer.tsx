import React from 'react';
import { Heart, Linkedin, Instagram, Facebook, MapPin, Phone, Mail, Award } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';

const Footer = () => {
  const { navigateTo } = useNavigation();
  
  return (
    <footer className="bg-primary-900 text-white py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl font-serif">P</span>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-white">Plicess Life</div>
                <div className="text-accent-300 text-sm font-medium tracking-wide">PREMIUM PLISSE SYSTEMS</div>
              </div>
            </div>
            
            <p className="text-white/80 leading-relaxed mb-8 max-w-md text-lg font-light">
              15 yıllık deneyimimiz ile Türkiye'nin önde gelen plisse perde üreticisiyiz. 
              Premium kalite, müşteri memnuniyeti ve yenilikçi tasarım anlayışımızla 
              yaşam alanlarınızı dönüştürüyoruz.
            </p>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                <Award className="text-accent-400" size={16} />
                <span className="text-white font-medium text-sm">15 Yıl Deneyim</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                <Award className="text-accent-400" size={16} />
                <span className="text-white font-medium text-sm">25 Yıl Garanti</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 hover:bg-accent-500 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                <Facebook size={24} className="text-white" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-accent-500 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                <Instagram size={24} className="text-white" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-accent-500 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                <Linkedin size={24} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-8 font-serif">Hızlı Erişim</h4>
            <ul className="space-y-4">
              {[
                { href: '#home', label: 'Ana Sayfa' },
                { href: '#products', label: 'Ürünler' },
                { href: '#campaigns', label: 'Kampanyalar' },
                { href: '#order', label: 'Sipariş Ver' },
                { href: '#contact', label: 'İletişim' }
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const page = link.href.replace('#', '');
                      if (page === 'home' || page === 'products' || page === 'campaigns' || page === 'order') {
                        navigateTo(page as any);
                      } else {
                        document.getElementById(page)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-white/80 hover:text-accent-400 transition-colors duration-300 text-base font-medium hover:translate-x-2 transform transition-transform duration-300 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-8 font-serif">Hizmetlerimiz</h4>
            <ul className="space-y-4 mb-8">
              {[
                'Ücretsiz Keşif & Ölçüm',
                'Özel Tasarım Danışmanlığı',
                'Profesyonel Üretim',
                'Uzman Montaj Hizmeti',
                'Satış Sonrası Teknik Destek',
                '25 Yıl Ürün Garantisi'
              ].map((service, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                  <span className="text-white/80 text-base font-medium">{service}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <a href="tel:+905551234567" className="flex items-center space-x-3 text-white/80 hover:text-accent-400 transition-colors duration-300 group">
                <Phone size={18} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="text-base font-medium">0555 123 45 67</span>
              </a>
              <a href="mailto:info@plicesslife.com" className="flex items-center space-x-3 text-white/80 hover:text-accent-400 transition-colors duration-300 group">
                <Mail size={18} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="text-base font-medium">info@plicesslife.com</span>
              </a>
              <div className="flex items-center space-x-3 text-white/80">
                <MapPin size={18} />
                <span className="text-base font-medium">İstanbul, Türkiye</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-16 pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="text-white/60 text-base font-medium">
                © 2025 Plicess Life. Tüm hakları saklıdır.
              </p>
              <p className="text-white/40 text-sm mt-2">
                Premium plisse perde sistemleri üreticisi
              </p>
            </div>
            
            <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8">
              <div className="flex items-center space-x-6 text-sm text-white/60">
                <a href="#" className="hover:text-accent-400 transition-colors duration-300">Gizlilik Politikası</a>
                <a href="#" className="hover:text-accent-400 transition-colors duration-300">Kullanım Şartları</a>
                <a href="#" className="hover:text-accent-400 transition-colors duration-300">KVKK</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { ArrowDown, CheckCircle, Star, Users, Award, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToFabrics = () => {
    const element = document.getElementById('fabrics');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-32">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-primary-700/60 z-10"></div>
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
          alt="Luxury interior with premium curtains"
          className="w-full h-full object-cover transform scale-110 animate-slow-zoom"
        />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-400/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 bg-luxury-500/20 rounded-full blur-xl animate-float-delayed"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 lg:px-8 text-center">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8 animate-fade-in">
            <Sparkles className="text-accent-400" size={20} />
            <span className="text-white font-medium text-base">15 Yıllık Deneyim & Premium Kalite</span>
          </div>

          <h1 className="font-serif font-bold text-white mb-8 leading-tight">
            <span className="block text-5xl md:text-7xl lg:text-8xl animate-slide-up">
              Plicess Life
            </span>
            <span className="block text-2xl md:text-4xl lg:text-5xl font-sans font-medium mt-4 text-accent-300 animate-slide-up animation-delay-300">
              Premium Plisse Perde Sistemleri
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 animate-slide-up animation-delay-600 max-w-4xl mx-auto leading-relaxed font-light">
            Yaşam alanlarınızı dönüştüren, yüksek kaliteli kumaşlar ve özel tasarım 
            alüminyum kasalar ile üretilen lüks perde çözümleri
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-slide-up animation-delay-900">
            <button
              onClick={() => (window as any).navigateTo?.('products')}
              className="group bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-10 py-5 rounded-2xl text-lg font-bold transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-accent-500/25"
            >
              <span className="flex items-center justify-center space-x-3">
                <span>Koleksiyonları Keşfet</span>
                <ArrowDown className="group-hover:translate-y-1 transition-transform duration-300" size={20} />
              </span>
            </button>
            <button
              onClick={() => (window as any).navigateTo?.('order')}
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-primary-900 px-10 py-5 rounded-2xl text-lg font-bold transition-all duration-500 transform hover:scale-105 shadow-xl"
            >
              Ücretsiz Teklif Al
            </button>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 animate-slide-up animation-delay-1200">
            <div className="group text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-accent-500 p-3 rounded-full">
                    <CheckCircle className="text-white" size={24} />
                  </div>
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">5</div>
                <p className="text-white/80 font-medium text-base">Kumaş Serisi</p>
              </div>
            </div>
            
            <div className="group text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-luxury-500 p-3 rounded-full">
                    <Star className="text-white" size={24} />
                  </div>
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">22</div>
                <p className="text-white/80 font-medium text-base">Renk Seçeneği</p>
              </div>
            </div>
            
            <div className="group text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-primary-500 p-3 rounded-full">
                    <Users className="text-white" size={24} />
                  </div>
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">2500+</div>
                <p className="text-white/80 font-medium text-base">Mutlu Müşteri</p>
              </div>
            </div>
            
            <div className="group text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-green-500 p-3 rounded-full">
                    <Award className="text-white" size={24} />
                  </div>
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">15</div>
                <p className="text-white/80 font-medium text-base">Yıl Deneyim</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30">
          <ArrowDown className="text-white" size={24} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
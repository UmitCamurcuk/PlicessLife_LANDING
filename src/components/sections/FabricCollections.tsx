import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Palette, Sparkles, Eye } from 'lucide-react';

const FabricCollections = () => {
  const [selectedFabric, setSelectedFabric] = useState('rose');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const fabricCollections = {
    rose: {
      name: 'Rose Collection',
      subtitle: 'Romantik Zarafet',
      description: 'Feminen dokunuşlar ve sıcak tonlarla yaşam alanlarınıza romantik bir atmosfer katın. Rose serisi, zarif renk geçişleri ve premium kumaş kalitesi ile öne çıkar.',
      colors: [
        { name: 'Rose 1 Beyaz', code: '#FFFFFF', hex: '#FFFFFF' },
        { name: 'Rose 2 Krem', code: '#F5F5DC', hex: '#F5F5DC' },
        { name: 'Rose 3 Koyu Krem', code: '#DEB887', hex: '#DEB887' },
        { name: 'Rose 4 Kiremit', code: '#B22222', hex: '#B22222' },
        { name: 'Rose 7 Siyah', code: '#000000', hex: '#000000' },
        { name: 'Rose 8 Koyu Gri', code: '#2F4F4F', hex: '#2F4F4F' },
        { name: 'Rose 9 Antrasit', code: '#36454F', hex: '#36454F' },
        { name: 'Rose 10 Gri', code: '#808080', hex: '#808080' }
      ],
      image: 'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg',
      features: ['UV Koruma', 'Antibakteriyel', 'Kolay Temizlik']
    },
    liva: {
      name: 'Liva Collection',
      subtitle: 'Doğal Elegans',
      description: 'Doğal dokular ve organik formlardan ilham alan Liva serisi, modern yaşamın hızına uyum sağlayan sakin ve huzurlu atmosfer yaratır.',
      colors: [
        { name: 'Natural White', code: '#F8F6F0', hex: '#F8F6F0' },
        { name: 'Warm Beige', code: '#D4C4A0', hex: '#D4C4A0' },
        { name: 'Earth Brown', code: '#8B4513', hex: '#8B4513' }
      ],
      image: 'https://images.pexels.com/photos/6969843/pexels-photo-6969843.jpeg',
      features: ['Ekolojik', 'Nefes Alabilir', 'Doğal Doku']
    },
    silver: {
      name: 'Silver Collection',
      subtitle: 'Metalik Lüks',
      description: 'Çağdaş tasarım anlayışı ile metalik parlaklığın buluştuğu Silver serisi, modern yaşam alanlarına sofistike bir dokunuş katar.',
      colors: [
        { name: 'Pure Silver', code: '#C0C0C0', hex: '#C0C0C0' },
        { name: 'Platinum Shine', code: '#E5E4E2', hex: '#E5E4E2' },
        { name: 'Antique Silver', code: '#B8B8B8', hex: '#B8B8B8' }
      ],
      image: 'https://images.pexels.com/photos/6969841/pexels-photo-6969841.jpeg',
      features: ['Işık Yansıtıcı', 'Korozyona Dayanıklı', 'Modern Tasarım']
    },
    jakar: {
      name: 'Jakar Collection',
      subtitle: 'Sıcak Metalik',
      description: 'Bakırın sıcak ve davetkar tonları ile mekanlarınıza lüks ve konfor katın. jakar serisi, zamansız elegansı modern yaşamla buluşturur.',
      colors: [
        { name: 'Copper Glow', code: '#B87333', hex: '#B87333' },
        { name: 'Rose Gold', code: '#E8B4B8', hex: '#E8B4B8' },
        { name: 'Antique Bronze', code: '#CD7F32', hex: '#CD7F32' }
      ],
      image: 'https://images.pexels.com/photos/6969840/pexels-photo-6969840.jpeg',
      features: ['Sıcak Tonlar', 'Lüks Görünüm', 'Dayanıklı Finish']
    },
    blackout: {
      name: 'Blackout Collection',
      subtitle: 'Tam Karartma',
      description: 'Mükemmel ışık kontrolü ve gizlilik sağlayan Blackout serisi, yatak odaları ve özel alanlar için ideal çözüm sunar.',
      colors: [
        { name: 'Deep Black', code: '#2D2D2D', hex: '#2D2D2D' },
        { name: 'Charcoal Grey', code: '#4A4A4A', hex: '#4A4A4A' },
        { name: 'Storm Grey', code: '#696969', hex: '#696969' }
      ],
      image: 'https://images.pexels.com/photos/6969842/pexels-photo-6969842.jpeg',
      features: ['%100 Karartma', 'Ses Yalıtımı', 'Gizlilik']
    }
  };

  const currentFabric = fabricCollections[selectedFabric as keyof typeof fabricCollections];

  return (
    <section id="fabrics" className="py-24 lg:py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-accent-100 rounded-full px-6 py-3 mb-6">
            <Palette className="text-accent-600" size={20} />
            <span className="text-accent-700 font-semibold text-base">Premium Koleksiyonlar</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-serif font-bold text-primary-900 mb-8 leading-tight">
            Kumaş <span className="text-accent-600">Koleksiyonlarımız</span>
          </h2>
          <p className="text-xl lg:text-2xl text-primary-600 max-w-4xl mx-auto leading-relaxed font-light">
            Her yaşam tarzına uygun, özenle seçilmiş premium kumaş seçeneklerimiz ile 
            mekanlarınızı kişiselleştirin
          </p>
        </div>

        {/* Fabric Selection Tabs */}
        <div className="flex flex-wrap justify-center mb-16 gap-3">
          {Object.entries(fabricCollections).map(([key, fabric]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedFabric(key);
                setSelectedColorIndex(0);
              }}
              className={`group relative px-8 py-4 rounded-2xl font-bold text-base transition-all duration-500 transform hover:scale-105 ${
                selectedFabric === key
                  ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-2xl shadow-accent-500/25'
                  : 'bg-white text-primary-700 hover:bg-accent-50 shadow-lg hover:shadow-xl border border-gray-200'
              }`}
            >
              <span className="relative z-10">{fabric.name}</span>
              {selectedFabric === key && (
                <div className="absolute inset-0 bg-gradient-to-r from-accent-400 to-accent-500 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Selected Fabric Display */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="grid lg:grid-cols-5 gap-0">
            {/* Image Section */}
            <div className="lg:col-span-3 relative group">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-[600px] overflow-hidden">
                <img
                  src={currentFabric.image}
                  alt={currentFabric.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                
                {/* Floating Info Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="font-bold text-xl text-primary-900 mb-2">{currentFabric.subtitle}</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentFabric.features.map((feature, index) => (
                      <span key={index} className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:col-span-2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-4xl lg:text-5xl font-serif font-bold text-primary-900 mb-4 leading-tight">
                    {currentFabric.name}
                  </h3>
                  <div className="w-20 h-1 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full mb-6"></div>
                  <p className="text-lg lg:text-xl text-primary-600 leading-relaxed font-light">
                    {currentFabric.description}
                  </p>
                </div>

                {/* Color Palette */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-2xl font-bold text-primary-900">Renk Paleti</h4>
                    <span className="text-primary-500 font-medium text-base">
                      {currentFabric.colors.length} Renk
                    </span>
                  </div>
                  
                  {/* Selected Color Display */}
                  <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                    <div className="flex items-center space-x-4">
                      <div
                        className="w-16 h-16 rounded-2xl shadow-lg border-4 border-white"
                        style={{ backgroundColor: currentFabric.colors[selectedColorIndex].code }}
                      ></div>
                      <div>
                        <h5 className="font-bold text-lg text-primary-900">
                          {currentFabric.colors[selectedColorIndex].name}
                        </h5>
                        <p className="text-primary-500 font-mono text-sm">
                          {currentFabric.colors[selectedColorIndex].hex}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Color Grid */}
                  <div className="grid grid-cols-5 gap-3">
                    {currentFabric.colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedColorIndex(index)}
                        className={`group relative aspect-square rounded-xl transition-all duration-300 transform hover:scale-110 ${
                          selectedColorIndex === index 
                            ? 'ring-4 ring-accent-500 shadow-xl' 
                            : 'hover:shadow-lg'
                        }`}
                      >
                        <div
                          className="w-full h-full rounded-xl border-2 border-gray-200 group-hover:border-accent-400 transition-all duration-300"
                          style={{ backgroundColor: color.code }}
                        ></div>
                        {selectedColorIndex === index && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Eye className="text-white drop-shadow-lg" size={20} />
                          </div>
                        )}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-primary-900 text-white px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
                            {color.name}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => (window as any).navigateTo?.('order')}
                  className="w-full bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <Sparkles size={20} />
                  <span>Bu Koleksiyonu Sipariş Et</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Navigation */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-4 bg-white rounded-2xl p-2 shadow-lg">
            <button
              onClick={() => {
                const keys = Object.keys(fabricCollections);
                const currentIndex = keys.indexOf(selectedFabric);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : keys.length - 1;
                setSelectedFabric(keys[prevIndex]);
                setSelectedColorIndex(0);
              }}
              className="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <ChevronLeft className="text-primary-600" size={24} />
            </button>
            
            <div className="flex space-x-2">
              {Object.keys(fabricCollections).map((key, index) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedFabric(key);
                    setSelectedColorIndex(0);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    selectedFabric === key ? 'bg-accent-500 w-8' : 'bg-gray-300 hover:bg-accent-300'
                  }`}
                ></button>
              ))}
            </div>
            
            <button
              onClick={() => {
                const keys = Object.keys(fabricCollections);
                const currentIndex = keys.indexOf(selectedFabric);
                const nextIndex = currentIndex < keys.length - 1 ? currentIndex + 1 : 0;
                setSelectedFabric(keys[nextIndex]);
                setSelectedColorIndex(0);
              }}
              className="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <ChevronRight className="text-primary-600" size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FabricCollections;
import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Award, Users, Calendar } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon İletişim',
      details: ['+90 555 123 45 67', '+90 212 123 45 67'],
      action: 'tel:+905551234567',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Mail,
      title: 'Email İletişim',
      details: ['info@plicesslife.com', 'siparis@plicesslife.com'],
      action: 'mailto:info@plicesslife.com',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: MapPin,
      title: 'Showroom & Üretim',
      details: ['İstanbul, Türkiye', 'Fabrika ve Showroom Merkezi'],
      action: null,
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      details: ['Pazartesi - Cumartesi: 09:00 - 18:00', 'Pazar: Randevulu Hizmet'],
      action: null,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const services = [
    { icon: Calendar, title: 'Ücretsiz Keşif', description: 'Mekanınızda profesyonel ölçüm' },
    { icon: Award, title: '25 Yıl Garanti', description: 'Ürün ve işçilik garantisi' },
    { icon: Users, title: '7/24 Destek', description: 'Satış sonrası teknik destek' },
    { icon: MessageCircle, title: 'Hızlı İletişim', description: 'WhatsApp üzerinden anlık destek' }
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-primary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-accent-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-luxury-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20">
            <MessageCircle className="text-accent-400" size={20} />
            <span className="text-white font-semibold text-base">İletişim & Destek</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-8 leading-tight">
            Bizimle <span className="text-accent-400">İletişime Geçin</span>
          </h2>
          <p className="text-xl lg:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light">
            15 yıllık deneyimimiz ve profesyonel ekibimiz ile size en iyi hizmeti sunmaya hazırız
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <div key={index} className="group">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 h-full hover:bg-white/20 transition-all duration-500 transform hover:scale-105 shadow-xl border border-white/20">
                <div className="text-center">
                  <div className={`bg-gradient-to-r ${info.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <info.icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-300 transition-colors duration-300">
                    {info.title}
                  </h3>
                  
                  <div className="space-y-3">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-white/80 group-hover:text-white transition-colors duration-300 text-base font-medium">
                        {info.action && i === 0 ? (
                          <a href={info.action} className="hover:text-accent-400 transition-colors duration-300 underline decoration-accent-400/50 hover:decoration-accent-400">
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <service.icon className="text-accent-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
                <h4 className="text-lg font-bold text-white mb-2">{service.title}</h4>
                <p className="text-white/70 text-base">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-3xl p-12 lg:p-16 max-w-5xl mx-auto shadow-2xl border border-accent-400/30">
            <h3 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Ücretsiz Keşif ve Ölçüm Hizmeti
            </h3>
            <p className="text-xl lg:text-2xl text-white/90 mb-8 font-light leading-relaxed">
              Profesyonel ekibimiz mekanınızı ziyaret ederek size özel çözüm sunar. 
              Keşif, ölçüm ve danışmanlık hizmeti tamamen ücretsizdir.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:+905551234567"
                className="inline-flex items-center justify-center space-x-3 bg-white text-primary-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                <Phone size={24} />
                <span>Hemen Arayın</span>
              </a>
              
              <a
                href="https://wa.me/905551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                <MessageCircle size={24} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
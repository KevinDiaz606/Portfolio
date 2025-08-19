import React from 'react';
import { ChevronDown, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screenv flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-red-900/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8 animate-fade-in">
            <img
              src="/images/Kevin-profile.jpg"
              alt="Kevin Diaz"
              className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-gold shadow-lg"
            />
          </div>

          <p className="text-gold font-roboto text-lg md:text-xl mb-4 animate-fade-in">
            {t('hero.greeting')}
          </p>
          
          <h1 className="font-oswald font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight animate-slide-up">
            Kevin Diaz
          </h1>
          
          <h2 className="font-oswald font-medium text-2xl md:text-3xl lg:text-4xl text-white/90 mb-8 animate-slide-up animation-delay-200">
            {t('hero.title')}
          </h2>
          
          <p className="font-roboto text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-400">
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in animation-delay-600">
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-gold text-gold font-roboto font-medium rounded-lg hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              <Target className="mr-2" size={20} />
              {t('hero.cta.contact')}
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white/60" size={32} />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-red/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
    </section>
  );
};

export default Hero;
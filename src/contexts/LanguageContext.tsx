import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.timeline': 'Timeline',
    'nav.portfolio': 'Portfolio',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.greeting': 'Hello, I\'m',
    'hero.title': 'English | Spanish | HTML5 | CSS3 | Javascript | SQL',
    'hero.subtitle': 'Emerging tech professional with a strong foundation in strategic thinking, problem-solving, and adaptability.',
    'hero.cta.portfolio': 'View Portfolio',
    'hero.cta.contact': 'Get In Touch',
    
    // About
    'about.title': 'About Me',
    'about.intro': 'I’m a driven and resilient professional with a deep thirst for knowledge and a passion for continuous growth. My journey through the rigorous i.c.stars program not only sharpened my technical and leadership skills but also showcased my ability to thrive under pressure and adapt to challenges.',
    'about.description': 'I bring a strong work ethic, a collaborative spirit, and a great sense of humor that helps build positive team dynamics. I’m eager to contribute meaningfully to a company that values innovation, learning, and internal growth—and I’m committed to evolving alongside it.',
    'about.skills.title': 'Core Skills',
    'about.interests.title': 'Interests & Passions',
    
    // Timeline
    'timeline.title': 'Career Journey',
    'timeline.subtitle': 'From hands-on experience to data-driven insights',
    
    // Portfolio
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Showcasing projects in mathematics, chess strategy, and data analytics',
    
    // Blog
    'blog.title': 'Blog & Challenges',
    'blog.subtitle': 'Articles, insights, and mathematical puzzles',
    
    // Contact
    'contact.title': 'Let\'s Connect',
    'contact.subtitle': 'Ready to collaborate or discuss data analytics opportunities',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
  },
  es: {
    // Navigation
    'nav.about': 'Acerca de',
    'nav.timeline': 'Trayectoria',
    'nav.portfolio': 'Portafolio',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    
    // Hero
    'hero.greeting': 'Hola, soy',
    'hero.title': 'Entusiasta de Análisis de Datos y Pensador Estratégico',
    'hero.subtitle': 'Profesional bilingüe de Chicago transformando datos en insights accionables a través de matemáticas, estrategia de ajedrez y pensamiento analítico.',
    'hero.cta.portfolio': 'Ver Portafolio',
    'hero.cta.contact': 'Contactar',
    
    // About
    'about.title': 'Acerca de Mí',
    'about.intro': 'Mi camino desde roles prácticos en logística, abogacía y servicio de alimentos hasta el análisis de datos ha sido impulsado por una profunda pasión por las matemáticas, el pensamiento estratégico y la resolución de problemas.',
    'about.description': 'Como interno de i.c.stars de Chicago, aporto una combinación única de experiencia práctica y expertise analítico. Mi experiencia en diversas industrias me ha dado valiosos insights sobre desafíos operacionales y el poder de las soluciones basadas en datos.',
    'about.skills.title': 'Habilidades Principales',
    'about.interests.title': 'Intereses y Pasiones',
    
    // Timeline
    'timeline.title': 'Trayectoria Profesional',
    'timeline.subtitle': 'De la experiencia práctica a los insights basados en datos',
    
    // Portfolio
    'portfolio.title': 'Portafolio',
    'portfolio.subtitle': 'Mostrando proyectos en matemáticas, estrategia de ajedrez y análisis de datos',
    
    // Blog
    'blog.title': 'Blog y Desafíos',
    'blog.subtitle': 'Artículos, insights y rompecabezas matemáticos',
    
    // Contact
    'contact.title': 'Conectemos',
    'contact.subtitle': 'Listo para colaborar o discutir oportunidades en análisis de datos',
    'contact.form.name': 'Nombre',
    'contact.form.email': 'Correo',
    'contact.form.message': 'Mensaje',
    'contact.form.submit': 'Enviar Mensaje',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
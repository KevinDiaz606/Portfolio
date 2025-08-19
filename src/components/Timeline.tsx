import React from 'react';
import { Briefcase, GraduationCap, Award, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Timeline: React.FC = () => {
  const { t } = useLanguage();

  const timelineEvents = [
    {
      year: '2020-2022',
      title: 'Logistics & Operations',
      company: 'Various Companies',
      description: 'Gained hands-on experience in supply chain management, process optimization, and operational efficiency.',
      type: 'work',
      icon: Briefcase,
    },
    {
      year: '2022-2023',
      title: 'Advocacy & Community Service',
      company: 'Community Organizations',
      description: 'Developed leadership skills while advocating for community initiatives and managing diverse stakeholder relationships.',
      type: 'work',
      icon: Award,
    },
    {
      year: '2023',
      title: 'Food Service Management',
      company: 'Restaurant Industry',
      description: 'Enhanced customer service, time management, and team leadership skills in fast-paced environments.',
      type: 'work',
      icon: Briefcase,
    },
    {
      year: '2024',
      title: 'i.c.stars Internship',
      company: 'i.c.stars',
      description: 'Currently developing technical skills in data analytics, strategic thinking, and technology leadership.',
      type: 'education',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="timeline" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-oswald font-bold text-4xl md:text-5xl text-white mb-4">
            {t('timeline.title')}
          </h2>
          <p className="font-roboto text-xl text-gray-300 mb-8">
            {t('timeline.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-red via-gold to-red hidden md:block"></div>

          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col`}>
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gold rounded-full border-4 border-black z-10 hidden md:block"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-slate-gray rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-l-4 border-red">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-lg mr-4 ${
                        event.type === 'education' ? 'bg-gold/20 text-gold' : 'bg-red/20 text-red'
                      }`}>
                        <event.icon size={24} />
                      </div>
                      <div>
                        <h3 className="font-oswald font-semibold text-xl text-white">
                          {event.title}
                        </h3>
                        <p className="font-roboto text-gold font-medium">
                          {event.company}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-red/20 text-red px-3 py-1 rounded-full font-roboto text-sm font-medium">
                        {event.year}
                      </span>
                    </div>
                    
                    <p className="font-roboto text-gray-300 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Arrow for mobile */}
                <div className="md:hidden flex items-center justify-center my-4">
                  <ArrowRight className="text-gold" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red to-gold rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="font-oswald font-bold text-2xl text-white mb-4">
              Ready for the Next Chapter
            </h3>
            <p className="font-roboto text-white/90 mb-6">
              Combining practical experience with analytical expertise to drive data-driven solutions.
            </p>
            <a
              href="#portfolio"
              className="inline-flex items-center px-6 py-3 bg-white text-black font-roboto font-medium rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              View My Work
              <ArrowRight className="ml-2" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
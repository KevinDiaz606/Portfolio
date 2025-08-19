import React from 'react';
import { Users, Target, Clock, Trophy, Calculator, Gamepad2, TrendingUp, Puzzle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  const skills = [
    { icon: Users, title: 'Teamwork', color: 'text-purple' },
    { icon: Trophy, title: 'Leadership', color: 'text-black' },
    { icon: Target, title: 'Strategic Thinking', color: 'text-puple' },
    { icon: Clock, title: 'Time Management', color: 'text-black' },
  ];

  const interests = [
    { icon: Gamepad2, title: 'Chess Strategy', color: 'text-purple' },
    { icon: TrendingUp, title: 'Data Analytics', color: 'text-black' },
    { icon: Calculator, title: 'Mathematics', color: 'text-purple' },
    { icon: Puzzle, title: 'Problem Solving', color: 'text-black' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-oswald font-bold text-4xl md:text-5xl text-black mb-6">
            {t('about.title')}
          </h2>
          <div className="w-24 h-1 bg-red mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div 
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '600px',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 border-l-4 border-red">
              <div className="text-center">
                <div className="font-oswald font-bold text-3xl text-black">Chicago</div>
                <div className="font-roboto text-gray-600">Based</div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <p className="font-roboto text-lg text-gray-700 mb-6 leading-relaxed">
              {t('about.intro')}
            </p>
            
            <p className="font-roboto text-lg text-gray-700 mb-8 leading-relaxed">
              {t('about.description')}
            </p>

            {/* Skills */}
            <div className="mb-10">
              <h3 className="font-oswald font-semibold text-2xl text-black mb-6">
                {t('about.skills.title')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-gray-200 hover:border-red">
                    <div className="flex items-center space-x-3">
                      <skill.icon className={`${skill.color} flex-shrink-0`} size={24} />
                      <span className="font-roboto font-medium text-gray-800">{skill.title}</span>
                    </div>
                  </div>
                ))}
              </div>interest
            </div>

            {/* Interests */}
            <div>
              <h3 className="font-oswald font-semibold text-2xl text-black mb-6">
                {t('about.interests.title')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                { interests.map((interest, index ) => ( 
                  <div key={index} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-gray-200 hover:border-gold">
                    <div className="flex items-center space-x-3">
                      <interest.icon className={`${interest.color} flex-shrink-0`} size={24} />
                      <span className="font-roboto font-medium text-gray-800">{interest.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
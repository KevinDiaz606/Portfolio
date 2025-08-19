import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Blog: React.FC = () => {
  const { t } = useLanguage();

  const blogPosts = [
    {
      id: 1,
      title: 'The Chess Mindset in Data Analytics',
      excerpt: 'How strategic thinking from chess applies to solving complex data problems and making better analytical decisions.',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Strategy',
      // Use local image from public folder. Replace spaces with %20 if not renamed.
      image: '/PXL_20250515_162030218.PORTRAIT%20(8).jpg',
      featured: true,
    },
    {
      id: 2,
      title: 'From Logistics to Analytics: A Career Transition',
      excerpt: 'My journey from hands-on logistics work to data analytics, and the transferable skills that made the transition possible.',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Career',
      image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      featured: false,
    },
    {
      id: 3,
      title: 'Mathematical Optimization in Restaurant Operations',
      excerpt: 'Using linear programming and statistical analysis to optimize restaurant staffing and inventory management.',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Mathematics',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      featured: false,
    },
  ];

  const challenges = [
    {
      id: 1,
      title: 'Chess Puzzle #1: Tactical Combination',
      difficulty: 'Intermediate',
      description: 'Find the winning combination for White in this position from a recent tournament game.',
      type: 'Chess',
    },
    {
      id: 2,
      title: 'Data Challenge: Restaurant Revenue Prediction',
      difficulty: 'Advanced',
      description: "Analyze historical sales data to predict next month's revenue with 95% confidence interval.",
      type: 'Analytics',
    },
    {
      id: 3,
      title: 'Math Problem: Optimization Challenge',
      difficulty: 'Beginner',
      description: 'Solve this linear programming problem to find the optimal production schedule.',
      type: 'Mathematics',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-oswald font-bold text-4xl md:text-5xl text-black mb-4">
            {t('blog.title')}
          </h2>
          <p className="font-roboto text-xl text-gray-600 mb-8">
            {t('blog.subtitle')}
          </p>
          <div className="w-24 h-1 bg-red mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Blog Posts */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h3 className="font-oswald font-semibold text-2xl text-black mb-6 flex items-center">
                <BookOpen className="mr-3 text-red" size={24} />
                Latest Articles
              </h3>
            </div>

            <div className="space-y-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className={`bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
                    post.featured ? 'border-l-4 border-red' : ''
                  }`}
                >
                  <div className="md:flex">
                    {/* Image */}
                    <div className="md:w-1/3">
                      <div
                        className="h-48 md:h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${post.image})` }}
                      ></div>
                    </div>

                    {/* Content */}
                    <div className="md:w-2/3 p-6">
                      {post.featured && (
                        <span className="inline-block bg-red text-white px-3 py-1 rounded-full font-roboto text-sm font-medium mb-3">
                          Featured
                        </span>
                      )}

                      <h4 className="font-oswald font-semibold text-xl text-black mb-3 hover:text-red transition-colors duration-200">
                        {post.title}
                      </h4>

                      <p className="font-roboto text-gray-600 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar size={16} className="mr-1" />
                            {new Date(post.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <Clock size={16} className="mr-1" />
                            {post.readTime}
                          </span>
                          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                            {post.category}
                          </span>
                        </div>

                        <button className="flex items-center text-red hover:text-red/80 font-roboto font-medium transition-colors duration-200">
                          Read More
                          <ArrowRight size={16} className="ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar - Challenges */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <h3 className="font-oswald font-semibold text-2xl text-black mb-6 flex items-center">
                <Zap className="mr-3 text-gold" size={24} />
                Weekly Challenges
              </h3>
            </div>

            <div className="space-y-6">
              {challenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="bg-black rounded-xl p-6 text-white hover:bg-gray-900 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-roboto font-medium ${
                        challenge.type === 'Chess'
                          ? 'bg-red/20 text-red'
                          : challenge.type === 'Analytics'
                          ? 'bg-gold/20 text-gold'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {challenge.type}
                    </span>
                    <span
                      className={`text-sm font-roboto ${
                        challenge.difficulty === 'Beginner'
                          ? 'text-green-400'
                          : challenge.difficulty === 'Intermediate'
                          ? 'text-gold'
                          : 'text-red'
                      }`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h4 className="font-oswald font-semibold text-lg mb-3">
                    {challenge.title}
                  </h4>

                  <p className="font-roboto text-gray-300 text-sm mb-4 leading-relaxed">
                    {challenge.description}
                  </p>

                  <button className="w-full bg-gold/20 hover:bg-gold/30 text-gold border border-gold/50 py-2 px-4 rounded-lg font-roboto font-medium transition-all duration-200">
                    Try Challenge
                  </button>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-8 bg-gradient-to-r from-red to-gold rounded-xl p-6 text-white">
              <h4 className="font-oswald font-semibold text-xl mb-3">
                Stay Updated
              </h4>
              <p className="font-roboto text-white/90 text-sm mb-4">
                Get weekly insights on data analytics, chess strategy, and mathematical
                problem-solving.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none"
                />
                <button className="w-full bg-white text-black py-2 px-4 rounded-lg font-roboto font-medium hover:bg-gray-100 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;

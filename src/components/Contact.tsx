import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { Mail, Phone, MapPin, Linkedin, Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSuccess(null);
    setError(null);

    emailjs.send(
      'service_aykvo2e',
      'template_atlvkpd',
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      'O-fxclr2KscsWBvxN'
    )
    .then(() => {
      setSuccess('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch(() => {
     setError('Failed to send message. Please try again later.');
    })
    .finally(() => {
      setSending(false);
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-oswald font-bold text-4xl md:text-5xl text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="font-roboto text-xl text-gray-300 mb-8">
            {t('contact.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information and Image */}
          <div>
            <div className="mb-12">
              <h3 className="font-oswald font-semibold text-2xl text-white mb-8">
                Get In Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-red/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red/30 transition-colors duration-200">
                    <Mail className="text-red" size={20} />
                  </div>
                  <div>
                    <p className="font-roboto text-gray-400 text-sm">Email</p>
                    <p className="font-roboto text-white">kevin606diaz@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-gold/30 transition-colors duration-200">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="font-roboto text-gray-400 text-sm">Phone</p>
                    <p className="font-roboto text-white">+1 (773) 524-8582</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-red/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red/30 transition-colors duration-200">
                    <MapPin className="text-red" size={20} />
                  </div>
                  <div>
                    <p className="font-roboto text-gray-400 text-sm">Location</p>
                    <p className="font-roboto text-white">Chicago, IL</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-oswald font-semibold text-xl text-white mb-6">
                Connect Online
              </h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center text-blue-400 hover:bg-blue-600/30 hover:text-blue-300 transition-all duration-200"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-gray-600/20 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-600/30 hover:text-gray-300 transition-all duration-200"
                >

                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center text-green-400 hover:bg-green-600/30 hover:text-green-300 transition-all duration-200"
                >
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>

            {/* Kevin's Profile Image with Overlay */}
            <div className="mt-12 relative rounded-xl overflow-hidden h-64">
              <img
                src="/PXL_20250515_162030218.PORTRAIT%20(8).jpg"
                alt="Kevin Diaz Profile Picture"
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end rounded-xl">
                <div className="p-6">
                  <p className="font-roboto italic text-white/90">
                    "Data tells a story, but it takes strategic thinking to understand the plot."
                  </p>
                  <p className="font-roboto text-gold mt-2">- Kevin Diaz</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-slate-800 rounded-xl p-8">
              <h3 className="font-oswald font-semibold text-2xl text-white mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-roboto text-gray-300 text-sm mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red focus:outline-none transition-colors duration-200"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-roboto text-gray-300 text-sm mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red focus:outline-none transition-colors duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-roboto text-gray-300 text-sm mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red to-gold text-white font-roboto font-medium py-3 px-6 rounded-lg hover:from-red/90 hover:to-gold/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                  disabled={sending}
                >
                  <Send className="mr-2" size={18} />
                  {sending ? 'Sending...' : t('contact.form.submit')}
                </button>
                {success && <p className="text-green-400 font-roboto mt-2">{success}</p>}
                {error && <p className="text-red-400 font-roboto mt-2">{error}</p>}
              </form>
            </div>

            {/* Call to Action */}
            <div className="mt-8 bg-gradient-to-r from-gold/20 to-red/20 border border-gold/30 rounded-xl p-6">
              <h4 className="font-oswald font-semibold text-xl text-white mb-3">
                Open to Opportunities
              </h4>
              <p className="font-roboto text-gray-300 mb-4">
                Currently seeking full-time opportunities in data analytics, business intelligence, and strategic analysis roles.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-red/20 text-red px-3 py-1 rounded-full font-roboto text-sm">
                  Data Analytics
                </span>
                <span className="bg-gold/20 text-gold px-3 py-1 rounded-full font-roboto text-sm">
                  Business Intelligence
                </span>
                <span className="bg-red/20 text-red px-3 py-1 rounded-full font-roboto text-sm">
                  Strategic Analysis
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center">
          <p className="font-roboto text-gray-400">
            © 2024 Kevin Diaz. Built with passion for data and strategic thinking.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;

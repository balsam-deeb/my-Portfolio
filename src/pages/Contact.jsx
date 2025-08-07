import React, { useState } from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { FaGithub, FaLinkedin, FaTwitter, FaGlobe, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowPopup(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/balsamdeeb',
      icon: <FaGithub className="text-2xl" />,
      color: '#333'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/balsamdeeb',
      icon: <FaLinkedin className="text-2xl" />,
      color: '#0077b5'
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/balsamdeeb',
      icon: <FaTwitter className="text-2xl" />,
      color: '#1da1f2'
    },
    {
      name: 'Portfolio',
      url: 'https://balsamdeeb.dev',
      icon: <FaGlobe className="text-2xl" />,
      color: '#667eea'
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen font-['Inter',system-ui,sans-serif]">
      <div className="max-w-6xl mx-auto px-8">
        <section className="text-center py-20 pb-8">
          <h1 className="text-5xl font-bold text-blue-400 mb-4">Get In  
          <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"> TOUCH</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Let's collaborate on your next project or just have a conversation about technology
          </p>
        </section>

        <section className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-semibold text-blue-400 mb-6">Let's Connect</h2>
              <p className="text-lg leading-relaxed text-white/80 mb-8">
                I'm always interested in new opportunities, collaborations, and interesting 
                conversations about technology, design, and innovation. Whether you have a 
                project in mind or just want to chat, feel free to reach out!
              </p>
              <div className="mb-12">
                <div className="group flex items-center gap-4 mb-6 p-6 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-xl border border-blue-400/20 shadow-md transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/20 hover:border-blue-400/40">
                  <div className="p-3 bg-blue-400/20 rounded-xl group-hover:bg-blue-400/30 transition-all duration-300">
                    <FaEnvelope className="text-2xl text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-400 mb-1 group-hover:text-blue-300 transition-colors duration-300">Email</h3>
                    <p className="text-white/80 group-hover:text-white/90 transition-colors duration-300">balsamdeeb1@gmail.com</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 mb-6 p-6 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-xl border border-purple-400/20 shadow-md transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-400/20 hover:border-purple-400/40">
                  <div className="p-3 bg-purple-400/20 rounded-xl group-hover:bg-purple-400/30 transition-all duration-300">
                    <FaMapMarkerAlt className="text-2xl text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-400 mb-1 group-hover:text-purple-300 transition-colors duration-300">Location</h3>
                    <p className="text-white/80 group-hover:text-white/90 transition-colors duration-300">Available for remote work worldwide</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 mb-6 p-6 bg-gradient-to-r from-pink-400/10 to-blue-400/10 rounded-xl border border-pink-400/20 shadow-md transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-400/20 hover:border-pink-400/40">
                  <div className="p-3 bg-pink-400/20 rounded-xl group-hover:bg-pink-400/30 transition-all duration-300">
                    <FaClock className="text-2xl text-pink-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-400 mb-1 group-hover:text-pink-300 transition-colors duration-300">Response Time</h3>
                    <p className="text-white/80 group-hover:text-white/90 transition-colors duration-300">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-400 mb-4">Follow Me</h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-4 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-xl text-white no-underline shadow-md transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/20 border border-blue-400/20 hover:border-blue-400/40"
                    >
                      <div className="p-2 bg-blue-400/20 rounded-lg group-hover:bg-blue-400/30 transition-all duration-300">
                        <div className="group-hover:scale-110 transition-transform duration-300" style={{ color: link.color }}>
                          {link.icon}
                        </div>
                      </div>
                      <span className="font-semibold group-hover:text-blue-300 transition-colors duration-300">{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="group bg-gradient-to-br from-white/5 to-white/10 p-8 rounded-2xl shadow-lg border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/20">
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-semibold text-blue-400 mb-8 text-center flex items-center justify-center gap-2">
                  <span role="img" aria-label="wave">👋</span> Let's Make Magic! <span role="img" aria-label="sparkles">✨</span>
                </h2>
                <div className="mb-6">
                  <label htmlFor="name" className="block font-semibold text-blue-400 mb-2 flex items-center gap-2">
                    <span role="img" aria-label="id">🪪</span> Your Blueprint Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Alex the Creator 😃"
                    className="w-full py-3 px-4 border-2 border-blue-400/20 bg-black/30 rounded-lg text-base text-white transition-all duration-300 focus:outline-none focus:border-blue-400 focus:shadow-md focus:shadow-blue-400/10"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className="block font-semibold text-pink-400 mb-2 flex items-center gap-2">
                    <span role="img" aria-label="mail">📧</span> Digital Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@amazing.com 😊"
                    className="w-full py-3 px-4 border-2 border-pink-400/20 bg-black/30 rounded-lg text-base text-white transition-all duration-300 focus:outline-none focus:border-pink-400 focus:shadow-md focus:shadow-pink-400/10"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="subject" className="block font-semibold text-purple-400 mb-2 flex items-center gap-2">
                    <span role="img" aria-label="idea">💡</span> What's Up?
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Let's build something cool! 🤩"
                    className="w-full py-3 px-4 border-2 border-purple-400/20 bg-black/30 rounded-lg text-base text-white transition-all duration-300 focus:outline-none focus:border-purple-400 focus:shadow-md focus:shadow-purple-400/10"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                    <span role="img" aria-label="message">💬</span> Creative Brief
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell me your story, your idea, or just say hi! 😄"
                    className="w-full py-3 px-4 border-2 border-cyan-400/20 bg-black/30 rounded-lg text-base text-white transition-all duration-300 focus:outline-none focus:border-cyan-400 focus:shadow-md focus:shadow-cyan-400/10 resize-vertical min-h-[120px]"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="group w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white border-none py-4 px-8 rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-400/40 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      <span role="img" aria-label="rocket">🚀</span> Send Magic <FaPaperPlane className="group-hover:translate-x-1 transition-transform duration-300 text-yellow-300" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 text-white text-center my-8 rounded-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-blue-400/5 from-20% via-transparent to-transparent bg-gradient-radial from-purple-400/5 from-80% via-transparent to-transparent"></div>
          <div className="max-w-3xl mx-auto relative z-10">
            <div className="mb-8">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                Ready to Start a Project?
              </h2>
              <p className="text-xl mb-8 text-white/90 leading-relaxed">
                I'm currently available for freelance work and interesting collaborations. 
                Let's discuss how we can bring your ideas to life!
              </p>
            </div>
            <div className="flex gap-6 justify-center flex-wrap">
              <a href="/projects" className="group bg-gradient-to-r from-blue-400 to-purple-400 text-gray-800 py-4 px-10 rounded-full no-underline font-bold text-lg transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-purple-400/40 flex items-center gap-3">
                <span>View My Work</span>

              </a>
              <a href="/resume" className="group bg-transparent text-white border-2 border-white py-4 px-10 rounded-full no-underline font-bold text-lg transition-all duration-500 hover:scale-110 hover:bg-white hover:text-gray-800 hover:shadow-2xl hover:shadow-white/40 flex items-center gap-3">
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-gradient-to-br from-blue-400/90 to-purple-400/90 rounded-2xl shadow-2xl p-10 max-w-md w-full text-center border-4 border-white/10 relative animate-popup-bounce">
            <div className="text-5xl mb-4 flex justify-center gap-2">
              <span role="img" aria-label="sparkles">✨</span>
              <span role="img" aria-label="rocket">🚀</span>
              <span role="img" aria-label="smile">😊</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Thank You for Reaching Out!</h2>
            <p className="text-lg text-white/90 mb-6">Your message has been sent with magic.<br/>I appreciate your creativity and will get back to you soon!<br/><span className="text-2xl">💙</span></p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-2 px-8 py-3 rounded-full bg-white text-blue-500 font-bold text-lg shadow-md hover:bg-blue-100 transition-all flex items-center gap-2 mx-auto"
            >
              <span role="img" aria-label="back">🔙</span> Back to Form
            </button>
            <style>{`
              @keyframes popup-bounce {
                0% { transform: scale(0.7); opacity: 0; }
                60% { transform: scale(1.1); opacity: 1; }
                80% { transform: scale(0.95); }
                100% { transform: scale(1); opacity: 1; }
              }
              .animate-popup-bounce { animation: popup-bounce 0.7s cubic-bezier(.68,-0.55,.27,1.55); }
              @keyframes fade-in {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              .animate-fade-in { animation: fade-in 0.4s; }
            `}</style>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact; 
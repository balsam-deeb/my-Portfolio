import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { FaGraduationCap, FaCode, FaPalette, FaHeart, FaLightbulb, FaUsers, FaRocket, FaUniversity, FaCalendarAlt, FaMapMarkerAlt, FaPaintBrush, FaCog, FaUserGraduate, FaEye, FaLaptopCode, FaBrain } from 'react-icons/fa';

const About = () => {
  const [currentText, setCurrentText] = useState(0);
  
  const changingTexts = [
    "Bridging the gap between engineering precision and creative innovation.",
    "Combining systematic thinking with creative problem-solving to create impactful digital experiences.",
    "Passionate about building platforms that empower users and enhance their capabilities.",
    "Creating digital experiences that truly serve humanity and make a difference."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % changingTexts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [changingTexts.length]);

  return (
    <div className="bg-black text-white min-h-screen font-['Inter',system-ui,sans-serif]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-blue-400/10 from-20% via-transparent to-transparent bg-gradient-radial from-purple-400/10 from-80% via-transparent to-transparent"></div>
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="animate-fade-in-left">
            <h1 className="text-6xl font-semibold mb-4 leading-tight">
              <span className="text-blue-400 drop-shadow-lg">ABOUT </span>
              <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">ME</span>
            </h1>
            
            <div className="h-24 mb-12 max-w-lg">
              <p className="text-2xl leading-relaxed text-white/90 transition-all duration-1000 ease-in-out">
                {changingTexts[currentText]}
              </p>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-4 px-8 rounded-full font-semibold text-base">
                Computer Engineering Student
              </div>
            </div>
          </div>
          
          <div className="flex justify-center items-center animate-fade-in-right">
            <div className="relative w-[32rem] h-[32rem]">
              {/* Main Profile Image */}
              <div className="w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center border-4 border-white/20 relative z-10 overflow-hidden">
                <img src="/images/b2.jpg" alt="Graduation" className="object-cover w-full h-full rounded-full" />
              </div>
              {/* Animated Shapes */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute w-16 h-16 rounded-full bg-blue-400/20 top-8 right-8 animate-bounce"></div>
                <div className="absolute w-12 h-12 rounded-full bg-purple-400/20 bottom-16 right-16 animate-pulse"></div>
                <div className="absolute w-20 h-20 rounded-full bg-cyan-400/20 top-20 left-8 animate-spin"></div>
                <div className="absolute w-8 h-8 bg-blue-400/30 rotate-45 top-32 right-4 animate-ping"></div>
                <div className="absolute w-6 h-6 bg-purple-400/30 -rotate-12 bottom-8 left-12 animate-bounce"></div>
                <div className="absolute w-10 h-10 bg-cyan-400/30 rotate-12 top-8 left-20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-semibold text-white mb-6">
                My Journey
              </h2>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-400/10 to-purple-400/10 p-6 rounded-xl border-l-4 border-blue-400 journey-card animate-journey-fade-in" style={{ animationDelay: '0ms' }}>
                  <h3 className="text-xl font-bold text-blue-400 mb-3 flex items-center gap-3">
                    <FaGraduationCap className="text-2xl" />
                    Academic Foundation
                  </h3>
                  <p className="text-lg leading-relaxed text-white/80">
                    My journey began with a deep fascination for automation and control systems. 
                    Studying Computer Engineering and Automation has given me a unique perspective 
                    on how technology can be both precise and creative.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-400/10 to-pink-400/10 p-6 rounded-xl border-l-4 border-purple-400 journey-card animate-journey-fade-in" style={{ animationDelay: '120ms' }}>
                  <h3 className="text-xl font-bold text-purple-400 mb-3 flex items-center gap-3">
                    <FaLaptopCode className="text-2xl" />
                    Web Development Evolution
                  </h3>
                  <p className="text-lg leading-relaxed text-white/80">
                    Working as a Web Developer has allowed me to translate complex engineering concepts 
                    into intuitive, user-friendly digital experiences. I believe that the best technology 
                    should be both powerful and accessible.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-pink-400/10 to-blue-400/10 p-6 rounded-xl border-l-4 border-pink-400 journey-card animate-journey-fade-in" style={{ animationDelay: '240ms' }}>
                  <h3 className="text-xl font-bold text-pink-400 mb-3 flex items-center gap-3">
                    <FaRocket className="text-2xl" />
                    Future Vision
                  </h3>
                  <p className="text-lg leading-relaxed text-white/80">
                    I'm passionate about creating platforms that empower users and enhance their capabilities. 
                    Every project is an opportunity to bridge the gap between technical excellence and human-centered design.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center border-4 border-white/20 shadow-2xl shadow-blue-400/30 overflow-hidden">
                <img src="/images/b3.jpg" alt="Journey" className="object-cover w-full h-full rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Background */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-center text-4xl font-semibold text-white mb-12">Academic Background</h2>
          <div className="bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 p-8 rounded-2xl border border-white/10 max-w-4xl mx-auto shadow-2xl shadow-blue-400/20">
            <div className="flex items-start gap-8">
              <div className="text-5xl flex-shrink-0 text-blue-400 animate-pulse">
                <FaGraduationCap />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-blue-400 mb-4">Computer and Automation Engineering</h3>
                <div className="flex items-center gap-3 mb-3">
                  <FaUniversity className="text-pink-400 text-xl" />
                  <p className="text-xl text-pink-300 font-semibold">Damascus University</p>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <FaCalendarAlt className="text-purple-400 text-xl" />
                  <p className="text-lg text-purple-300 font-medium">2018 - 2025</p>
                </div>
                <div className="bg-black/30 p-4 rounded-xl mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">🎯 Key Focus Areas:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">Control Systems & Automation</li>
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">Digital Signal Processing</li>
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">Embedded Systems Design</li>
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">Industrial Automation</li>
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">Programming Fundamentals</li>
                    <li className="text-white/80 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">System Architecture</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-r from-blue-400/20 to-purple-400/20 p-4 rounded-xl">
                  <p className="text-white/90 font-medium">
                    <span className="text-blue-400 font-bold">Current Status:</span> Final year student with focus on automation systems and web development integration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-center text-4xl font-semibold text-white mb-12">My Values & Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-400/10 to-purple-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <FaRocket className="text-5xl text-blue-400 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Precision</h3>
                <p className="text-white/80 leading-relaxed text-lg">Engineering background instills attention to detail and systematic problem-solving. Every line of code is crafted with purpose.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-purple-400/10 to-pink-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <FaPaintBrush className="text-5xl text-purple-400 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-purple-400 mb-4">Creativity</h3>
                <p className="text-white/80 leading-relaxed text-lg">Balancing technical excellence with innovative design and user experience. Transforming ideas into beautiful realities.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-pink-400/10 to-blue-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <FaUsers className="text-5xl text-pink-400 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-pink-400 mb-4">Empowerment</h3>
                <p className="text-white/80 leading-relaxed text-lg">Building platforms that give users control and enhance their capabilities. Technology that serves humanity.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-400/10 to-purple-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <FaLightbulb className="text-5xl text-blue-400 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Flexibility</h3>
                <p className="text-white/80 leading-relaxed text-lg">Creating adaptable solutions that evolve with user needs and technology. Future-proof designs that grow with you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-center text-4xl font-semibold text-white mb-12">Interests & Perspectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-400/10 to-purple-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">
                  <FaPaintBrush className="text-5xl text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Creative Design</h3>
                <p className="text-white/80 leading-relaxed text-lg">Exploring the intersection of aesthetics and functionality in digital interfaces. Creating beautiful, intuitive experiences that users love to interact with.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-purple-400/10 to-pink-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">
                  <FaCog className="text-5xl text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-purple-400 mb-4">Flexible Platforms</h3>
                <p className="text-white/80 leading-relaxed text-lg">Developing systems that adapt to user needs and scale with growth. Building robust, scalable solutions that evolve with technology.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-pink-400/10 to-blue-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">
                  <FaUserGraduate className="text-5xl text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold text-pink-400 mb-4">Student Empowerment</h3>
                <p className="text-white/80 leading-relaxed text-lg">Creating tools and resources that help fellow students succeed. Building educational platforms that make learning more accessible and engaging.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-400/10 to-purple-400/10 p-8 rounded-2xl border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">
                  <FaBrain className="text-5xl text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Symbolic Systems</h3>
                <p className="text-white/80 leading-relaxed text-lg">Understanding how symbols and patterns influence user behavior and system design. Creating meaningful interactions that resonate with users.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-blue-400/5 from-20% via-transparent to-transparent bg-gradient-radial from-purple-400/5 from-80% via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-8 relative z-10">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
            Personal Philosophy
          </h2>
          <div className="bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 p-8 rounded-2xl border border-white/10 shadow-2xl shadow-blue-400/20 mb-8">
            <blockquote className="text-3xl italic text-white/95 leading-relaxed font-medium">
              "Technology should serve humanity, not the other way around. Every line of code, 
              every design decision, and every user interaction should contribute to making 
              people's lives better, more efficient, and more meaningful."
            </blockquote>
          </div>
          <div className="bg-gradient-to-r from-blue-400/20 to-purple-400/20 p-6 rounded-xl">
            <p className="text-xl text-white/90 leading-relaxed font-medium">
              This philosophy guides my approach to web development, where I combine the precision 
              of engineering with the empathy of design to create digital experiences that truly 
              serve their users and make a positive impact on the world.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <style>{`
        @keyframes journey-fade-in {
          0% { opacity: 0; transform: translateY(40px) scale(0.95); }
          60% { opacity: 1; transform: translateY(-8px) scale(1.05); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-journey-fade-in {
          animation: journey-fade-in 0.8s cubic-bezier(.68,-0.55,.27,1.55) both;
        }
        .journey-card {
          transition: box-shadow 0.4s, transform 0.4s;
        }
        .journey-card:hover {
          box-shadow: 0 8px 32px 0 #60a5fa55, 0 2px 8px 0 #f472b655;
          transform: scale(1.045) translateY(-4px) rotate(-1deg);
        }
      `}</style>
    </div>
  );
};

export default About; 
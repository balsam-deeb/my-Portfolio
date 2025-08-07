import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPalette, 
  FaCode, 
  FaServer, 
  FaGraduationCap, 
  FaLaptopCode, 
  FaPaintBrush,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "UI/UX Designer",
      subtitle: "Crafting intuitive digital experiences",
      description: "Combining engineering precision with creative vision to design user-centered interfaces that bridge the gap between functionality and aesthetics. Transforming complex systems into elegant, accessible solutions.",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      backgroundImage: "url('https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80')",
      icon: <FaPalette className="w-24 h-24" />,
      color: "#667eea"
    },
    {
      title: "Frontend Developer",
      subtitle: "Building responsive web experiences",
      description: "Engineering dynamic user interfaces with modern frameworks and technologies. Creating seamless, performant applications that adapt to every device and user need.",
      background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80')",
      icon: <FaCode className="w-24 h-24" />,
      color: "#f093fb"
    },
    {
      title: "Backend Developer",
      subtitle: "Architecting robust systems",
      description: "Designing scalable server-side solutions and database architectures. Implementing secure APIs and automation systems that power modern web applications.",
      background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80')",
      icon: <FaServer className="w-24 h-24" />,
      color: "#4facfe"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="bg-black text-white min-h-screen font-['Inter',system-ui,sans-serif]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-blue-400/10 from-20% via-transparent to-transparent bg-gradient-radial from-purple-400/10 from-80% via-transparent to-transparent"></div>
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="animate-fade-in-left">
            <h1 className="text-6xl font-semibold mb-4 leading-tight">
              <span className="text-blue-400 drop-shadow-lg">HAY! I'M </span>
              <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">BALSAM</span>
            </h1>
            
            <p className="text-2xl leading-relaxed text-white/90 mb-12 max-w-lg">
              Computer Engineering and Automation student with a passion for web development, 
              creative design, and building platforms that empower users. I bridge the gap 
              between technical expertise and creative innovation.
            </p>
            
            <div className="flex items-center gap-8">
              <Link to="/contact" className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-4 px-8 rounded-full no-underline font-semibold text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-400/40 inline-flex items-center gap-2">
                GET IN TOUCH
                <FaArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div className="flex justify-center items-center animate-fade-in-right">
            <div className="relative w-[32rem] h-[32rem]">
              {/* Main Profile Image */}
              <div className="w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center border-4 border-white/20 relative z-10 overflow-hidden">
                <img src="/images/bb1.PNG" alt="Profile" className="object-cover w-full h-full rounded-full" />
              </div>
              
              {/* Animated Shapes */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Floating Circles */}
                <div className="absolute w-16 h-16 rounded-full bg-blue-400/20 top-8 right-8 animate-bounce"></div>
                <div className="absolute w-12 h-12 rounded-full bg-purple-400/20 bottom-16 right-16 animate-pulse"></div>
                <div className="absolute w-20 h-20 rounded-full bg-cyan-400/20 top-20 left-8 animate-spin"></div>
                
                {/* Geometric Shapes */}
                <div className="absolute w-8 h-8 bg-blue-400/30 rotate-45 top-32 right-4 animate-ping"></div>
                <div className="absolute w-6 h-6 bg-purple-400/30 -rotate-12 bottom-8 left-12 animate-bounce"></div>
                <div className="absolute w-10 h-10 bg-cyan-400/30 rotate-12 top-8 left-20 animate-pulse"></div>
                
                {/* Lines */}
                <div className="absolute w-24 h-0.5 bg-blue-400/40 top-16 right-0 rotate-45 animate-pulse"></div>
                <div className="absolute w-16 h-0.5 bg-purple-400/40 bottom-24 left-0 -rotate-30 animate-bounce"></div>
                <div className="absolute w-20 h-0.5 bg-cyan-400/40 top-40 right-8 rotate-15 animate-spin"></div>
                
                {/* Dots */}
                <div className="absolute w-2 h-2 bg-blue-400/60 rounded-full top-12 right-16 animate-ping"></div>
                <div className="absolute w-3 h-3 bg-purple-400/60 rounded-full bottom-12 left-8 animate-bounce"></div>
                <div className="absolute w-2 h-2 bg-cyan-400/60 rounded-full top-24 left-16 animate-pulse"></div>
                
                {/* Squares */}
                <div className="absolute w-6 h-6 bg-blue-400/20 rotate-45 top-48 right-12 animate-spin"></div>
                <div className="absolute w-4 h-4 bg-purple-400/20 -rotate-12 bottom-32 left-20 animate-ping"></div>
                <div className="absolute w-8 h-8 bg-cyan-400/20 rotate-12 top-16 left-32 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="min-h-screen relative overflow-hidden">
        <div className="w-full h-screen relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-800 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
              style={{ 
                background: slide.background,
                backgroundImage: slide.backgroundImage,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
              <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
                <div className="mb-12 animate-fade-in-down">
                  <div className="flex justify-center mb-4 drop-shadow-lg text-white">
                    {slide.icon}
                  </div>
                  <h1 className="text-6xl font-extrabold mb-4 leading-tight text-blue-400 drop-shadow-2xl tracking-tight animate-pulse">
                    {slide.title}
                  </h1>
                </div>
                <div className="animate-fade-in-up animation-delay-300">
                  <h2 className="text-4xl font-bold mb-6 text-pink-200 drop-shadow-lg tracking-tight animate-pulse">
                    {slide.subtitle}
                  </h2>
                  <p className="text-2xl font-semibold leading-relaxed mb-12 text-white/90 max-w-2xl mx-auto drop-shadow-lg bg-gradient-to-r from-pink-200 via-blue-200 to-purple-200 bg-clip-text text-transparent animate-gradient-x">
                    {slide.description}
                  </p>
                  <div className="flex gap-4 justify-center flex-wrap">
                    <Link to="/projects" className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-4 px-8 rounded-full no-underline font-black text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-400/40">
                      View My Work
                    </Link>
                    <Link to="/about" className="bg-transparent text-white border-2 border-white py-4 px-8 rounded-full no-underline font-black text-base transition-all duration-300 hover:bg-white hover:text-gray-900 hover:-translate-y-1">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="absolute top-1/2 left-8 transform -translate-y-1/2 bg-white/20 border-none text-white w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 backdrop-blur-md z-10 hover:bg-white/30 hover:scale-110" onClick={prevSlide}>
          <FaChevronLeft className="w-5 h-5" />
        </button>
        <button className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-white/20 border-none text-white w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 backdrop-blur-md z-10 hover:bg-white/30 hover:scale-110" onClick={nextSlide}>
          <FaChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all duration-300 ${index === currentSlide ? 'bg-white scale-120' : 'bg-white/30'}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/5 p-8 rounded-2xl text-center border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30 hover:border-blue-400/50 cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaGraduationCap className="text-5xl text-blue-400" />
              </div>
              <h3 className="text-2xl font-extrabold mb-4 text-pink-200 drop-shadow-lg tracking-tight animate-pulse">Computer Engineering</h3>
              <p className="text-white/80 font-semibold leading-relaxed bg-gradient-to-r from-pink-200 via-blue-200 to-purple-200 bg-clip-text text-transparent animate-gradient-x">Studying automation and control systems with a focus on practical applications</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl text-center border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30 hover:border-blue-400/50 cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaLaptopCode className="text-5xl text-blue-400" />
              </div>
              <h3 className="text-2xl font-extrabold mb-4 text-pink-200 drop-shadow-lg tracking-tight animate-pulse">Web Development</h3>
              <p className="text-white/80 font-semibold leading-relaxed bg-gradient-to-r from-pink-200 via-blue-200 to-purple-200 bg-clip-text text-transparent animate-gradient-x">Full-stack development with expertise in modern frameworks and responsive design</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl text-center border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/30 hover:border-blue-400/50 cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaPaintBrush className="text-5xl text-blue-400" />
              </div>
              <h3 className="text-2xl font-extrabold mb-4 text-pink-200 drop-shadow-lg tracking-tight animate-pulse">Creative Design</h3>
              <p className="text-white/80 font-semibold leading-relaxed bg-gradient-to-r from-pink-200 via-blue-200 to-purple-200 bg-clip-text text-transparent animate-gradient-x">UI/UX design with an eye for aesthetics and user experience optimization</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-black to-gray-900 text-white text-center">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl animate-gradient-x animate-pulse">Ready to collaborate on your next project?</h2>
          <p className="text-2xl mb-8 opacity-90">Let's build something amazing together</p>
          <Link to="/contact" className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-4 px-8 rounded-full no-underline font-black text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-400/40">
            Get In Touch
          </Link>
        </div>
      </section>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home; 
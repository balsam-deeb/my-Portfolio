import React, { useState } from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { FaShoppingCart, FaChartBar, FaCog, FaPaintBrush, FaWrench, FaBook, FaCode, FaServer, FaRocket, FaPlane, FaMusic, FaBuilding, FaRegCommentDots } from 'react-icons/fa';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "fullstack",
      description: "A complete e-commerce solution with user authentication, product management, and payment integration.",
      image: <FaShoppingCart className="text-6xl text-white" />,
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Express"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "#"
    },
    
    {
      id: 2,
      title: "Play Zone",
      category: "frontend",
      description: "A modern music streaming web application inspired by Spotify. Features include music playback, playlist management, user authentication, search functionality, and a responsive design. Built with React and integrated with music APIs for a seamless listening experience.",
      image: <FaMusic className="text-6xl text-white" />,
      technologies: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "https://github.com/balsam-deeb/Play-Zone.git"
    },
    {
      id: 3,
      title: "Our Company",
      category: "frontend",
      description: "A comprehensive company website built with pure HTML, CSS, and JavaScript as a test project. The website includes all essential sections for a modern company website including homepage, about us, services, portfolio, team, contact form, and responsive design. Features include smooth animations, interactive elements, mobile-first design, and professional layout that demonstrates strong fundamentals in frontend development.",
      image: <FaBuilding className="text-6xl text-white" />,
      technologies: ["Html 5", "Css", "JavaScript"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "https://github.com/balsam-deeb/Our-Company.git"
    },
    {
      id: 4,
      title: "Automation Control System",
      category: "backend",
      description: "Backend system for industrial automation with real-time monitoring and control capabilities.",
      image: <FaCog className="text-6xl text-white" />,
      technologies: ["Python", "Django", "PostgreSQL", "WebSocket", "Redis"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "#"
    },
    {
      id: 5,
      title: "Creative Portfolio Template",
      category: "frontend",
      description: "Modern, responsive portfolio template with smooth animations and creative design elements.",
      image: <FaPaintBrush className="text-6xl text-white" />,
      technologies: ["React", "Framer Motion", "CSS3", "GSAP"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "#"
    },
    {
      id: 6,
      title: "API Management Platform",
      category: "backend",
      description: "Comprehensive API management system with authentication, rate limiting, and analytics.",
      image: <FaWrench className="text-6xl text-white" />,
      technologies: ["Node.js", "Express", "JWT", "Redis", "Swagger"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "#"
    },
    {
      id: 7,
      title: "Travelya",
      category: "fullstack",
      description: "A comprehensive tourism web application specialized in Syria tourism services. Travelya connects tourism guide offices with travelers, offering trip packages, tour guides, accommodation, and travel services. Features include service listings, booking system, user reviews, and interactive maps for Syria's tourist destinations.",
      image: <FaPlane className="text-6xl text-white" />,
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "AWS S3"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "https://github.com/balsam-deeb/Syrian-Tourism.git"
    },
    {
      id: 8,
      title: "Chatting App",
      category: "fullstack",
      description: "Developed a real-time chat application enabling users to exchange messages instantly, featuring user authentication, responsive UI, and secure data handling.",
      image: <FaRegCommentDots className="text-6xl text-white" />,
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "AWS S3"],
      link: "https://www.linkedin.com/in/balsam-deeb",
      github: "https://github.com/balsam-deeb/Syrian-Tourism.git"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'fullstack', label: 'Full Stack' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="bg-black text-white min-h-screen font-['Inter',system-ui,sans-serif]">
      <div className="max-w-6xl mx-auto px-8">
        <section className="text-center py-20 pb-8">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-blue-400 drop-shadow-lg">MY </span>
            <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">PROJECTS</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Showcasing my work in web development, from frontend interfaces to backend systems
          </p>
        </section>

        <section className="py-8 text-center">
          <div className="flex justify-center gap-4 flex-wrap">
            {filters.map(filter => (
              <button
                key={filter.key}
                className={`py-3 px-6 border-2 border-blue-400 bg-transparent text-blue-400 rounded-full font-semibold cursor-pointer transition-all duration-300 text-sm hover:bg-blue-400 hover:text-white hover:-translate-y-0.5 ${activeFilter === filter.key ? 'bg-blue-400 text-white shadow-lg shadow-blue-400/30' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="project-card bg-white/5 rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:rotate-1 hover:shadow-2xl hover:shadow-blue-400/30 max-w-sm mx-auto group animate-project-fade-in"
              style={{ animationDelay: `${idx * 120}ms` }}
            >
              <div className="h-40 bg-gradient-to-br from-blue-400/30 to-purple-400/30 flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-500">
                <div className="opacity-90 animate-project-pulse group-hover:animate-none">
                  {project.image}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-blue-400 mb-4 group-hover:text-pink-400 transition-colors duration-300">{project.title}</h3>
                <p className="text-white/80 leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-blue-400/10 text-blue-400 py-1 px-3 rounded-full text-sm font-medium border border-blue-400/20 group-hover:bg-pink-400/10 group-hover:text-pink-400 transition-all duration-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.link} className="bg-blue-400 text-white py-2 px-4 rounded text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-pink-400" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                  <a href={project.github} className="bg-black text-white py-2 px-4 rounded text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-blue-400 hover:text-black" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>
        <style>{`
          @keyframes project-fade-in {
            0% { opacity: 0; transform: translateY(40px) scale(0.95); }
            60% { opacity: 1; transform: translateY(-8px) scale(1.05); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-project-fade-in {
            animation: project-fade-in 0.8s cubic-bezier(.68,-0.55,.27,1.55) both;
          }
          @keyframes project-pulse {
            0%, 100% { filter: drop-shadow(0 0 0px #60a5fa); }
            50% { filter: drop-shadow(0 0 16px #a78bfa88); }
          }
          .animate-project-pulse {
            animation: project-pulse 1.8s infinite;
          }
        `}</style>

        <section className="py-16 bg-black/80 my-8 rounded-2xl shadow-lg border border-white/10">
          <h2 className="text-center text-3xl font-semibold text-blue-400 mb-12">Project Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
            <div className="bg-black/60 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 border border-blue-400/20 hover:border-blue-400/40">
              <div className="flex justify-center mb-4">
                <FaCode className="text-5xl text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-blue-400 mb-4">Frontend Development</h3>
              <p className="text-white/80 leading-relaxed mb-6">Creating responsive, interactive user interfaces with modern frameworks and design principles</p>
              <ul className="text-left space-y-2">
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">React & Vue.js Applications</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">Responsive Web Design</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">UI/UX Implementation</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-blue-400 before:absolute before:left-0 before:font-bold">Animation & Interactions</li>
              </ul>
            </div>
            <div className="bg-black/60 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 border border-purple-400/20 hover:border-purple-400/40">
              <div className="flex justify-center mb-4">
                <FaServer className="text-5xl text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-purple-400 mb-4">Backend Development</h3>
              <p className="text-white/80 leading-relaxed mb-6">Building robust server-side systems, APIs, and database architectures</p>
              <ul className="text-left space-y-2">
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">RESTful APIs</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">Database Design</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">Authentication Systems</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-purple-400 before:absolute before:left-0 before:font-bold">Performance Optimization</li>
              </ul>
            </div>
            <div className="bg-black/60 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 border border-pink-400/20 hover:border-pink-400/40">
              <div className="flex justify-center mb-4">
                <FaRocket className="text-5xl text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold text-pink-400 mb-4">Full Stack Solutions</h3>
              <p className="text-white/80 leading-relaxed mb-6">End-to-end applications that combine frontend and backend technologies</p>
              <ul className="text-left space-y-2">
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">Complete Web Applications</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">E-commerce Platforms</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">Content Management Systems</li>
                <li className="text-white/70 relative pl-6 before:content-['▸'] before:text-pink-400 before:absolute before:left-0 before:font-bold">Real-time Applications</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Projects; 
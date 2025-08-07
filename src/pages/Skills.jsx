import React, { useState } from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { FaCode, FaPaintBrush, FaServer, FaRocket, FaRobot, FaBolt, FaBullseye, FaSync, FaHandshake, FaLaptopCode, FaDatabase, FaPalette, FaTools, FaBrain, FaSmile, FaBriefcase, FaTrophy, FaLightbulb } from 'react-icons/fa';

const skillTabs = [
  { key: 'frontend', label: 'Frontend Development', icon: <FaPaintBrush className="text-xl text-purple-400" /> },
  { key: 'backend', label: 'Backend Development', icon: <FaServer className="text-xl text-pink-400" /> },
  { key: 'tools', label: 'Tools & Technologies', icon: <FaTools className="text-xl text-cyan-400" /> },
  { key: 'soft', label: 'Soft Skills', icon: <FaSmile className="text-xl text-yellow-300" /> },
  { key: 'cognitive', label: 'Cognitive Skills', icon: <FaBrain className="text-xl text-blue-300" /> },
];

const skillsData = {
  frontend: {
    title: 'Frontend Development',
    color: 'purple',
    icon: <FaPaintBrush className="text-4xl text-purple-400 animate-pulse drop-shadow-lg" />,
    skills: [
      { name: 'React', level: 90, color: '#61dafb' },
      { name: 'Next.js', level: 80, color: '#4fc08d' },
      { name: 'Tailwind CSS', level: 85, color: '#06b6d4' },
      { name: 'HTML/CSS', level: 95, color: '#cc6699' },
      { name: 'Framer Motion', level: 75, color: '#0055ff' },
      { name: 'Type Script', level: 60, color: '#0055ff' },
    ],
  },
  backend: {
    title: 'Backend Development',
    color: 'pink',
    icon: <FaServer className="text-4xl text-pink-400 animate-pulse drop-shadow-lg" />,
    skills: [
      { name: 'Node.js', level: 85, color: '#339933' },
      { name: 'Express.js', level: 80, color: '#000000' },
      { name: 'REST APIs', level: 60, color: '#092e20' },
      { name: 'PostgreSQL', level: 70, color: '#336791' },
      { name: 'MongoDB', level: 75, color: '#47a248' },
    ],
  },
  tools: {
    title: 'Tools & Technologies',
    color: 'cyan',
    icon: <FaTools className="text-4xl text-cyan-400 animate-pulse drop-shadow-lg" />,
    skills: [
      { name: 'Figma', level: 85, color: '#f24e1e' },
      { name: 'Adobe XD', level: 80, color: '#ff61f6' },
      { name: 'Git', level: 90, color: '#f05032' },
      { name: 'Docker', level: 70, color: '#2496ed' },
      { name: 'AWS', level: 75, color: '#ff9900' },
      { name: 'VS Code', level: 95, color: '#0078d7' },
      { name: 'Postman', level: 85, color: '#ff6c37' },
      { name: 'Cypress', level: 75, color: '#17202c' },
    
    ],
  },
  soft: {
    title: 'Soft Skills',
    color: 'yellow',
    icon: <FaSmile className="text-4xl text-yellow-300 animate-pulse drop-shadow-lg" />,
    skills: [
      { name: 'Communication', level: 90, color: '#fbbf24' },
      { name: 'Teamwork Collaboration', level: 88, color: '#fde68a' },
      { name: 'Problem Solving', level: 92, color: '#f59e42' },
      { name: 'Adaptability', level: 85, color: '#fcd34d' },
      { name: 'Time Management', level: 80, color: '#fbbf24' },
    ],
  },
  cognitive: {
    title: 'Cognitive Skills',
    color: 'blue',
    icon: <FaBrain className="text-4xl text-blue-300 animate-pulse drop-shadow-lg" />,
    skills: [
      { name: 'Critical Thinking', level: 90, color: '#60a5fa' },
      { name: 'Creativity', level: 85, color: '#818cf8' },
      { name: 'Attention to Detail', level: 88, color: '#38bdf8' },
      { name: 'Learning Agility', level: 80, color: '#0ea5e9' },
      { name: 'Analytical Skills', level: 87, color: '#2563eb' },
      { name: 'Decision Making', level: 85, color: '#2563eb' },
    ],
  },
};

const transitionVariants = {
  initial: { opacity: 0, transform: 'translateY(30px)' },
  animate: { opacity: 1, transform: 'translateY(0)' },
  exit: { opacity: 0, transform: 'translateY(-30px)' },
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');
  const [tabAnim, setTabAnim] = useState(true);

  const tabColorClass = {
    frontend: 'from-purple-400/5 to-purple-400/10 border-purple-400/20 hover:shadow-purple-400/20',
    backend: 'from-pink-400/5 to-pink-400/10 border-pink-400/20 hover:shadow-pink-400/20',
    tools: 'from-cyan-400/5 to-cyan-400/10 border-cyan-400/20 hover:shadow-cyan-400/20',
    soft: 'from-yellow-300/10 to-yellow-300/20 border-yellow-300/20 hover:shadow-yellow-300/20',
    cognitive: 'from-blue-300/10 to-blue-300/20 border-blue-300/20 hover:shadow-blue-300/20',
  };

  const current = skillsData[activeTab];

  // Animation for tab change
  const handleTabChange = (key) => {
    setTabAnim(false);
    setTimeout(() => {
      setActiveTab(key);
      setTabAnim(true);
    }, 200);
  };

  return (
    <div className="bg-black text-white min-h-screen font-['Inter',system-ui,sans-serif]">
      <style>{`
        .progress-animated {
          background: linear-gradient(90deg, #60a5fa, #a78bfa, #f472b6, #38bdf8, #fbbf24);
          background-size: 400% 400%;
          animation: gradientMove 2.5s ease-in-out infinite;
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .tab-glow {
          box-shadow: 0 0 12px 2px #60a5fa33, 0 2px 8px 0 #f472b633;
        }
        .card-anim {
          transition: transform 0.4s cubic-bezier(.4,2,.3,1), box-shadow 0.3s;
        }
        .card-anim:hover {
          transform: scale(1.04) rotate(-1deg);
          box-shadow: 0 8px 32px 0 #60a5fa33, 0 2px 8px 0 #f472b633;
        }
      `}</style>
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 pt-20">
        <section className="text-center py-12 pb-4">
          <h1 className="text-5xl font-bold text-blue-400 mb-4 drop-shadow-lg animate-pulse">Skills &
            <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"> Expertise </span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Technical, soft, and cognitive skills I use to bring ideas to life
          </p>
        </section>
        <div className="flex justify-center gap-2 md:gap-4 mb-10 flex-wrap">
          {skillTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 border-2 focus:outline-none focus:ring-2 focus:ring-blue-400/50
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-blue-400 to-pink-400 text-white border-blue-400 shadow-lg scale-105 tab-glow'
                  : 'bg-black/40 text-blue-200 border-white/10 hover:bg-blue-400/10 hover:text-blue-400'}`}
              style={{ filter: activeTab === tab.key ? 'brightness(1.15)' : 'none' }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        <section
          className={`group relative overflow-hidden bg-gradient-to-br ${tabColorClass[activeTab]} rounded-2xl p-6 sm:p-10 md:p-14 shadow-lg border transition-all duration-500 mb-12 card-anim w-full`}
          style={{
            opacity: tabAnim ? 1 : 0,
            transform: tabAnim ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.5s cubic-bezier(.4,2,.3,1)',
            maxWidth: '100%',
          }}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-black/20 rounded-lg rotate-45 group-hover:bg-black/30 group-hover:rotate-0 transition-all duration-300 animate-pulse">
                {current.icon}
              </div>
              <h2 className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors duration-300 drop-shadow-lg animate-fade-in">{current.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="group/skill bg-black/30 p-4 rounded-lg border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-blue-400/30 hover:bg-blue-400/5 card-anim">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-white text-lg group-hover/skill:text-blue-200 transition-colors duration-300 animate-fade-in">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-400 text-lg animate-fade-in">{skill.level}%</span>
                      <div className="w-16 h-2 bg-blue-400/20 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out progress-animated"
                          style={{
                            width: `${skill.level}%`,
                            background: `linear-gradient(90deg, ${skill.color}, #60a5fa, #a78bfa, #f472b6, #38bdf8, #fbbf24)`,
                            backgroundSize: '400% 400%',
                            animation: 'gradientMove 2.5s ease-in-out infinite',
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="h-3 bg-blue-400/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out shadow-lg progress-animated"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${skill.color}, #60a5fa, #a78bfa, #f472b6, #38bdf8, #fbbf24)`,
                        backgroundSize: '400% 400%',
                        animation: 'gradientMove 2.5s ease-in-out infinite',
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Professional Experience Card */}
        <section className="group relative overflow-hidden bg-gradient-to-br from-blue-400/5 to-purple-400/10 rounded-2xl p-6 sm:p-10 md:p-14 shadow-lg border border-blue-400/20 transition-all duration-500 mb-8 card-anim w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-blue-400/20 rounded-lg rotate-45 group-hover:bg-blue-400/30 group-hover:rotate-0 transition-all duration-300 animate-pulse">
                <FaBriefcase className="text-4xl text-blue-400 animate-pulse drop-shadow-lg" />
              </div>
              <h2 className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors duration-300 drop-shadow-lg animate-fade-in">Professional Experience</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black/30 p-6 rounded-lg border border-blue-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-blue-400/30 hover:bg-blue-400/5 card-anim">
                <h3 className="text-xl font-bold text-blue-400 mb-3">Senior Frontend Developer</h3>
                <p className="text-white/80 mb-4">Led development of complex web applications using React, TypeScript, and modern frontend technologies.</p>
                <div className="flex items-center gap-2 text-blue-400 text-sm">
                  <span>2023 - Present</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-purple-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-purple-400/30 hover:bg-purple-400/5 card-anim">
                <h3 className="text-xl font-bold text-purple-400 mb-3">Full Stack Developer</h3>
                <p className="text-white/80 mb-4">Built end-to-end solutions with Node.js, Express, and modern databases for scalable applications.</p>
                <div className="flex items-center gap-2 text-purple-400 text-sm">
                  <span>2023 - 2024</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-pink-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-pink-400/30 hover:bg-pink-400/5 card-anim">
                <h3 className="text-xl font-bold text-pink-400 mb-3">UI/UX Designer</h3>
                <p className="text-white/80 mb-4">Created intuitive user interfaces and seamless user experiences using Figma and design systems.</p>
                <div className="flex items-center gap-2 text-pink-400 text-sm">
                  <span>2019 - 2020</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-cyan-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-cyan-400/30 hover:bg-cyan-400/5 card-anim">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">DevOps Engineer</h3>
                <p className="text-white/80 mb-4">Implemented CI/CD pipelines and cloud infrastructure using Docker, AWS, and modern DevOps practices.</p>
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <span>2024 - 2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Achievements Card */}
        <section className="group relative overflow-hidden bg-gradient-to-br from-purple-400/5 to-pink-400/10 rounded-2xl p-6 sm:p-10 md:p-14 shadow-lg border border-purple-400/20 transition-all duration-500 mb-8 card-anim w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-purple-400/20 rounded-lg rotate-45 group-hover:bg-purple-400/30 group-hover:rotate-0 transition-all duration-300 animate-pulse">
                <FaTrophy className="text-4xl text-purple-400 animate-pulse drop-shadow-lg" />
              </div>
              <h2 className="text-2xl font-bold text-purple-400 group-hover:text-purple-300 transition-colors duration-300 drop-shadow-lg animate-fade-in">Technical Achievements</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black/30 p-6 rounded-lg border border-purple-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-purple-400/30 hover:bg-purple-400/5 card-anim">
                <h3 className="text-xl font-bold text-purple-400 mb-3">Performance Optimization</h3>
                <p className="text-white/80 mb-4">Improved application load times by 60% through code splitting and lazy loading techniques.</p>
                <div className="flex items-center gap-2 text-purple-400 text-sm">
                  <span>2023</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-pink-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-pink-400/30 hover:bg-pink-400/5 card-anim">
                <h3 className="text-xl font-bold text-pink-400 mb-3">Scalable Architecture</h3>
                <p className="text-white/80 mb-4">Designed and implemented microservices architecture supporting 100K+ concurrent users.</p>
                <div className="flex items-center gap-2 text-pink-400 text-sm">
                  <span>2022</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-blue-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-blue-400/30 hover:bg-blue-400/5 card-anim">
                <h3 className="text-xl font-bold text-blue-400 mb-3">Open Source Contributions</h3>
                <p className="text-white/80 mb-4">Contributed to 15+ open source projects with 500+ stars and active community engagement.</p>
                <div className="flex items-center gap-2 text-blue-400 text-sm">
                  <span>2021</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-cyan-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-cyan-400/30 hover:bg-cyan-400/5 card-anim">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">Security Implementation</h3>
                <p className="text-white/80 mb-4">Implemented comprehensive security measures including OAuth 2.0 and JWT authentication.</p>
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <span>2020</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Goals Card */}
        <section className="group relative overflow-hidden bg-gradient-to-br from-pink-400/5 to-blue-400/10 rounded-2xl p-6 sm:p-10 md:p-14 shadow-lg border border-pink-400/20 transition-all duration-500 mb-8 card-anim w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-pink-400/20 rounded-lg rotate-45 group-hover:bg-pink-400/30 group-hover:rotate-0 transition-all duration-300 animate-pulse">
                <FaLightbulb className="text-4xl text-pink-400 animate-pulse drop-shadow-lg" />
              </div>
              <h2 className="text-2xl font-bold text-pink-400 group-hover:text-pink-300 transition-colors duration-300 drop-shadow-lg animate-fade-in">Future Goals</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black/30 p-6 rounded-lg border border-pink-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-pink-400/30 hover:bg-pink-400/5 card-anim">
                <h3 className="text-xl font-bold text-pink-400 mb-3">AI/ML Integration</h3>
                <p className="text-white/80 mb-4">Master machine learning integration in web applications for enhanced user experiences.</p>
                <div className="flex items-center gap-2 text-pink-400 text-sm">
                  <span>2024 - 2025</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-blue-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-blue-400/30 hover:bg-blue-400/5 card-anim">
                <h3 className="text-xl font-bold text-blue-400 mb-3">Blockchain Development</h3>
                <p className="text-white/80 mb-4">Explore decentralized applications and smart contract development on Ethereum.</p>
                <div className="flex items-center gap-2 text-blue-400 text-sm">
                  <span>2024 - 2025</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-purple-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-purple-400/30 hover:bg-purple-400/5 card-anim">
                <h3 className="text-xl font-bold text-purple-400 mb-3">Technical Leadership</h3>
                <p className="text-white/80 mb-4">Lead development teams and mentor junior developers in best practices.</p>
                <div className="flex items-center gap-2 text-purple-400 text-sm">
                  <span>2025 - 2026</span>
                </div>
              </div>
              <div className="bg-black/30 p-6 rounded-lg border border-cyan-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-cyan-400/30 hover:bg-cyan-400/5 card-anim">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">Product Innovation</h3>
                <p className="text-white/80 mb-4">Create innovative products that solve real-world problems and impact millions.</p>
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <span>2026+</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Skills; 
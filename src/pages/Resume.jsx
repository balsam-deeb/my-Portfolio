import React from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Resume = () => {
  const handleDownload = () => {
    // Simulate download functionality
    alert('Resume download would start here. In a real implementation, this would download a PDF file.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 py-8">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Resume / CV
          </h1>
          <p className="text-xl text-gray-100 mb-8">Professional experience, education, and skills in a structured format</p>
          <button onClick={handleDownload} className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 text-base">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Download PDF
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className="lg:col-span-2 p-12 bg-white">
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-indigo-500 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Professional Summary
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-indigo-500">
                <p className="text-gray-700 leading-relaxed text-lg">
                  Computer Engineering and Automation student with a passion for web development 
                  and creative design. Combining systematic engineering thinking with innovative 
                  design approaches to create user-centered digital experiences. Experienced in 
                  full-stack development, UI/UX design, and building flexible platforms that 
                  empower users.
                </p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-indigo-500 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Work Experience
              </h2>
              
              <div className="mb-8 pb-8 border-b border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">Web Developer</h3>
                    <div className="text-lg text-indigo-600 font-semibold mb-1">Freelance / Remote</div>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full font-medium">2023 - Present</span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Developed responsive web applications and implemented user-centered design principles.
                </p>
                <ul className="space-y-2">
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Developed responsive web applications using React, Node.js, and modern frameworks</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Implemented user-centered design principles and optimized user experiences</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Built scalable backend systems with RESTful APIs and database design</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Collaborated with clients to understand requirements and deliver solutions</li>
                </ul>
              </div>

              <div className="mb-8 pb-8 border-b border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">Student Developer</h3>
                    <div className="text-lg text-indigo-600 font-semibold mb-1">University Projects</div>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full font-medium">2022 - 2023</span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Created educational tools and platforms for fellow students.
                </p>
                <ul className="space-y-2">
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Created educational tools and platforms for fellow students</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Developed automation systems and control applications</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Participated in hackathons and coding competitions</li>
                  <li className="text-gray-700 leading-relaxed relative pl-6 before:content-['▸'] before:text-indigo-500 before:absolute before:left-0 before:font-bold">Mentored junior students in programming and web development</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-indigo-500 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17a1 1 0 00-.356.257l-1.714 4a1 1 0 00.356 1.351l1.714 4a1 1 0 001.351-.356l1.714-4a1 1 0 00-.356-1.351l-1.714-4a1 1 0 01.356-.257l2.727 1.17a1 1 0 11.788-1.838l-4 1.714a1 1 0 01-.356.257L7.25 8.051a1 1 0 00-.356.257l-7 3a1 1 0 000 1.84L9.606 17.92a1 1 0 00.788 0l7-3a1 1 0 000-1.84L12.75 8.051a1 1 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17a1 1 0 00-.356.257l-1.714 4a1 1 0 00.356 1.351l1.714 4a1 1 0 001.351-.356l1.714-4a1 1 0 00-.356-1.351l-1.714-4a1 1 0 01.356-.257l2.727 1.17a1 1 0 11.788-1.838l-4 1.714a1 1 0 01-.356.257L12.25 8.051a1 1 0 00-.356.257l-7 3z" />
                </svg>
                Education
              </h2>
              
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-800 mb-1">Bachelor of Engineering in Computer Engineering and Automation</h3>
                <div className="text-lg text-indigo-600 font-semibold mb-1">University Name</div>
                <div className="text-sm text-gray-500 mb-2">2020 - Present</div>
                <div className="text-sm text-gray-700 bg-gray-50 py-1 px-3 rounded inline-block">GPA: 3.8/4.0</div>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-indigo-500 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Projects
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">E-Commerce Platform</h3>
                  <p className="text-gray-700 leading-relaxed mb-4 text-sm">Full-stack e-commerce solution with user authentication, product management, and payment integration</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">React</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Node.js</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">MongoDB</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Stripe</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Student Dashboard</h3>
                  <p className="text-gray-700 leading-relaxed mb-4 text-sm">Interactive dashboard for students to track academic progress and manage coursework</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">React</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">TypeScript</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Chart.js</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Tailwind CSS</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Automation Control System</h3>
                  <p className="text-gray-700 leading-relaxed mb-4 text-sm">Backend system for industrial automation with real-time monitoring and control capabilities</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Python</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">Django</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">PostgreSQL</span>
                    <span className="bg-indigo-500 text-white py-1 px-3 rounded-full text-xs font-medium">WebSocket</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-12">
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Technical Skills
              </h3>
              
              <div className="mb-6">
                <h4 className="text-base font-semibold mb-3 opacity-90">Programming Languages</h4>
                <ul className="space-y-2">
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">JavaScript</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Python</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">HTML/CSS</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">TypeScript</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">C++</li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-base font-semibold mb-3 opacity-90">Frontend Development</h4>
                <ul className="space-y-2">
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">React</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Vue.js</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Tailwind CSS</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Sass/SCSS</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Framer Motion</li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-base font-semibold mb-3 opacity-90">Backend Development</h4>
                <ul className="space-y-2">
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Node.js</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Express.js</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Django</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">PostgreSQL</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">MongoDB</li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-base font-semibold mb-3 opacity-90">Tools & Design</h4>
                <ul className="space-y-2">
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Figma</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Adobe XD</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Git</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">Docker</li>
                  <li className="opacity-90 text-sm relative pl-4 before:content-['•'] before:text-gray-300 before:absolute before:left-0">AWS</li>
                </ul>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Languages
              </h3>
              <ul className="space-y-3">
                <li className="opacity-90 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">English</span>
                    <span className="bg-white/20 py-1 px-3 rounded-full text-xs">Fluent</span>
                  </div>
                </li>
                <li className="opacity-90 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Arabic</span>
                    <span className="bg-white/20 py-1 px-3 rounded-full text-xs">Native</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Certifications
              </h3>
              <ul className="space-y-3">
                <li className="opacity-90 text-sm">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="font-semibold mb-1">Web Development Bootcamp</div>
                    <div className="text-xs opacity-80">Udemy</div>
                    <div className="text-xs opacity-70 mt-1">2023</div>
                  </div>
                </li>
                <li className="opacity-90 text-sm">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="font-semibold mb-1">React Developer</div>
                    <div className="text-xs opacity-80">Meta</div>
                    <div className="text-xs opacity-70 mt-1">2023</div>
                  </div>
                </li>
                <li className="opacity-90 text-sm">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="font-semibold mb-1">Python Programming</div>
                    <div className="text-xs opacity-80">Coursera</div>
                    <div className="text-xs opacity-70 mt-1">2022</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Interests
              </h3>
              <ul className="space-y-2">
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">Creative Design</li>
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">Flexible Platforms</li>
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">Student Empowerment</li>
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">Symbolic Systems</li>
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">Automation</li>
                <li className="opacity-90 text-sm relative pl-4 before:content-['▸'] before:text-gray-300 before:absolute before:left-0">UI/UX Design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Resume; 
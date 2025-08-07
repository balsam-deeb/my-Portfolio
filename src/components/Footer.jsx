import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => (
  <footer className="relative bg-black/95 border-t border-white/10 text-white pt-16 pb-12">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-14">
      {/* About/Brand */}
      <div>
        <div className="flex items-center gap-2 text-3xl font-extrabold mb-4">
          <span className="text-blue-400">BALSAM</span>
          <span>DEEB</span>
        </div>
        <p className="text-white/80 text-lg mb-6">
          Creative developer & designer passionate about building impactful digital experiences.
        </p>
        <div className="flex items-center gap-2 text-white/60 text-base">
          <FaMapMarkerAlt className="text-blue-400 text-xl" />
          <span>Damascus, Syria</span>
        </div>
      </div>
      {/* Quick Links */}
      <div>
        <h4 className="text-blue-400 font-bold mb-4 text-xl">Quick Links</h4>
        <ul className="space-y-3 text-lg">
          <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Me</Link></li>
          <li><Link to="/projects" className="hover:text-blue-400 transition-colors">Projects</Link></li>
          <li><Link to="/skills" className="hover:text-blue-400 transition-colors">Services</Link></li>
          <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
        </ul>
      </div>
      {/* Let's Connect */}
      <div>
        <h4 className="text-blue-400 font-bold mb-4 text-xl">Let's Connect</h4>
        <p className="text-white/80 text-lg mb-6">
          Interested in working together or just want to say hi? Feel free to reach out!
        </p>
        <div className="flex items-center gap-7 text-4xl">
          <a href="https://github.com/balsam-deeb" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/balsam-deeb" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:balsamdeeb1@gmail.com" className="hover:text-blue-400 transition-colors" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>
      </div>
      {/* Copyright */}
      <div className="flex flex-col items-start md:items-end justify-between h-full">
        <div className="text-base text-white/60 mt-auto">
          &copy; {new Date().getFullYear()} <span className="font-bold">Balsam Deeb</span>. All rights reserved.
        </div>
        <div className="text-base text-white/60 mt-2">
          Made with <span className="text-blue-400 font-semibold">React</span> &amp; <span className="text-blue-400 font-semibold">Tailwind CSS</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer; 
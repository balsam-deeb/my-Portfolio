import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled up to given distance
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set the scroll event listener
  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 hover:from-blue-500 hover:to-purple-500 text-white transition-all duration-300 flex items-center justify-center hover:scale-110 shadow-lg z-50 border-2 border-white/20 hover:border-white/40 animate-bounceIn group"
          aria-label="Back to top"
          style={{ 
            boxShadow: '0 8px 32px 0 rgba(59,130,246,0.3), 0 2px 8px 0 rgba(147,51,234,0.3)',
            animation: 'bounceIn 0.7s cubic-bezier(.68,-0.55,.27,1.55)',
          }}
        >
          <FaArrowUp className="text-2xl animate-pulse group-hover:animate-rotateUp" />
        </button>
      )}
      <style>{`
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.7) translateY(40px);
            box-shadow: 0 0 0 0 rgba(59,130,246,0.0);
          }
          60% {
            opacity: 1;
            transform: scale(1.1) translateY(-10px);
            box-shadow: 0 8px 32px 0 rgba(59,130,246,0.25);
          }
          80% {
            transform: scale(0.95) translateY(5px);
            box-shadow: 0 8px 32px 0 rgba(59,130,246,0.18);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            box-shadow: 0 8px 32px 0 rgba(59,130,246,0.3);
          }
        }
        @keyframes rotateUp {
          0% { transform: rotate(0deg); }
          30% { transform: rotate(-20deg); }
          60% { transform: rotate(20deg); }
          100% { transform: rotate(0deg); }
        }
        .group:hover .group-hover\:animate-rotateUp {
          animation: rotateUp 0.7s cubic-bezier(.68,-0.55,.27,1.55);
        }
      `}</style>
    </>
  );
};

export default ScrollToTop;

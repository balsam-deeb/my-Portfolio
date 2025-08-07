import React, { useState } from 'react';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "The Art of Balancing Engineering and Creativity",
      category: "development",
      excerpt: "How my background in Computer Engineering influences my approach to web development and creative design.",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "🎨",
      tags: ["Engineering", "Design", "Web Development"]
    },
    {
      id: 2,
      title: "Building Flexible Platforms: Lessons Learned",
      category: "platforms",
      excerpt: "Exploring the principles behind creating adaptable systems that grow with user needs and technological evolution.",
      date: "2024-01-10",
      readTime: "7 min read",
      image: "🔄",
      tags: ["Platforms", "Architecture", "Scalability"]
    },
    {
      id: 3,
      title: "Symbolic Systems in User Interface Design",
      category: "symbolic",
      excerpt: "Understanding how symbols and patterns influence user behavior and create meaningful digital experiences.",
      date: "2024-01-05",
      readTime: "6 min read",
      image: "🔮",
      tags: ["Symbolism", "UX Design", "Psychology"]
    },
    {
      id: 4,
      title: "Student Empowerment Through Technology",
      category: "education",
      excerpt: "Creating tools and resources that help fellow students succeed in their academic and professional journeys.",
      date: "2023-12-28",
      readTime: "4 min read",
      image: "🎓",
      tags: ["Education", "Student Tools", "Empowerment"]
    },
    {
      id: 5,
      title: "The Psychology of Color in Web Design",
      category: "design",
      excerpt: "Deep dive into color theory and its application in creating emotionally resonant digital experiences.",
      date: "2023-12-20",
      readTime: "8 min read",
      image: "🌈",
      tags: ["Color Theory", "Design", "Psychology"]
    },
    {
      id: 6,
      title: "From Automation to Web Development",
      category: "development",
      excerpt: "How studying automation and control systems prepared me for building robust web applications.",
      date: "2023-12-15",
      readTime: "6 min read",
      image: "⚙️",
      tags: ["Automation", "Web Development", "Engineering"]
    }
  ];

  const categories = [
    { key: 'all', label: 'All Posts' },
    { key: 'development', label: 'Development' },
    { key: 'design', label: 'Design' },
    { key: 'platforms', label: 'Platforms' },
    { key: 'education', label: 'Education' },
    { key: 'symbolic', label: 'Symbolic Systems' }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="pt-[70px] bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-8">
        <section className="text-center py-16 pb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Blog & Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Reflections on learning, development, and the intersection of technology and creativity
          </p>
        </section>

        <section className="py-8 text-center">
          <div className="flex justify-center gap-4 flex-wrap">
            {categories.map(category => (
              <button
                key={category.key}
                className={`py-3 px-6 border-2 border-blue-600 bg-transparent text-blue-600 rounded-full font-semibold cursor-pointer transition-all duration-300 text-sm hover:bg-blue-600 hover:text-white hover:-translate-y-0.5 ${activeCategory === category.key ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : ''}`}
                onClick={() => setActiveCategory(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
          {filteredPosts.map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <div className="text-6xl opacity-90">{post.image}</div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                  <span className="font-medium">{formatDate(post.date)}</span>
                  <span className="bg-gray-100 py-1 px-3 rounded-full text-xs">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 leading-tight">{post.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-blue-600 py-1 px-3 rounded-full text-sm font-medium border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="bg-blue-600 text-white border-none py-3 px-6 rounded-full font-semibold cursor-pointer transition-all duration-300 text-sm hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/30">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </section>

        <section className="py-16 bg-white my-8 rounded-2xl shadow-lg">
        <h1 className="text-5xl font-bold text-blue-400 mb-4">Skills & 
          <span className="text-pink-300 drop-shadow-2xl shadow-pink-300/50 animate-pulse bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"> Expertise </span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Development Insights</h3>
              <p className="text-gray-600 leading-relaxed">Technical articles about web development, programming practices, and engineering principles</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Design Philosophy</h3>
              <p className="text-gray-600 leading-relaxed">Explorations of design principles, color theory, and creative approaches to user experience</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🔄</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Platform Thinking</h3>
              <p className="text-gray-600 leading-relaxed">Articles about building flexible, scalable systems that adapt to user needs</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Student Empowerment</h3>
              <p className="text-gray-600 leading-relaxed">Tools, resources, and insights for helping students succeed in their academic journey</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🔮</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Symbolic Systems</h3>
              <p className="text-gray-600 leading-relaxed">Explorations of how symbols and patterns influence user behavior and system design</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">⚙️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Engineering Perspectives</h3>
              <p className="text-gray-600 leading-relaxed">How automation and control systems principles apply to modern web development</p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-center my-8 rounded-2xl">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg mb-8 opacity-90">Get notified when I publish new insights about development, design, and creative technology</p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 py-3 px-4 border-none rounded-full text-base outline-none text-gray-800"
              />
              <button className="bg-yellow-400 text-gray-800 border-none py-3 px-6 rounded-full font-semibold cursor-pointer transition-all duration-300 text-sm hover:bg-yellow-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-yellow-400/30">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Blog; 
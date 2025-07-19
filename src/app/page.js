// app/page.jsx
"use client";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiSearch, FiUser, FiBookmark, FiShare2, FiMail, FiPhone, FiClock, FiArrowRight } from "react-icons/fi";

export default function NewsPortal() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { name: "Politics", color: "bg-red-100 text-red-800" },
    { name: "Business", color: "bg-blue-100 text-blue-800" },
    { name: "Technology", color: "bg-indigo-100 text-indigo-800" },
    { name: "Health", color: "bg-emerald-100 text-emerald-800" },
    { name: "Entertainment", color: "bg-purple-100 text-purple-800" },
    { name: "Sports", color: "bg-amber-100 text-amber-800" },
    { name: "Science", color: "bg-cyan-100 text-cyan-800" },
    { name: "Travel", color: "bg-orange-100 text-orange-800" },
  ];
  
  const trendingNews = [
    {
      id: 1,
      title: "Global Climate Summit Reaches Historic Agreement",
      excerpt: "World leaders agree on ambitious targets to combat climate change by 2030",
      category: "Politics",
      date: "2 hours ago",
      image: "bg-gradient-to-r from-blue-600 to-cyan-500"
    },
    {
      id: 2,
      title: "Tech Giant Unveils Revolutionary AI Assistant",
      excerpt: "New AI system can understand and respond to complex human emotions",
      category: "Technology",
      date: "4 hours ago",
      image: "bg-gradient-to-r from-purple-600 to-indigo-700"
    },
    {
      id: 3,
      title: "Breakthrough in Renewable Energy Storage",
      excerpt: "Scientists develop battery technology that could revolutionize clean energy",
      category: "Science",
      date: "6 hours ago",
      image: "bg-gradient-to-r from-green-600 to-emerald-700"
    },
    {
      id: 4,
      title: "Stock Markets Reach All-Time High",
      excerpt: "Global markets surge as economic recovery exceeds expectations",
      category: "Business",
      date: "8 hours ago",
      image: "bg-gradient-to-r from-yellow-600 to-amber-600"
    },
    {
      id: 5,
      title: "New Study Reveals Benefits of Mediterranean Diet",
      excerpt: "Research confirms significant health improvements for participants",
      category: "Health",
      date: "10 hours ago",
      image: "bg-gradient-to-r from-red-600 to-orange-500"
    }
  ];
  
  const featuredArticles = [
    {
      id: 1,
      title: "The Future of Work: Remote vs Hybrid Models",
      excerpt: "How companies are redefining workplace flexibility in the post-pandemic era",
      category: "Business",
      date: "May 15, 2024",
      author: "Sarah Johnson",
      readTime: "8 min read",
      image: "bg-gradient-to-r from-blue-400 to-cyan-300"
    },
    {
      id: 2,
      title: "Urban Farming Revolution in Major Cities",
      excerpt: "How vertical farms are solving food security challenges in metropolitan areas",
      category: "Science",
      date: "May 14, 2024",
      author: "Michael Chen",
      readTime: "10 min read",
      image: "bg-gradient-to-r from-green-500 to-teal-400"
    },
    {
      id: 3,
      title: "The Renaissance of Independent Cinema",
      excerpt: "Streaming platforms are fueling a new wave of creative filmmaking",
      category: "Entertainment",
      date: "May 13, 2024",
      author: "Emma Rodriguez",
      readTime: "6 min read",
      image: "bg-gradient-to-r from-purple-500 to-pink-400"
    }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Announcement Bar */}
      <div className="bg-gray-900 text-white py-2 text-center text-sm">
        <div className="container mx-auto px-4">
          Breaking: Major breakthrough in quantum computing announced by research team → 
          <a href="#" className="ml-2 font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">Read More</a>
        </div>
      </div>
      
      {/* Header */}
      <header className={`sticky top-0 z-50 bg-white shadow-sm transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <h1 className="ml-2 text-2xl font-bold text-gray-900">NewsPulse</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              {categories.slice(0, 5).map((category, index) => (
                <a 
                  key={index}
                  href="#"
                  className={`font-medium transition-colors ${index === 0 ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
                >
                  {category.name}
                </a>
              ))}
              <a href="#" className="font-medium text-gray-700 hover:text-blue-600">More</a>
            </nav>
            
            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiSearch className="text-gray-600 w-5 h-5" />
              </button>
              <button className="hidden md:block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                Subscribe
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
          
          {/* Search Bar */}
          {searchOpen && (
            <div className="mt-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for news, topics, or authors..."
                  className="w-full p-4 pl-12 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>
          )}
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="mt-4 pb-4 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-4 mt-4">
                {categories.map((category, index) => (
                  <a 
                    key={index}
                    href="#"
                    className={`px-4 py-2 rounded-lg ${index === 0 ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'}`}
                  >
                    {category.name}
                  </a>
                ))}
              </div>
              <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-3 rounded-lg font-medium">
                Subscribe Now
              </button>
            </div>
          )}
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Featured Article */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <div className="relative aspect-video bg-gradient-to-r from-blue-800 to-cyan-700">
                  <div className="absolute inset-0 flex items-end p-8 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="text-white">
                      <span className="bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full uppercase">Exclusive</span>
                      <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight max-w-2xl">
                        Global Leaders Convene for Emergency Summit on Economic Recovery
                      </h2>
                      <p className="mt-4 text-lg text-blue-100 max-w-2xl">
                        World economic forum addresses inflation, supply chain issues, and sustainable growth strategies
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <div className="flex items-center">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
                          <div className="ml-3">
                            <p className="font-medium">David Wilson</p>
                            <p className="text-xs text-blue-200">Chief Economics Correspondent</p>
                          </div>
                        </div>
                        <div className="text-sm text-blue-200">May 16, 2024 • 12 min read</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Trending News */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Trending Now</h3>
                <span className="text-blue-600 text-sm font-medium">Today</span>
              </div>
              
              <div className="space-y-6">
                {trendingNews.map((news) => (
                  <a 
                    key={news.id}
                    href="#"
                    className="block group"
                  >
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 rounded-lg ${news.image}`}></div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${
                            categories.find(c => c.name === news.category)?.color || 'bg-gray-100 text-gray-800'
                          }`}>
                            {news.category}
                          </span>
                          <span className="ml-2 text-xs text-gray-500">{news.date}</span>
                        </div>
                        <h4 className="mt-1 font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {news.title}
                        </h4>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Explore Categories</h2>
            <a href="#" className="text-blue-600 font-medium hover:underline flex items-center">
              View All <FiArrowRight className="ml-1" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <a 
                key={index}
                href="#"
                className={`bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow hover:-translate-y-1 transform transition-transform ${index === 0 ? 'ring-2 ring-blue-500' : ''}`}
              >
                <div className="flex justify-center">
                  <div className={`w-12 h-12 rounded-lg ${category.color.replace('text-', 'bg-').replace('800', '100')} flex items-center justify-center`}>
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                  </div>
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{category.name}</h3>
                <p className="mt-1 text-sm text-gray-500">24 new articles</p>
              </a>
            ))}
          </div>
        </section>
        
        {/* Featured Articles */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Articles</h2>
            <a href="#" className="text-blue-600 font-medium hover:underline flex items-center">
              View All <FiArrowRight className="ml-1" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <article 
                key={article.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 ${article.image} group-hover:scale-105 transition-transform duration-300`}></div>
                  <div className="absolute top-4 right-4">
                    <button className="bg-white rounded-full p-2 shadow-md hover:bg-gray-100">
                      <FiBookmark className="text-gray-600" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      categories.find(c => c.name === article.category)?.color || 'bg-gray-100 text-gray-800'
                    }`}>
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    <a href="#" className="line-clamp-2">{article.title}</a>
                  </h3>
                  <p className="mt-2 text-gray-600 line-clamp-2">{article.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                      <span className="ml-2 text-sm font-medium">{article.author}</span>
                    </div>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        
        {/* Newsletter Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-10">
              <div className="text-white">
                <h2 className="text-2xl md:text-3xl font-bold max-w-md">Stay Informed with Our Daily Newsletter</h2>
                <p className="mt-4 text-blue-100 max-w-md">
                  Get the latest news, exclusive insights, and analysis delivered directly to your inbox every morning.
                </p>
                <form className="mt-6">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white flex-grow text-gray-900"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-blue-200">
                    By subscribing, you agree to our Privacy Policy and consent to receive updates.
                  </p>
                </form>
              </div>
              <div className="flex justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-8 max-w-xs">
                  <div className="bg-white rounded-lg shadow-lg p-4">
                    <div className="h-32 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg"></div>
                    <div className="mt-4">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <h2 className="ml-2 text-xl font-bold">NewsPulse</h2>
              </div>
              <p className="mt-4 text-gray-400 max-w-xs">
                Delivering accurate, unbiased news with integrity since 2005. Our mission is to inform, educate, and inspire.
              </p>
              <div className="mt-6 flex space-x-4">
                {[1, 2, 3, 4].map((item) => (
                  <a 
                    key={item}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-3">
                {categories.slice(0, 6).map((category, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
                      <span className={`w-2 h-2 rounded-full mr-2 ${category.color.replace('text-', 'bg-').replace('800', '500')}`}></span>
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                {['About Us', 'Careers', 'Contact', 'Advertise', 'Terms of Service', 'Privacy Policy'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <FiMail className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">contact@newspulse.com</span>
                </li>
                <li className="flex items-start">
                  <FiPhone className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start">
                  <FiClock className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">Mon-Fri: 9AM-6PM EST</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2024 NewsPulse Media. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
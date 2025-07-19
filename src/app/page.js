// app/page.jsx
"use client";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiSearch, FiUser, FiBookmark, FiShare2, FiMail, FiPhone, FiClock, FiEdit2, FiArrowRight } from "react-icons/fi";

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
    { 
      name: "রাজনীতি", 
      color: "bg-red-100 text-red-800",
      news: [
        { title: "জাতীয় সংসদে বাজেট অধিবেশন শুরু", time: "২ ঘণ্টা আগে" },
        { title: "প্রধানমন্ত্রীর যুক্তরাষ্ট্র সফরের প্রস্তুতি", time: "৫ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "অর্থনীতি", 
      color: "bg-blue-100 text-blue-800",
      news: [
        { title: "বৈদেশিক মুদ্রার রিজার্ভ বেড়ে ৪৫ বিলিয়ন ডলার", time: "৩ ঘণ্টা আগে" },
        { title: "শেয়ারবাজারে সূচক বেড়েছে ১৫ পয়েন্ট", time: "৭ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "প্রযুক্তি", 
      color: "bg-indigo-100 text-indigo-800",
      news: [
        { title: "বাংলাদেশে প্রথম ৫জি নেটওয়ার্ক চালু", time: "১ ঘণ্টা আগে" },
        { title: "সরকারি ডিজিটাল সেবায় নতুন অ্যাপ চালু", time: "৪ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "স্বাস্থ্য", 
      color: "bg-emerald-100 text-emerald-800",
      news: [
        { title: "বর্ষায় ডেঙ্গু প্রতিরোধে বিশেষ নির্দেশনা", time: "২ ঘণ্টা আগে" },
        { title: "রাজধানীতে নতুন হাসপাতাল উদ্বোধন", time: "৬ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "খেলাধুলা", 
      color: "bg-amber-100 text-amber-800",
      news: [
        { title: "বাংলাদেশ বনাম ভারত ক্রিকেট সিরিজের সূচি", time: "৩ ঘণ্টা আগে" },
        { title: "ফুটবল প্রিমিয়ার লিগের নতুন মৌসুম শুরু", time: "৮ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "আন্তর্জাতিক", 
      color: "bg-cyan-100 text-cyan-800",
      news: [
        { title: "মধ্যপ্রাচ্যে শান্তি আলোচনা জোরদার", time: "৪ ঘণ্টা আগে" },
        { title: "ইউক্রেন সংকটে জাতিসংঘের জরুরি বৈঠক", time: "৯ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "শিক্ষা", 
      color: "bg-purple-100 text-purple-800",
      news: [
        { title: "এইচএসসি পরীক্ষার রুটিন প্রকাশ", time: "২ ঘণ্টা আগে" },
        { title: "বিশ্ববিদ্যালয় ভর্তি পরীক্ষার নতুন নীতিমালা", time: "৫ ঘণ্টা আগে" }
      ]
    },
    { 
      name: "বিনোদন", 
      color: "bg-pink-100 text-pink-800",
      news: [
        { title: "ঈদ উপলক্ষে নতুন চলচ্চিত্র মুক্তি", time: "৩ ঘণ্টা আগে" },
        { title: "জাতীয় চলচ্চিত্র পুরস্কার ঘোষণা", time: "৭ ঘণ্টা আগে" }
      ]
    }
  ];
  
  const trendingNews = [
    {
      id: 1,
      title: "বন্যার্তদের সাহায্যে প্রধানমন্ত্রীর বিশেষ তহবিল",
      excerpt: "দেশের উত্তরাঞ্চলে বন্যা পরিস্থিতির অবনতির প্রেক্ষিতে প্রধানমন্ত্রী শেখ হাসিনা ১০০ কোটি টাকার বিশেষ তহবিল ঘোষণা করেছেন",
      category: "রাজনীতি",
      date: "২ ঘণ্টা আগে",
      image: "bg-gradient-to-r from-blue-600 to-cyan-500"
    },
    {
      id: 2,
      title: "মেট্রোরেলের দ্বিতীয় ধাপের কাজ শুরু",
      excerpt: "ঢাকার উত্তরায় মেট্রোরেলের দ্বিতীয় ধাপের নির্মাণকাজ আনুষ্ঠানিকভাবে শুরু হয়েছে। এর মাধ্যমে রাজধানীর যানজট নিরসনে নতুন মাত্রা যোগ হবে বলে আশা করা হচ্ছে",
      category: "অর্থনীতি",
      date: "৪ ঘণ্টা আগে",
      image: "bg-gradient-to-r from-purple-600 to-indigo-700"
    },
    {
      id: 3,
      title: "বঙ্গবন্ধু স্যাটেলাইট-২ উৎক্ষেপণের প্রস্তুতি",
      excerpt: "২০২৫ সালের মধ্যে বঙ্গবন্ধু স্যাটেলাইট-২ উৎক্ষেপণের লক্ষ্যে প্রস্তুতি সম্পন্ন করেছে বাংলাদেশ স্যাটেলাইট কোম্পানি লিমিটেড",
      category: "প্রযুক্তি",
      date: "৬ ঘণ্টা আগে",
      image: "bg-gradient-to-r from-green-600 to-emerald-700"
    },
    {
      id: 4,
      title: "করোনার নতুন ধরন শনাক্ত, স্বাস্থ্য মন্ত্রণালয়ের সতর্কতা",
      excerpt: "দেশে করোনাভাইরাসের নতুন একটি ধরন শনাক্ত হওয়ায় স্বাস্থ্য মন্ত্রণালয় সতর্কতা জারি করেছে",
      category: "স্বাস্থ্য",
      date: "৮ ঘণ্টা আগে",
      image: "bg-gradient-to-r from-yellow-600 to-amber-600"
    },
    {
      id: 5,
      title: "বাংলাদেশ ক্রিকেট দলের নতুন কোচ নিযুক্ত",
      excerpt: "বাংলাদেশ জাতীয় ক্রিকেট দলের নতুন প্রধান কোচ হিসেবে অস্ট্রেলিয়ার স্টুয়ার্ট ল নাম ঘোষণা করেছে বাংলাদেশ ক্রিকেট বোর্ড",
      category: "খেলাধুলা",
      date: "১০ ঘণ্টা আগে",
      image: "bg-gradient-to-r from-red-600 to-orange-500"
    }
  ];
  
  const featuredArticles = [
    {
      id: 1,
      title: "জলবায়ু পরিবর্তনের প্রভাব মোকাবিলায় বাংলাদেশের উদ্যোগ",
      excerpt: "সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি ও জলবায়ু পরিবর্তনের বিরূপ প্রভাব মোকাবিলায় বাংলাদেশের নেওয়া পদক্ষেপগুলোর বিশ্লেষণ",
      category: "পরিবেশ",
      date: "মে ১৫, ২০২৪",
      author: "আনিসুর রহমান",
      readTime: "৮ মিনিটের পড়া",
      image: "bg-gradient-to-r from-blue-400 to-cyan-300"
    },
    {
      id: 2,
      title: "ডিজিটাল বাংলাদেশের যাত্রা: অর্জন ও চ্যালেঞ্জ",
      excerpt: "ডিজিটাল বাংলাদেশ গঠনের লক্ষ্যে গত দেড় দশকে সরকারের নেওয়া বিভিন্ন পদক্ষেপ এবং ভবিষ্যতের চ্যালেঞ্জ নিয়ে বিশেষ প্রতিবেদন",
      category: "প্রযুক্তি",
      date: "মে ১৪, ২০২৪",
      author: "তানভীর আহমেদ",
      readTime: "১০ মিনিটের পড়া",
      image: "bg-gradient-to-r from-green-500 to-teal-400"
    },
    {
      id: 3,
      title: "নদীভাঙন: প্রতিবছর ঘর হারাচ্ছে হাজারো পরিবার",
      excerpt: "বাংলাদেশের উত্তরাঞ্চলে নদীভাঙনের তীব্রতা বৃদ্ধি পাওয়ায় প্রতি বছর হাজারো পরিবার তাদের বসতভিটা হারাচ্ছে",
      category: "সমাজ",
      date: "মে ১৩, ২০২৪",
      author: "নুসরাত জাহান",
      readTime: "৬ মিনিটের পড়া",
      image: "bg-gradient-to-r from-purple-500 to-pink-400"
    }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50 font-bangla">
      {/* Google Fonts import */}
      <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;700&display=swap" rel="stylesheet" />
      
      <style jsx global>{`
        body {
          font-family: 'Noto Serif Bengali', serif;
        }
      `}</style>
      
      {/* Top Announcement Bar */}
      <div className="bg-gray-900 text-white py-2 text-center text-sm">
        <div className="container mx-auto px-4">
          জরুরি: উত্তরাঞ্চলে বন্যা পরিস্থিতির অবনতি, বন্যার্তদের জন্য সাহায্যের আবেদন → 
          <a href="#" className="ml-2 font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">বিস্তারিত</a>
        </div>
      </div>
      
      {/* Header */}
      <header className={`sticky top-0 z-50 bg-white shadow-sm transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ম</span>
              </div>
              <h1 className="ml-2 text-2xl font-bold text-gray-900">marchbd.com</h1>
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
              <a href="#" className="font-medium text-gray-700 hover:text-blue-600">আরও</a>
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
                লগইন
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
                  placeholder="খবর, বিষয় বা লেখক খুঁজুন..."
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
                লগইন করুন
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
                      <span className="bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full uppercase">এক্সক্লুসিভ</span>
                      <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight max-w-2xl">
                        প্রধানমন্ত্রীর যুক্তরাষ্ট্র সফর: সম্ভাব্য বাণিজ্য চুক্তি নিয়ে আলোচনা
                      </h2>
                      <p className="mt-4 text-lg text-blue-100 max-w-2xl">
                        ওয়াশিংটনে বাংলাদেশ-যুক্তরাষ্ট্র দ্বিপক্ষীয় বাণিজ্য চুক্তি নিয়ে উচ্চ পর্যায়ের বৈঠক শুরু হয়েছে
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <div className="flex items-center">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
                          <div className="ml-3">
                            <p className="font-medium">রফিকুল ইসলাম</p>
                            <p className="text-xs text-blue-200">মুখ্য প্রতিবেদক</p>
                          </div>
                        </div>
                        <div className="text-sm text-blue-200">মে ১৬, ২০২৪ • ১২ মিনিটের পড়া</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Trending News */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">সর্বাধিক পঠিত</h3>
                <span className="text-blue-600 text-sm font-medium">আজ</span>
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
            <h2 className="text-2xl font-bold text-gray-900">ক্যাটাগরি অনুসারে</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-lg ${category.color.replace('text-', 'bg-').replace('800', '100')} flex items-center justify-center`}>
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-6 h-6" />
                  </div>
                  <h3 className="ml-3 text-lg font-bold text-gray-900">{category.name}</h3>
                </div>
                
                <div className="mt-4 space-y-3">
                  {category.news.map((item, idx) => (
                    <a 
                      key={idx} 
                      href="#" 
                      className="block text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      <div className="flex items-start">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3 h-3 mt-1.5 mr-2"></div>
                        <span className="line-clamp-2">{item.title}</span>
                      </div>
                      <div className="text-xs text-gray-500 ml-5">{item.time}</div>
                    </a>
                  ))}
                </div>
                
                <a 
                  href="#"
                  className="mt-4 flex items-center text-blue-600 font-medium group-hover:underline"
                >
                  {category.name} এর সব খবর
                  <FiArrowRight className="ml-1" />
                </a>
              </div>
            ))}
          </div>
        </section>
        
        {/* Featured Articles */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">নির্বাচিত প্রতিবেদন</h2>
            <a href="#" className="text-blue-600 font-medium hover:underline flex items-center">
              সব দেখুন <FiArrowRight className="ml-1" />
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
        
        {/* Citizen Journalism Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-600 to-blue-500 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-10">
              <div className="text-white">
                <h2 className="text-2xl md:text-3xl font-bold max-w-md">আপনার নিজের খবর লিখুন</h2>
                <p className="mt-4 text-blue-100 max-w-md">
                  আমরা জনসাংবাদিকতাকে উৎসাহিত করি। আপনার নিজের খবর, প্রতিবেদন, বা মতামত জমা দিন এবং তা প্রকাশ করুন।
                </p>
                <div className="mt-8">
                  <a
                    href="/submit-story"
                    className="px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center w-full md:w-auto"
                  >
                    <FiEdit2 className="mr-2" />
                    খবর জমা দিন
                  </a>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-md">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <FiEdit2 className="text-cyan-600 text-2xl mr-3" />
                      <h3 className="text-xl font-bold text-gray-900">জনসাংবাদিকতা</h3>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start">
                        <div className="bg-cyan-100 text-cyan-600 rounded-full p-1 mr-3">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3 h-3"></div>
                        </div>
                        <span>স্থানীয় খবর ও ঘটনাবলী জানান</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-cyan-100 text-cyan-600 rounded-full p-1 mr-3">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3 h-3"></div>
                        </div>
                        <span>সামাজিক সমস্যা তুলে ধরুন</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-cyan-100 text-cyan-600 rounded-full p-1 mr-3">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3 h-3"></div>
                        </div>
                        <span>আপনার মতামত প্রকাশ করুন</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-cyan-100 text-cyan-600 rounded-full p-1 mr-3">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3 h-3"></div>
                        </div>
                        <span>ছবি বা ভিডিও সহ প্রতিবেদন জমা দিন</span>
                      </li>
                    </ul>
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
                  <span className="text-white font-bold text-xl">ম</span>
                </div>
                <h2 className="ml-2 text-xl font-bold">marchbd.com</h2>
              </div>
              <p className="mt-4 text-gray-400 max-w-xs">
                বাংলাদেশের অন্যতম প্রধান সংবাদ মাধ্যম, সত্য ও নির্মোহ সংবাদ পরিবেশনে অঙ্গীকারবদ্ধ।
              </p>
              <div className="mt-6">
                <p className="text-gray-500 font-medium">March Media PLC</p>
              </div>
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
              <h3 className="text-lg font-semibold mb-4">ক্যাটাগরি</h3>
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
              <h3 className="text-lg font-semibold mb-4">কোম্পানি</h3>
              <ul className="space-y-3">
                {['আমাদের সম্পর্কে', 'ক্যারিয়ার', 'যোগাযোগ', 'বিজ্ঞাপন', 'শর্তাবলী', 'গোপনীয়তা নীতি'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">যোগাযোগ</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <FiMail className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">info@marchbd.com</span>
                </li>
                <li className="flex items-start">
                  <FiPhone className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">+৮৮০ ২ ৫৫৫৫ ৬৬৬৬</span>
                </li>
                <li className="flex items-start">
                  <FiClock className="text-gray-400 mt-1 mr-3" />
                  <span className="text-gray-400">শনি-বৃহস্পতি: সকাল ৯টা - রাত ৯টা</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © ২০২৪ March Media PLC. সর্বস্বত্ব সংরক্ষিত।
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                গোপনীয়তা নীতি
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                শর্তাবলী
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
                কুকি নীতি
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
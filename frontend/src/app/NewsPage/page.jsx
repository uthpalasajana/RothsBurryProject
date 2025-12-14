"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// Reusable NewsCard Component
const NewsCard = ({ news, featured = false }) => {
  return (
    <Link href={`/news/${news.slug}`}>
      <div className={`group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#0A3D62] hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 transform ${
        featured ? 'hover:-translate-y-3' : 'hover:-translate-y-2'
      }`}>
        {/* News Image */}
        <div className={`relative overflow-hidden ${
          featured ? 'h-64 sm:h-72 md:h-80' : 'h-48 sm:h-52'
        }`}>
          <Image
            src={news.image}
            alt={news.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes={featured ? "(max-width: 768px) 100vw, 100vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
              news.category === 'Visa' ? 'bg-blue-500/90 text-white' :
              news.category === 'Scholarship' ? 'bg-green-500/90 text-white' :
              news.category === 'UK' ? 'bg-purple-500/90 text-white' :
              news.category === 'Malaysia' ? 'bg-red-500/90 text-white' :
              'bg-[#0A3D62]/90 text-white'
            }`}>
              {news.category}
            </span>
          </div>
        </div>

        {/* News Content */}
        <div className={`${featured ? 'p-6 sm:p-8' : 'p-5 sm:p-6'}`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {news.date}
            </span>
            <span className="text-xs text-gray-400">
              {news.readTime}
            </span>
          </div>

          <h3 className={`font-bold text-gray-900 mb-3 group-hover:text-[#0A3D62] transition-colors duration-300 ${
            featured ? 'text-xl sm:text-2xl md:text-3xl' : 'text-lg sm:text-xl'
          }`}>
            {news.title}
          </h3>

          <p className={`text-gray-700 mb-4 ${
            featured ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
          }`}>
            {featured ? news.description : news.summary}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {news.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md hover:bg-[#0A3D62] hover:text-white transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
            {news.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                +{news.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Read More Link */}
          <div className="flex items-center text-[#0A3D62] font-medium group-hover:translate-x-1 transition-transform duration-300">
            <span>Read More</span>
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Category Filter Component
const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  const categories = [
    { id: 'all', name: 'All News', count: 12 },
    { id: 'visa', name: 'Visa Updates', count: 4 },
    { id: 'scholarship', name: 'Scholarships', count: 3 },
    { id: 'uk', name: 'UK News', count: 4 },
    { id: 'malaysia', name: 'Malaysia News', count: 3 },
    { id: 'event', name: 'Events', count: 2 },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
            activeCategory === category.id
              ? "bg-[#0A3D62] text-white shadow-lg"
              : "bg-white text-gray-700 border border-gray-300 hover:border-[#0A3D62] hover:bg-gray-50"
          }`}
        >
          {category.name}
          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
            activeCategory === category.id
              ? "bg-white/20"
              : "bg-gray-100"
          }`}>
            {category.count}
          </span>
        </button>
      ))}
    </div>
  );
};

// Main NewsPage Component
const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Mock data - replace with API call
  const newsData = [
    {
      id: 1,
      slug: 'uk-student-visa-updates-2024',
      title: 'Major UK Student Visa Policy Updates for 2024',
      description: 'New regulations affecting international students in the UK including work rights and dependant visa changes.',
      summary: 'Important changes to UK student visa regulations that all prospective students must know.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      category: 'Visa',
      date: 'Dec 15, 2024',
      readTime: '4 min read',
      tags: ['UK Visa', 'Student Visa', 'Immigration', 'Policy Update']
    },
    {
      id: 2,
      slug: 'scholarship-opportunities-malaysia-2024',
      title: '30+ New Scholarship Opportunities in Malaysian Universities',
      description: 'Discover newly announced scholarship programs for international students in Malaysian universities for the 2024 intake.',
      summary: 'Complete guide to latest scholarship opportunities in Malaysia for international students.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
      category: 'Scholarship',
      date: 'Dec 12, 2024',
      readTime: '5 min read',
      tags: ['Scholarship', 'Malaysia', 'Funding', 'Tuition Fee']
    },
    {
      id: 3,
      slug: 'oxford-new-computer-science-program',
      title: 'University of Oxford Launches New AI & Computer Science Program',
      description: 'Oxford University announces a groundbreaking undergraduate program combining AI, ethics, and computer science.',
      summary: 'New innovative program at Oxford University for aspiring computer scientists.',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
      category: 'UK',
      date: 'Dec 10, 2024',
      readTime: '3 min read',
      tags: ['Oxford', 'Computer Science', 'AI', 'New Program']
    },
    {
      id: 4,
      slug: 'malaysia-university-ranking-2024',
      title: 'Malaysian Universities Rise in 2024 Global Rankings',
      description: 'Five Malaysian universities achieve their highest positions ever in the QS World University Rankings.',
      summary: 'Record performance for Malaysian universities in global rankings.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      category: 'Malaysia',
      date: 'Dec 8, 2024',
      readTime: '4 min read',
      tags: ['Ranking', 'Malaysia', 'QS Ranking', 'Education']
    },
    {
      id: 5,
      slug: 'study-abroad-fair-london-2025',
      title: 'International Education Fair London 2025: Dates Announced',
      description: 'The largest study abroad fair in Europe returns to London with 200+ universities from 30 countries.',
      summary: 'Mark your calendars for the biggest study abroad event in Europe.',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
      category: 'Event',
      date: 'Dec 5, 2024',
      readTime: '2 min read',
      tags: ['Event', 'London', 'Education Fair', 'Networking']
    },
    {
      id: 6,
      slug: 'post-study-work-rights-canada',
      title: 'Canada Expands Post-Study Work Rights for International Graduates',
      description: 'New policies extend work permit durations for international graduates from Canadian institutions.',
      summary: 'Enhanced work opportunities for international students in Canada.',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
      category: 'Visa',
      date: 'Dec 3, 2024',
      readTime: '3 min read',
      tags: ['Canada', 'Work Permit', 'Post-Study', 'Immigration']
    },
    {
      id: 7,
      slug: 'stem-scholarships-uk-universities',
      title: '£10M STEM Scholarships Announced for UK Universities',
      description: 'UK government announces new scholarship fund specifically for international students in STEM fields.',
      summary: 'Major funding opportunity for STEM students in the UK.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&q=80',
      category: 'Scholarship',
      date: 'Nov 30, 2024',
      readTime: '3 min read',
      tags: ['STEM', 'Scholarship', 'UK', 'Science']
    },
    {
      id: 8,
      slug: 'malaysia-medical-programs-expansion',
      title: 'Malaysian Medical Schools Expand International Student Intake',
      description: 'Leading medical universities in Malaysia increase seats for international students with new partnerships.',
      summary: 'More opportunities for international medical students in Malaysia.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
      category: 'Malaysia',
      date: 'Nov 28, 2024',
      readTime: '4 min read',
      tags: ['Medical', 'Malaysia', 'Healthcare', 'Education']
    },
    {
      id: 9,
      slug: 'uk-university-admission-deadlines',
      title: 'Updated 2025 UCAS Deadlines for UK University Applications',
      description: 'Important deadline changes for undergraduate applications through UCAS for 2025 intake.',
      summary: 'Key dates for UK university applications you need to know.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
      category: 'UK',
      date: 'Nov 25, 2024',
      readTime: '3 min read',
      tags: ['UCAS', 'Deadlines', 'UK', 'Admissions']
    },
    {
      id: 10,
      slug: 'free-webinar-study-germany',
      title: 'Free Webinar: Study in Germany for International Students',
      description: 'Join our free webinar with German university representatives and learn about studying in Germany.',
      summary: 'Learn everything about studying in Germany from experts.',
      image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1200&q=80',
      category: 'Event',
      date: 'Nov 22, 2024',
      readTime: '1 min read',
      tags: ['Webinar', 'Germany', 'Free Event', 'Study Abroad']
    }
  ];

  const featuredNews = newsData[0];
  const regularNews = newsData.slice(1);

  const filteredNews = activeCategory === 'all' 
    ? regularNews 
    : regularNews.filter(news => news.category.toLowerCase() === activeCategory);

  const searchedNews = searchQuery 
    ? filteredNews.filter(news => 
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : filteredNews;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("news-section");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#0A3D62] to-blue-900 text-white py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=2000&q=80"
            alt="Background pattern"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              NEWS & UPDATES
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 mb-8 leading-relaxed">
              Latest global education insights, university announcements, and study abroad guidance
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search news articles..."
                  className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
                <svg
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="news-section" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <CategoryFilter 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />

          {/* Featured News */}
          <div className="mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              Featured News
            </h2>
            <div className="max-w-4xl mx-auto">
              <NewsCard news={featuredNews} featured={true} />
            </div>
          </div>

          {/* Latest News Grid */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Latest Updates
              </h2>
              <div className="text-sm text-gray-600">
                Showing {searchedNews.length} of {regularNews.length} articles
              </div>
            </div>

            {searchedNews.length > 0 ? (
              <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                {searchedNews.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No news found</h3>
                <p className="text-gray-500 mb-4">Try a different search or category filter</p>
                <button
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-lg transition-all duration-300"
                >
                  View All News
                </button>
              </div>
            )}
          </div>

          {/* Newsletter Subscription */}
          <div className="mt-16 lg:mt-20 bg-gradient-to-r from-[#0A3D62]/5 to-blue-900/5 rounded-2xl p-8 sm:p-10">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Stay Updated
              </h3>
              <p className="text-gray-700 mb-6">
                Subscribe to our newsletter and receive the latest study abroad news directly in your inbox
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0A3D62] focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-3">
                No spam. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed Subscribe Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 sm:hidden">
        <Link
          href="/newsletter"
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </Link>
      </div>
    </main>
  );
};

export default NewsPage;
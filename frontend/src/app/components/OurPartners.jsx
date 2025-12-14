"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const OurPartners = ({ showTitle = true, fullPage = false }) => {
  const [activeCountry, setActiveCountry] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  const universities = [
    // Malaysia Universities
    {
      id: 1,
      name: "University of Malaya",
      country: "Malaysia",
      description: "Malaysia's premier research university and oldest higher education institution.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
      ranking: "QS World Rank: 70",
      programs: ["Engineering", "Medicine", "Business", "Law"]
    },
    // {
    //   id: 2,
    //   name: "Universiti Putra Malaysia",
    //   country: "Malaysia",
    //   description: "Leading agricultural and forestry university with strong research programs.",
    //   image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 123",
    //   programs: ["Agriculture", "Environmental Science", "Engineering"]
    // },
    // {
    //   id: 3,
    //   name: "Universiti Kebangsaan Malaysia",
    //   country: "Malaysia",
    //   description: "Renowned for social sciences, humanities, and cultural studies.",
    //   image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 129",
    //   programs: ["Social Sciences", "Humanities", "Education"]
    // },
    // {
    //   id: 4,
    //   name: "Universiti Teknologi Malaysia",
    //   country: "Malaysia",
    //   description: "Malaysia's premier engineering and technology university.",
    //   image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 188",
    //   programs: ["Engineering", "Computer Science", "Architecture"]
    // },
    // {
    //   id: 5,
    //   name: "Universiti Sains Malaysia",
    //   country: "Malaysia",
    //   description: "Apex university for science, technology, and research.",
    //   image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 137",
    //   programs: ["Science", "Technology", "Medicine"]
    // },
    // United Kingdom Universities
    {
      id: 6,
      name: "University of Cambridge",
      country: "United Kingdom",
      description: "World-renowned institution with 800 years of academic excellence.",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80",
      ranking: "QS World Rank: 2",
      programs: ["All Disciplines", "Research Intensive"]
    },
    // {
    //   id: 7,
    //   name: "University of Oxford",
    //   country: "United Kingdom",
    //   description: "Oldest English-speaking university with global academic prestige.",
    //   image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 3",
    //   programs: ["Humanities", "Sciences", "Business"]
    // },
    // {
    //   id: 8,
    //   name: "Imperial College London",
    //   country: "United Kingdom",
    //   description: "World-leading institution specializing in science, engineering, medicine, and business.",
    //   image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 6",
    //   programs: ["Engineering", "Medicine", "Business"]
    // },
    // {
    //   id: 9,
    //   name: "University College London",
    //   country: "United Kingdom",
    //   description: "London's leading multidisciplinary university with global impact.",
    //   image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 8",
    //   programs: ["All Disciplines", "Research Focus"]
    // },
    // {
    //   id: 10,
    //   name: "University of Edinburgh",
    //   country: "United Kingdom",
    //   description: "Scotland's leading research university with international reputation.",
    //   image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 15",
    //   programs: ["Medicine", "Law", "Informatics"]
    // },
    // {
    //   id: 11,
    //   name: "King's College London",
    //   country: "United Kingdom",
    //   description: "One of the world's leading research and teaching universities.",
    //   image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 40",
    //   programs: ["Health Sciences", "Law", "Social Sciences"]
    // },
    // {
    //   id: 12,
    //   name: "University of Manchester",
    //   country: "United Kingdom",
    //   description: "Red brick university with pioneering research and innovation.",
    //   image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80",
    //   ranking: "QS World Rank: 32",
    //   programs: ["Engineering", "Business", "Life Sciences"]
    // }
  ];

  const filteredUniversities = activeCountry === "all" 
    ? universities 
    : universities.filter(uni => uni.country === activeCountry);

  const countryCounts = {
    all: universities.length,
    Malaysia: universities.filter(uni => uni.country === "Malaysia").length,
    "United Kingdom": universities.filter(uni => uni.country === "United Kingdom").length
  };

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

    const section = document.getElementById("partners-section");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section 
      id="partners-section"
      className={`py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50 ${fullPage ? 'min-h-screen' : ''}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        {showTitle && (
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              OUR PARTNER UNIVERSITIES
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              Trusted global institutions we collaborate with to provide world-class education opportunities
            </p>
            
            {/* Statistics */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#0A3D62]">{universities.length}+</div>
                <div className="text-gray-600">Partner Universities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#0A3D62]">15+</div>
                <div className="text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#0A3D62]">1000+</div>
                <div className="text-gray-600">Students Placed</div>
              </div>
            </div>
          </div>
        )}

        {/* Country Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 lg:mb-12">
          <button
            onClick={() => setActiveCountry("all")}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
              activeCountry === "all"
                ? "bg-[#0A3D62] text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-[#0A3D62] hover:bg-gray-50"
            }`}
          >
            All Universities ({countryCounts.all})
          </button>
          <button
            onClick={() => setActiveCountry("Malaysia")}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
              activeCountry === "Malaysia"
                ? "bg-[#0A3D62] text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-[#0A3D62] hover:bg-gray-50"
            }`}
          >
            Malaysia ({countryCounts.Malaysia})
          </button>
          <button
            onClick={() => setActiveCountry("United Kingdom")}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
              activeCountry === "United Kingdom"
                ? "bg-[#0A3D62] text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:border-[#0A3D62] hover:bg-gray-50"
            }`}
          >
            United Kingdom ({countryCounts["United Kingdom"]})
          </button>
        </div>

        {/* Universities Grid */}
        <div 
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {filteredUniversities.map((university) => (
            <div
              key={university.id}
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#0A3D62] hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* University Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <Image
                  src={university.image}
                  alt={university.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Country Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                    university.country === "Malaysia"
                      ? "bg-green-500/90 text-white"
                      : "bg-blue-500/90 text-white"
                  }`}>
                    {university.country}
                  </span>
                </div>
              </div>

              {/* University Content */}
              <div className="p-5 sm:p-6">
                {/* University Name */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0A3D62] transition-colors duration-300">
                  {university.name}
                </h3>

                {/* Ranking */}
                <p className="text-sm text-gray-600 mb-3">
                  {university.ranking}
                </p>

                {/* Description */}
                <p className="text-gray-700 text-sm sm:text-base mb-4">
                  {university.description}
                </p>

                {/* Popular Programs */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Popular Programs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {university.programs.slice(0, 3).map((program, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md hover:bg-[#0A3D62] hover:text-white transition-colors duration-200"
                      >
                        {program}
                      </span>
                    ))}
                    {university.programs.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                        +{university.programs.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-5 py-2.5 bg-gradient-to-r from-gray-100 to-gray-50 hover:from-[#0A3D62]/10 hover:to-blue-900/5 text-gray-700 hover:text-[#0A3D62] font-medium rounded-lg border border-gray-200 hover:border-[#0A3D62]/30 transition-all duration-300 group-hover:scale-[1.02]">
                  View Programs
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredUniversities.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No universities found</h3>
            <p className="text-gray-500">Try selecting a different country filter</p>
          </div>
        )}

        {/* View All Button (for home page) */}
        {!fullPage && (
          <div className="text-center mt-12 lg:mt-16">
            <a
              href="/partners"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
            >
              View All Partner Universities
              <svg
                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        )}

        {/* Trust Badges */}
        <div className="mt-16 lg:mt-20 pt-10 border-t border-gray-200">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Official Partnerships & Accreditations</h3>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-sm text-gray-700">Verified Partnerships</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm text-gray-700">Official Representatives</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-sm text-gray-700">Fast-track Applications</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;
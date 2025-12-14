"use client";

import { useState } from "react";
import Image from "next/image";

const OurServices = ({ showTitle = true }) => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: "Free Consultation",
      description: "Begin your journey with a complimentary one-on-one session to assess your academic profile, discuss goals, and create a personalized roadmap for your international education path.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: "from-cyan-500 to-blue-500"
    },
    {
      id: 2,
      title: "Global Network of Institutions",
      description: "Access our extensive partnerships with 200+ universities worldwide, including top-ranked institutions in the US, UK, Canada, Australia, and Europe.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: 3,
      title: "University & Course Selection",
      description: "Expert guidance in selecting the perfect university and program based on your academic background, career aspirations, budget, and personal preferences.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 4,
      title: "Visa Guidance",
      description: "Comprehensive visa application support including document preparation, interview coaching, and submission assistance with a 98% success rate.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 5,
      title: "Personalized Counseling",
      description: "One-on-one mentoring throughout your application process with dedicated education counselors who provide continuous support and feedback.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: "from-pink-500 to-rose-500"
    },
    {
      id: 6,
      title: "Pre-departure Support",
      description: "Complete assistance with accommodation, travel arrangements, insurance, and cultural orientation to ensure a smooth transition to your new country.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
      color: "from-rose-500 to-orange-500"
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        {showTitle && (
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              OUR SERVICES
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive support for every step of your international education journey
            </p>
          </div>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column: Services List */}
          <div className="space-y-3">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                onMouseEnter={() => setActiveService(index)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl transition-all duration-300 transform hover:-translate-y-1 ${
                  activeService === index
                    ? "bg-gradient-to-r from-[#0A3D62]/10 to-blue-900/5 border-l-4 border-[#0A3D62] shadow-lg shadow-blue-900/10"
                    : "bg-white border border-gray-200 hover:border-[#0A3D62]/30 hover:shadow-md"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className={`font-semibold text-base sm:text-lg ${
                      activeService === index ? "text-[#0A3D62]" : "text-gray-800"
                    }`}>
                      {service.title}
                    </h3>
                    <p className={`text-xs sm:text-sm mt-1 ${
                      activeService === index ? "text-gray-700" : "text-gray-600"
                    }`}>
                      {activeService === index ? "Click for details →" : "Learn more"}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Center Column: Advisor Image */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-full rounded-2xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80"
              alt="Education consultant advising students"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 33vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-5 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="font-bold text-gray-900 text-lg sm:text-xl mb-2">
                  Expert Guidance
                </h4>
                <p className="text-gray-700 text-sm sm:text-base">
                  Our experienced consultants provide personalized attention to ensure your success
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Service Details */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-lg shadow-blue-900/5">
            <div className="space-y-6">
              {/* Service Icon & Title */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${services[activeService].color} flex items-center justify-center`}>
                  <div className="text-white scale-125">
                    {services[activeService].icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {services[activeService].title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                    <span className="text-sm text-gray-600">Active Service</span>
                  </div>
                </div>
              </div>

              {/* Service Description */}
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                  {services[activeService].description}
                </p>
                
                {/* Key Features */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900">What's Included:</h4>
                  <ul className="space-y-2">
                    {activeService === 0 && (
                      <>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">30-minute initial assessment</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">Profile evaluation report</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">Preliminary university shortlist</span>
                        </li>
                      </>
                    )}
                    {activeService === 1 && (
                      <>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">Direct partnerships with universities</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">Priority application processing</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">Scholarship opportunities</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-6">
                <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg">
                  Learn More About {services[activeService].title}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View - Stacked Layout */}
        <div className="lg:hidden mt-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-lg">
            <div className="space-y-6">
              {/* Service Icon & Title */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${services[activeService].color} flex items-center justify-center`}>
                  <div className="text-white scale-125">
                    {services[activeService].icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {services[activeService].title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                    <span className="text-sm text-gray-600">Currently Selected</span>
                  </div>
                </div>
              </div>

              {/* Service Description */}
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {services[activeService].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServices;
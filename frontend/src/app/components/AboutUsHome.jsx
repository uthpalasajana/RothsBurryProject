"use client";
import aboutus2 from "../../../public/webdevelopment1.avif";

import Link from "next/link";
import Image from "next/image";

const AboutUsSection = () => {
  const features = [
    {
      id: 1,
      title: "Career Counseling",
      description: "Personalized guidance to match your academic goals with career aspirations. We help you choose the right field and institution.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      color: "from-cyan-500 to-blue-500"
    },
    {
      id: 2,
      title: "University Placement",
      description: "Expert assistance in selecting and applying to top universities worldwide that match your profile and budget.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: 3,
      title: "Visa & Documentation Support",
      description: "Comprehensive support for visa applications, documentation, and pre-departure preparations for a smooth transition.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12 lg:mb-16">
          {/* Left Column: Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Who We Are
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
              We are a dedicated team of international education experts committed to 
              transforming students&apos; dreams of studying abroad into reality.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With years of experience and a proven track record, we guide students through every 
              step of their international education journey - from initial consultation to 
              successful admission and beyond.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#0A3D62]">15+</div>
                <div className="text-gray-600 text-sm">Years Experience</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#0A3D62]">5,000+</div>
                <div className="text-gray-600 text-sm">Students Helped</div>
              </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative h-[300px] sm:h-[350px] md:h-[400px] rounded-2xl overflow-hidden group">
            <Image
              src={aboutus2}
              alt="International students studying together"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-sm bg-[#0A3D62]/80 backdrop-blur-sm px-3 py-1 rounded-lg">
                Global Education Experts
              </span>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:border-[#0A3D62] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link   
            href="/aboutus"
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
          >
            Learn More About Us
            <svg
              className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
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
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
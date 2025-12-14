import Image from "next/image";
import AboutUsSection from "../components/AboutUsHome";
import aboutus1 from "../../../public/webdevelopment1.avif";

export default function AboutPage() {
  const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "5,000+", label: "Students Helped" },
    { value: "200+", label: "Partner Universities" },
    { value: "98%", label: "Success Rate" }
  ];

  const whyChooseUs = [
    "Personalized 1-on-1 counseling sessions",
    "Extensive network of top universities worldwide",
    "End-to-end support from application to arrival",
    "Visa assistance with 95% success rate",
    "Post-arrival support and accommodation help",
    "Scholarship and financial aid guidance",
    "Regular workshops and webinars",
    "Alumni network for peer support"
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      experience: "20+ years in international education",
      description: "Former admissions officer at top UK universities"
    },
    {
      name: "David Chen",
      role: "Head of Admissions",
      experience: "15+ years in university placements",
      description: "Specialized in US and Canadian universities"
    },
    {
      name: "Priya Sharma",
      role: "Visa & Documentation Expert",
      experience: "12+ years in visa processing",
      description: "Former consulate staff member"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0A3D62] to-blue-900">
        <div className="absolute inset-0">
          <Image
            src={aboutus1}
            alt="Students studying abroad"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Your Bridge to Global Education
            </h1>
            <p className="text-xl sm:text-2xl text-gray-100 mb-8 leading-relaxed">
              We&apos;ve been transforming dreams into international education 
              success stories since 2008. Trusted by students and parents worldwide.
            </p>
          </div>
        </div>
      </div>

      {/* Reusable AboutUsSection */}
      <AboutUsSection />

      {/* Stats Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-center hover:border-[#0A3D62] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A3D62] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-700 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Mission */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 hover:border-[#0A3D62] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                To democratize access to quality international education by providing 
                expert guidance, transparent processes, and personalized support to 
                every student, regardless of their background.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We believe that studying abroad should be an accessible, 
                life-changing experience for every deserving student.
              </p>
            </div>

            {/* Vision */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 hover:border-[#0A3D62] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Our Vision
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                To become the most trusted global education partner, recognized for 
                transforming lives through education and creating a world where 
                international learning opportunities are within everyone&apos;s reach.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We envision a future where geographical boundaries don&apos;t limit 
                educational aspirations and career opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Why Students & Parents Choose Us
              </h2>
              <p className="text-lg sm:text-xl text-gray-700">
                Our commitment to excellence sets us apart in international education consulting
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto">
              Our team consists of former university admissions officers, visa experts, 
              and education consultants with decades of combined experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:border-[#0A3D62] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-2">
                  {member.name}
                </h3>
                <p className="text-[#0A3D62] font-medium text-center mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-center text-sm mb-2">
                  {member.experience}
                </p>
                <p className="text-gray-700 text-center">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#0A3D62] to-blue-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your International Education Journey?
            </h2>
            <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Schedule a free consultation with our experts and take the first step 
              towards your dream education abroad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-100 text-[#0A3D62] font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
              >
                Book Free Consultation
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="/courses"
                className="group inline-flex items-center justify-center px-8 py-4 bg-transparent hover:bg-white/10 text-white font-semibold rounded-xl border-2 border-white hover:border-white transition-all duration-300 transform hover:-translate-y-1"
              >
                Explore Programs
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
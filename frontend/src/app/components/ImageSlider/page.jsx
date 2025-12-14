"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import webdevelopment1 from "../../../../public/webdevelopment1.avif";

const ImageSlider = ({ slides = [] }) => {
  // Default slides if none provided
  const defaultSlides = [
    {
      id: 1,
      title: "Master Web Development",
      description: "Learn modern frameworks and build real-world projects",
      image: webdevelopment1,
      cta: "Start Learning"
    },
    {
      id: 2,
      title: "Data Science Fundamentals",
      description: "From Python basics to advanced machine learning",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      cta: "View Course"
    },
    {
      id: 3,
      title: "UI/UX Design Principles",
      description: "Create beautiful, user-friendly interfaces",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
      cta: "Explore Design"
    },
    {
      id: 4,
      title: "Business Analytics",
      description: "Make data-driven decisions for your business",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      cta: "Learn More"
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const slidesToShow = slides.length > 0 ? slides : defaultSlides;

  // Minimum swipe distance
  const minSwipeDistance = 50;

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentSlide]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slidesToShow.length - 1 ? 0 : prev + 1));
  }, [slidesToShow.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slidesToShow.length - 1 : prev - 1));
  }, [slidesToShow.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    // Pause auto-play temporarily when manually navigating
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Touch/swipe handlers
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-full max-w-100% mx-auto px-1 sm:px-1 lg:px-1 py-1 lg:py-1">
      {/* Main Slider Container */}
      <div 
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/30 to-blue-800/20 border border-blue-700/30"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Slides Container */}
        <div className="relative h-[700px] sm:h-[700px] md:h-[700px]">
          {slidesToShow.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-full"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <div className="relative w-full h-full">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
                    priority={index === 0}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0A3D62]/80 via-[#0A3D62]/60 to-transparent" />
                </div>
              </div>

              {/* Slide Content */}
              <div className="relative h-full flex items-center px-6 sm:px-8 lg:px-12">
                <div className="max-w-2xl space-y-4 sm:space-y-6 text-white">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-lg sm:text-xl text-gray-200 max-w-xl">
                    {slide.description}
                  </p>
                  <button className="group mt-4 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg">
                    <span className="flex items-center">
                      {slide.cta}
                      <svg
                        className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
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
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-900/80 hover:bg-blue-800/90 backdrop-blur-sm border border-blue-700/50 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 hover:shadow-lg z-10"
          aria-label="Previous slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-900/80 hover:bg-blue-800/90 backdrop-blur-sm border border-blue-700/50 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 hover:shadow-lg z-10"
          aria-label="Next slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
          {slidesToShow.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                index === currentSlide
                  ? "bg-gradient-to-r from-cyan-400 to-blue-400 scale-125"
                  : "bg-blue-700/60 hover:bg-blue-500/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play Indicator */}
        <div className="absolute top-4 right-4 hidden sm:flex items-center space-x-2 bg-blue-900/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-blue-700/30">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 animate-pulse" />
          <span className="text-xs text-gray-300">
            Auto-play {isAutoPlaying ? "On" : "Paused"}
          </span>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {slidesToShow.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
              index === currentSlide
                ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-cyan-500/30"
                : "text-gray-400 hover:text-white hover:bg-blue-900/30"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Custom Animation Styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.7s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ImageSlider;
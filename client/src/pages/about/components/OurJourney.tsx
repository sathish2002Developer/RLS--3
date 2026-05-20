
import { useState, useEffect, useRef } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function OurJourney() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const journeyImages = [
    {
      url: "https://refexlifesciences.com/uploads/images/journey-1761317205347-105790061.jpg",
      alt: "Refex Life Sciences Journey - Our Growth Story"
    },
    {
      url: "https://refexlifesciences.com/uploads/images/journey-1761317205345-63812788.jpg",
      alt: "Refex Life Sciences Journey - Our Milestones"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % journeyImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + journeyImages.length) % journeyImages.length);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <BubbleBackground count={14} minRadius={18} maxRadius={70} opacity={0.11} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(123,191,69,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Our Story</span>
            <span className="w-8 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-4 uppercase tracking-wide">
            Our Journey
          </h2>
          <p className="text-[#1a2b4a]/55 max-w-3xl mx-auto text-base leading-relaxed">
            From humble beginnings to becoming a leading pharmaceutical platform, explore the milestones that shaped Refex Life Sciences.
          </p>
        </div>

        {/* Carousel */}
        <div className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="relative overflow-hidden rounded-lg shadow-xl border border-gray-100">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {journeyImages.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="relative w-full h-[500px] md:h-[600px]">
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-contain bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#e6692c] hover:bg-[#cf5a22] rounded-lg shadow-lg flex items-center justify-center text-white transition-all duration-300 cursor-pointer z-10 hover:scale-110"
            aria-label="Previous slide"
          >
            <i className="ri-arrow-left-s-line text-2xl"></i>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#e6692c] hover:bg-[#cf5a22] rounded-lg shadow-lg flex items-center justify-center text-white transition-all duration-300 cursor-pointer z-10 hover:scale-110"
            aria-label="Next slide"
          >
            <i className="ri-arrow-right-s-line text-2xl"></i>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {journeyImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === index ? 'bg-[#e6692c] w-10' : 'bg-[#1a2b4a]/20 w-2.5 hover:bg-[#1a2b4a]/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

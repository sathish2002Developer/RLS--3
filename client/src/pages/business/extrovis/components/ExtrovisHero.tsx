
import { Link } from 'react-router-dom';

export default function ExtrovisHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#f8f9fa]">
      {/* Geometric Background Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full">
        <svg className="absolute top-0 right-0 w-full h-full opacity-10" viewBox="0 0 400 800" fill="none">
          <path d="M100 0L400 0L400 200L200 200Z" fill="#1a2b4a"/>
          <path d="M200 200L400 200L400 400L300 400Z" fill="#1a2b4a"/>
          <path d="M150 400L400 400L400 600L250 600Z" fill="#1a2b4a"/>
        </svg>
      </div>

      {/* Hero Image */}
      <div className="absolute top-20 right-0 w-[55%] h-[80%]">
        <img 
          src="https://www.extrovis.com/images/home/hero/hero-1.png"
          alt="Extrovis Scientists"
          className="w-full h-full object-contain object-right"
        />
      </div>

      {/* Decorative Trapezoids */}
      <div className="absolute bottom-32 left-1/4 flex gap-2">
        <div className="w-3 h-3 bg-[#ee6a31] transform rotate-45"></div>
        <div className="w-3 h-3 bg-[#ee6a31] transform rotate-45"></div>
        <div className="w-3 h-3 bg-[#ee6a31] transform rotate-45"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-40 w-full">
        <div className="max-w-xl">
          {/* Main Title */}
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a2b4a] leading-tight mb-6 uppercase tracking-wide"
            data-aos="fade-up"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Advancing the<br />
            Future of Specialty<br />
            Medicine
          </h1>

          {/* Description */}
          <p 
            className="text-gray-600 text-base leading-relaxed mb-8 max-w-md"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            We partner with the world's leading pharmaceutical companies to develop and manufacture complex therapeutics that improve patient outcomes worldwide.
          </p>

          {/* CTA Button */}
          <a 
            href="#overview"
            className="inline-flex items-center gap-3 text-[#ee6a31] font-semibold text-sm uppercase tracking-wider hover:gap-5 transition-all duration-300 cursor-pointer group"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <span>Dedicated to Better</span>
            <i className="ri-arrow-right-line text-lg"></i>
          </a>
        </div>
      </div>

      {/* Bottom Geometric Shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-24" viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
          <path d="M0 100L1440 100L1440 0L0 50Z" fill="#1a2b4a"/>
        </svg>
      </div>
    </section>
  );
}

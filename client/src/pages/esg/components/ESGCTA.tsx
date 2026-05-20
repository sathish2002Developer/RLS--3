
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function ESGCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: 'ri-earth-line', value: '2030', label: 'Net Zero Target', color: '#e6692c' },
    { icon: 'ri-recycle-line', value: '95%', label: 'Water Recycled', color: '#7bbf45' },
    { icon: 'ri-heart-line', value: '50K+', label: 'Lives Impacted', color: '#e6692c' },
    { icon: 'ri-award-line', value: '100%', label: 'Compliance Rate', color: '#7bbf45' }
  ];

  const certifications = [
    { icon: 'ri-shield-check-line', label: 'ISO 14001' },
    { icon: 'ri-leaf-line', label: 'Green Certified' },
    { icon: 'ri-global-line', label: 'UN Global Compact' },
    { icon: 'ri-award-line', label: 'EcoVadis Gold' }
  ];

  return (
    <section ref={sectionRef} className="relative py-24 bg-gradient-to-br from-white via-[#fff7f3] to-[#f9fdf5] overflow-hidden">
      <BubbleBackground
        count={16}
        colors={['rgba(238,106,49,', 'rgba(123,191,69,', 'rgba(26,43,74,']}
        opacity={0.12}
      />

      {/* Decorative accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(#1a2b4a 1px, transparent 1px), linear-gradient(90deg, #1a2b4a 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#e6692c]/5 transform -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#7bbf45]/5 transform translate-x-1/3 translate-y-1/3 rotate-45 rounded-full blur-2xl"></div>
        <div className="absolute top-20 right-20 w-32 h-32 border border-[#e6692c]/15 rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-[#7bbf45]/15 rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e6692c]/10 rounded-full mb-6">
              <div className="w-2 h-2 bg-[#e6692c] rounded-full"></div>
              <span className="text-[#e6692c] text-sm font-semibold uppercase tracking-wider">Partner With Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-6 leading-tight">
              Join Us in Building a <span className="text-[#e6692c]">Sustainable Future</span>
            </h2>

            <p className="text-lg text-[#1a2b4a]/70 mb-10 leading-relaxed">
              Partner with Refex Life Sciences and be part of our journey towards creating
              a healthier planet and society through responsible pharmaceutical manufacturing.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/"
                className="group px-8 py-4 bg-[#e6692c] text-white font-semibold hover:bg-[#cf5a22] transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-2 rounded-md"
              >
                Contact Us
                <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-[#1a2b4a] text-[#1a2b4a] font-semibold hover:bg-[#1a2b4a] hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                Learn More About Us
              </Link>
            </div>
          </div>

          {/* Right — Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl border border-gray-100 p-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: isVisible ? `${200 + index * 100}ms` : '0ms' }}
              >
                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-0 h-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    borderTop: `40px solid ${stat.color}`,
                    borderLeft: '40px solid transparent',
                    borderRadius: '0 8px 0 0'
                  }}
                ></div>

                <div
                  className="w-12 h-12 flex items-center justify-center mb-4 rounded-lg transition-colors duration-300"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <i className={`${stat.icon} text-xl`} style={{ color: stat.color }}></i>
                </div>

                <div className="text-3xl font-bold text-[#1a2b4a] mb-1">{stat.value}</div>
                <div className="text-[#1a2b4a]/60 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Certifications */}
        <div className={`mt-20 pt-12 border-t border-[#1a2b4a]/10 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-center text-[#1a2b4a]/50 text-sm uppercase tracking-widest mb-8">Our Certifications</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="text-center group cursor-default"
                style={{ transitionDelay: isVisible ? `${600 + index * 100}ms` : '0ms' }}
              >
                <div className="w-16 h-16 mx-auto border-2 border-[#e6692c]/30 group-hover:border-[#e6692c] flex items-center justify-center mb-3 rounded-lg transition-colors duration-300">
                  <i className={`${cert.icon} text-2xl text-[#e6692c]`}></i>
                </div>
                <span className="text-[#1a2b4a]/60 text-sm font-medium">{cert.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


import { useEffect, useRef, useState } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function ESGCommitment() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      icon: 'ri-leaf-line',
      title: 'Environmental',
      subtitle: 'Planet First',
      color: '#7bbf45',
      items: [
        'Carbon footprint reduction initiatives',
        'Sustainable manufacturing processes',
        'Waste management & recycling programs',
        'Water conservation measures',
        'Renewable energy adoption'
      ]
    },
    {
      icon: 'ri-group-line',
      title: 'Social',
      subtitle: 'People Matter',
      color: '#e6692c',
      items: [
        'Employee health & safety programs',
        'Diversity & inclusion initiatives',
        'Community development projects',
        'Fair labor practices',
        'Education & skill development'
      ]
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Governance',
      subtitle: 'Integrity Always',
      color: '#1a2b4a',
      items: [
        'Ethical business practices',
        'Transparent reporting',
        'Board diversity & independence',
        'Risk management framework',
        'Regulatory compliance'
      ]
    }
  ];

  const stats = [
    { value: '100%', label: 'Renewable Energy Goal', color: '#e6692c' },
    { value: '50K+', label: 'Lives Impacted', color: '#7bbf45' },
    { value: '60%', label: 'Waste Reduction', color: '#e6692c' },
    { value: '95%', label: 'Water Recycling', color: '#7bbf45' }
  ];

  return (
    <section ref={sectionRef} id="commitment" className="relative py-24 bg-gradient-to-br from-[#fafafa] via-white to-[#f9fdf5] overflow-hidden">
      <BubbleBackground
        count={16}
        colors={['rgba(238,106,49,', 'rgba(123,191,69,', 'rgba(26,43,74,']}
        opacity={0.11}
      />

      {/* Decorative accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(#1a2b4a 1px, transparent 1px), linear-gradient(90deg, #1a2b4a 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}></div>
        <div className="absolute top-20 right-20 w-40 h-40 border border-[#e6692c]/10 rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 border border-[#7bbf45]/15 rotate-12"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-[#e6692c]/5 rotate-45"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e6692c]/10 rounded-full mb-6">
            <div className="w-2 h-2 bg-[#e6692c] rounded-full"></div>
            <span className="text-[#e6692c] text-sm font-semibold uppercase tracking-wider">Our ESG Framework</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-6">
            Three Pillars of <span className="text-[#e6692c]">Responsibility</span>
          </h2>
          <p className="text-lg text-[#1a2b4a]/70 max-w-3xl mx-auto">
            Our comprehensive ESG strategy is built on three interconnected pillars that guide
            our commitment to sustainable and responsible business practices.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : '0ms' }}
            >
              {/* Top color bar */}
              <div className="h-1.5 w-full" style={{ backgroundColor: pillar.color }}></div>

              {/* Diagonal accent */}
              <div
                className="absolute top-0 right-0 w-28 h-28 transform translate-x-14 -translate-y-14 rotate-45 group-hover:scale-150 transition-transform duration-500 opacity-10"
                style={{ backgroundColor: pillar.color }}
              ></div>

              <div className="relative p-8">
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6 rounded-lg transition-colors duration-300"
                  style={{ backgroundColor: pillar.color }}
                >
                  <i className={`${pillar.icon} text-3xl text-white`}></i>
                </div>

                <div className="mb-6">
                  <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: pillar.color }}>{pillar.subtitle}</span>
                  <h3 className="text-2xl font-bold text-[#1a2b4a] mt-1">{pillar.title}</h3>
                </div>

                <ul className="space-y-3">
                  {pillar.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[#1a2b4a]/70">
                      <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line" style={{ color: pillar.color }}></i>
                      </div>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom border on hover */}
                <div
                  className="absolute bottom-0 left-0 w-0 h-1 group-hover:w-full transition-all duration-500"
                  style={{ backgroundColor: pillar.color }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center bg-white rounded-xl shadow-sm p-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${600 + index * 100}ms` : '0ms' }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-[#1a2b4a]/60 text-sm uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

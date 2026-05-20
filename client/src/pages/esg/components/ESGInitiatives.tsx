
import { useState, useEffect, useRef } from 'react';

export default function ESGInitiatives() {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const initiatives = [
    {
      image: 'https://readdy.ai/api/search-image?query=Solar%20panels%20on%20pharmaceutical%20factory%20roof%20renewable%20energy%20green%20manufacturing%20sustainable%20industry%20clean%20technology%20modern%20facility%20blue%20sky&width=700&height=450&seq=esg-init-new-1&orientation=landscape',
      title: 'Renewable Energy Transition',
      category: 'Environmental',
      description: 'We are transitioning to 100% renewable energy sources across all our manufacturing facilities by 2030. Our commitment includes solar installations, wind energy partnerships, and energy-efficient equipment upgrades.',
      stats: '40% reduction in carbon emissions',
      icon: 'ri-sun-line'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=Water%20treatment%20plant%20industrial%20water%20recycling%20system%20clean%20water%20conservation%20sustainable%20manufacturing%20eco%20friendly%20technology%20modern%20pipes&width=700&height=450&seq=esg-init-new-2&orientation=landscape',
      title: 'Zero Liquid Discharge',
      category: 'Environmental',
      description: 'Our advanced water treatment systems ensure zero liquid discharge, recycling 95% of water used in operations. This initiative significantly reduces our environmental footprint and conserves precious water resources.',
      stats: '95% water recycling rate',
      icon: 'ri-drop-line'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=Community%20healthcare%20program%20medical%20camp%20rural%20area%20doctors%20helping%20patients%20pharmaceutical%20company%20CSR%20social%20responsibility%20outdoor%20tent&width=700&height=450&seq=esg-init-new-3&orientation=landscape',
      title: 'Community Health Programs',
      category: 'Social',
      description: 'Free health camps and medical assistance programs reaching over 50,000 beneficiaries annually. We believe in giving back to communities and improving healthcare access for underserved populations.',
      stats: '50,000+ lives impacted',
      icon: 'ri-heart-pulse-line'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=Green%20chemistry%20laboratory%20sustainable%20pharmaceutical%20research%20eco%20friendly%20drug%20development%20scientists%20working%20modern%20lab%20equipment%20beakers&width=700&height=450&seq=esg-init-new-4&orientation=landscape',
      title: 'Green Chemistry Innovation',
      category: 'Environmental',
      description: 'Developing environmentally friendly synthesis routes that minimize hazardous waste and energy consumption. Our R&D teams are pioneering sustainable manufacturing processes for the pharmaceutical industry.',
      stats: '60% waste reduction',
      icon: 'ri-flask-line'
    }
  ];

  return (
    <section ref={sectionRef} id="initiatives" className="relative py-24 bg-white overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(#1a2b4a 1px, transparent 1px), linear-gradient(90deg, #1a2b4a 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
        <div className="absolute top-20 right-10 w-40 h-40 border border-[#1a2b4a]/5 rotate-45"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 border border-[#ee6a31]/10 rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#ee6a31]/10 rounded-full mb-6">
            <div className="w-2 h-2 bg-[#ee6a31] rounded-full"></div>
            <span className="text-[#ee6a31] text-sm font-semibold uppercase tracking-wider">Making a Difference</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-6">
            Our Key <span className="text-[#ee6a31]">Initiatives</span>
          </h2>
          <p className="text-lg text-[#1a2b4a]/70 max-w-3xl mx-auto">
            Discover how we are actively working towards a more sustainable and responsible future 
            through our various ESG initiatives.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className={`flex justify-center mb-12 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="inline-flex bg-[#f8f9fa] p-1 rounded-full">
            {initiatives.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  activeTab === index 
                    ? 'bg-[#ee6a31] text-white' 
                    : 'text-[#1a2b4a]/60 hover:text-[#1a2b4a]'
                }`}
              >
                Initiative {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Initiative */}
        <div className={`grid lg:grid-cols-2 gap-12 items-center mb-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src={initiatives[activeTab].image}
                alt={initiatives[activeTab].title}
                className="w-full h-[450px] object-cover transition-all duration-500"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/40 via-transparent to-transparent"></div>
            </div>
            {/* Orange accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#ee6a31]"></div>
            <div className="absolute -top-4 -left-4 w-20 h-20 border-4 border-[#1a2b4a]"></div>
            
            {/* Category badge */}
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-sm">
              <span className="text-[#ee6a31] text-sm font-semibold uppercase tracking-wider">{initiatives[activeTab].category}</span>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="w-16 h-16 bg-[#1a2b4a] flex items-center justify-center mb-6">
              <i className={`${initiatives[activeTab].icon} text-3xl text-white`}></i>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-4">
              {initiatives[activeTab].title}
            </h3>
            
            <p className="text-[#1a2b4a]/70 text-lg leading-relaxed mb-8">
              {initiatives[activeTab].description}
            </p>
            
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-[#ee6a31]/10 border-l-4 border-[#ee6a31]">
              <i className="ri-bar-chart-grouped-line text-2xl text-[#ee6a31]"></i>
              <div>
                <span className="text-[#1a2b4a]/60 text-sm uppercase tracking-wider block">Impact</span>
                <span className="text-[#1a2b4a] font-bold text-lg">{initiatives[activeTab].stats}</span>
              </div>
            </div>
          </div>
        </div>

        {/* All Initiatives Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((initiative, index) => (
            <div 
              key={index}
              onClick={() => setActiveTab(index)}
              className={`group relative p-6 border-2 transition-all duration-500 cursor-pointer ${
                activeTab === index 
                  ? 'border-[#ee6a31] bg-[#ee6a31]/5' 
                  : 'border-[#1a2b4a]/10 hover:border-[#ee6a31]/50'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : '0ms' }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 flex items-center justify-center mb-4 transition-colors duration-300 ${
                activeTab === index ? 'bg-[#ee6a31]' : 'bg-[#1a2b4a]'
              }`}>
                <i className={`${initiative.icon} text-xl text-white`}></i>
              </div>
              
              <h4 className="text-lg font-bold text-[#1a2b4a] mb-2 group-hover:text-[#ee6a31] transition-colors">
                {initiative.title}
              </h4>
              
              <span className="text-sm text-[#ee6a31] font-medium">{initiative.stats}</span>
              
              {/* Active indicator */}
              {activeTab === index && (
                <div className="absolute top-4 right-4 w-3 h-3 bg-[#ee6a31] rounded-full"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

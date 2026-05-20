
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function ESGHero() {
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

  return (
    <section ref={sectionRef} className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-[#fafafa] via-white to-[#fff7f3]">
      <BubbleBackground
        count={18}
        colors={['rgba(238,106,49,', 'rgba(123,191,69,', 'rgba(26,43,74,']}
        opacity={0.13}
      />

      {/* Geometric accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(#1a2b4a 1px, transparent 1px), linear-gradient(90deg, #1a2b4a 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
        <div className="absolute top-32 right-20 w-32 h-32 border border-[#e6692c]/20 rotate-45"></div>
        <div className="absolute top-48 right-32 w-20 h-20 bg-[#e6692c]/5 rotate-45"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 border border-[#7bbf45]/15 rotate-12"></div>
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#e6692c]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-[#7bbf45]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        {/* Breadcrumb */}
        <div className={`flex items-center gap-2 text-sm mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <Link to="/" className="text-[#1a2b4a]/60 hover:text-[#e6692c] transition-colors cursor-pointer">Home</Link>
          <span className="text-[#1a2b4a]/40">/</span>
          <span className="text-[#e6692c] font-medium">ESG</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-[#e6692c]/10 rounded-full mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              <div className="w-2 h-2 bg-[#e6692c] rounded-full"></div>
              <span className="text-[#e6692c] text-sm font-semibold uppercase tracking-wider">Environmental, Social &amp; Governance</span>
            </div>

            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a2b4a] mb-6 leading-[1.1] transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              Committed to a
              <span className="block text-[#e6692c]">Sustainable</span>
              Future
            </h1>

            <p className={`text-lg text-[#1a2b4a]/70 mb-10 leading-relaxed max-w-xl transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              At Refex Life Sciences, we integrate ESG principles into every aspect of our operations,
              driving positive impact for our planet, people, and stakeholders.
            </p>

            <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              <a
                href="#commitment"
                className="group px-8 py-4 bg-[#e6692c] text-white font-semibold hover:bg-[#cf5a22] transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-2 rounded-md"
              >
                Our Commitment
                <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
              </a>
              <a
                href="#initiatives"
                className="px-8 py-4 border-2 border-[#1a2b4a] text-[#1a2b4a] font-semibold hover:bg-[#1a2b4a] hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap rounded-md"
              >
                View Initiatives
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src="https://readdy.ai/api/search-image?query=Sustainable%20pharmaceutical%20manufacturing%20facility%20with%20green%20technology%20solar%20panels%20eco%20friendly%20building%20surrounded%20by%20lush%20greenery%20and%20clean%20environment%20modern%20architecture%20sustainability%20concept%20aerial%20view&width=700&height=500&seq=esg-hero-new-1&orientation=landscape"
                  alt="ESG Hero"
                  className="w-full h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1a2b4a]/20 via-transparent to-transparent"></div>
              </div>

              {/* Accent corners */}
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-[#e6692c] rounded-sm opacity-80"></div>
              <div className="absolute -top-4 -right-4 w-20 h-20 border-4 border-[#7bbf45] rounded-sm"></div>

              {/* Stats card */}
              <div className={`absolute -bottom-8 right-8 bg-white shadow-2xl p-6 rounded-lg transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#e6692c]">40%</div>
                    <div className="text-xs text-[#1a2b4a]/60 uppercase tracking-wider">Carbon Reduced</div>
                  </div>
                  <div className="w-px h-12 bg-[#1a2b4a]/10"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#7bbf45]">95%</div>
                    <div className="text-xs text-[#1a2b4a]/60 uppercase tracking-wider">Water Recycled</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

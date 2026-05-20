
import { useEffect, useRef, useState } from "react";
import BubbleBackground from "../../../components/feature/BubbleBackground";

export default function VisionMission() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f4faf0 0%, #fff7f3 100%)' }}>
      <BubbleBackground count={16} minRadius={18} maxRadius={75} opacity={0.12} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(230,105,44,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(230,105,44,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Our Approach</span>
            <span className="w-8 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] uppercase tracking-wide">
            Vision &amp; Mission
          </h2>
          <p className="text-[#1a2b4a]/55 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Leading with questions, delivering with data — our guiding principles shape every decision we make.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side — Image */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20laboratory%20scene%20with%20two%20female%20scientists%20in%20white%20lab%20coats%20and%20blue%20gloves%20working%20with%20test%20tubes%20and%20beakers%20in%20a%20modern%20clean%20laboratory%20environment%20with%20blue%20lighting%20and%20scientific%20equipment%20in%20the%20background%20high%20quality%20professional%20photography&width=600&height=450&seq=visionmission1&orientation=landscape"
                alt="Scientists working in laboratory"
                className="w-full h-[420px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/25 via-transparent to-transparent" />
            </div>
            {/* Floating accent cards */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-lg shadow-xl p-4 border-l-4 border-[#7bbf45]">
              <p className="text-2xl font-bold text-[#7bbf45]">500+</p>
              <p className="text-[#1a2b4a]/55 text-xs uppercase tracking-wider mt-0.5">Research Partners</p>
            </div>
            <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-xl p-4 border-l-4 border-[#e6692c]">
              <p className="text-2xl font-bold text-[#e6692c]">14K+</p>
              <p className="text-[#1a2b4a]/55 text-xs uppercase tracking-wider mt-0.5">Client Reviews</p>
            </div>
          </div>

          {/* Right Side — Cards */}
          <div className="space-y-6">
            {/* Our Mission */}
            <div className={`bg-white p-7 rounded-lg shadow-md border-l-4 border-[#e6692c] transition-all duration-700 delay-200 hover:shadow-lg hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-[#e6692c]/10 rounded-lg">
                  <i className="ri-focus-3-line text-lg text-[#e6692c]"></i>
                </div>
                <h3 className="text-lg font-bold text-[#1a2b4a] uppercase tracking-wide">Our Mission</h3>
              </div>
              <p className="text-[#1a2b4a]/65 text-sm leading-relaxed">
                To build a future-ready, quality-centric integrated pharmaceutical ecosystem delivering specialty products across diverse therapies that enhance the quality of life.
              </p>
            </div>

            {/* Our Vision */}
            <div className={`bg-white p-7 rounded-lg shadow-md border-l-4 border-[#7bbf45] transition-all duration-700 delay-300 hover:shadow-lg hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-[#7bbf45]/10 rounded-lg">
                  <i className="ri-eye-line text-lg text-[#7bbf45]"></i>
                </div>
                <h3 className="text-lg font-bold text-[#1a2b4a] uppercase tracking-wide">Our Vision</h3>
              </div>
              <p className="text-[#1a2b4a]/65 text-sm leading-relaxed">
                From Molecules into meaningful Innovations through Science, Collaboration, and Human-centered delivery.
              </p>
            </div>

            {/* Strategic Goal */}
            <div className={`bg-[#1a2b4a] p-7 rounded-lg shadow-md transition-all duration-700 delay-400 hover:shadow-lg hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg">
                  <i className="ri-rocket-line text-lg text-[#e6692c]"></i>
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wide">Strategic Goal</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                To drive sustainable growth through science-led innovation, technology-driven solutions, and trusted partnerships that ensure superior patient outcomes and reliable global manufacturing and supply chain excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

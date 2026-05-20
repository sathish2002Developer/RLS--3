import { useState, useEffect, useRef } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

const services = [
  {
    id: 1,
    title: 'Biomedical Research',
    description: 'Applying biological systems and organisms to develop innovative therapeutic solutions that advance patient care globally.',
    icon: 'ri-microscope-line',
    features: ['Cell Culture Analysis', 'Genomic Sequencing', 'Protein Engineering'],
    image: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20biomedical%20research%20laboratory%20with%20glowing%20cell%20cultures%20under%20advanced%20microscope%2C%20dark%20moody%20lighting%20with%20orange%20and%20warm%20tones%2C%20modern%20medical%20research%20facility%2C%20DNA%20analysis%20equipment%2C%20cinematic%20scientific%20photography%20with%20shallow%20depth%20of%20field&width=600&height=400&seq=biomedical-research-modern-001&orientation=landscape',
    stat: '200+',
    statLabel: 'Active Studies',
  },
  {
    id: 2,
    title: 'Materials Science',
    description: 'Investigating the properties and applications of advanced pharmaceutical materials for next-generation drug delivery systems.',
    icon: 'ri-grid-line',
    features: ['Polymer Analysis', 'Nanotechnology', 'Surface Characterization'],
    image: 'https://readdy.ai/api/search-image?query=Advanced%20materials%20science%20laboratory%20with%20researcher%20analyzing%20nanomaterial%20samples%20under%20electron%20microscope%2C%20dark%20atmospheric%20lighting%20with%20warm%20orange%20accent%20lights%2C%20modern%20scientific%20facility%20with%20metal%20and%20polymer%20specimens%2C%20cinematic%20photography&width=600&height=400&seq=materials-science-modern-002&orientation=landscape',
    stat: '150+',
    statLabel: 'Patents Filed',
  },
  {
    id: 3,
    title: 'Chemical Safety',
    description: 'Assessing the impact of substances to ensure regulatory compliance, safety standards, and environmental responsibility.',
    icon: 'ri-flask-line',
    features: ['Toxicology Testing', 'Risk Assessment', 'Regulatory Compliance'],
    image: 'https://readdy.ai/api/search-image?query=Professional%20female%20scientist%20in%20modern%20chemical%20safety%20laboratory%20wearing%20protective%20equipment%2C%20analyzing%20samples%20with%20advanced%20chromatography%20instruments%2C%20dark%20moody%20lighting%20with%20warm%20orange%20glow%20accents%2C%20cinematic%20scientific%20photography&width=600&height=400&seq=chemical-safety-modern-003&orientation=landscape',
    stat: '99.8%',
    statLabel: 'Compliance Rate',
  },
  {
    id: 4,
    title: 'Diagnostic Sciences',
    description: 'Applying scientific methods for accurate testing, quality assurance, and breakthrough diagnostic innovations.',
    icon: 'ri-test-tube-line',
    features: ['Molecular Diagnostics', 'Biomarker Discovery', 'Quality Assurance'],
    image: 'https://readdy.ai/api/search-image?query=Modern%20diagnostic%20sciences%20laboratory%20with%20automated%20blood%20sample%20analyzers%20and%20advanced%20testing%20equipment%2C%20dark%20atmospheric%20setting%20with%20warm%20orange%20LED%20accent%20lighting%2C%20professional%20lab%20environment%2C%20cinematic%20photography%20with%20bokeh%20effects&width=600&height=400&seq=diagnostic-sciences-modern-004&orientation=landscape',
    stat: '50M+',
    statLabel: 'Tests Conducted',
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Services() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const headerView = useInView(0.3);

  return (
    <section id="services" className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f7 100%)' }}>
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.04) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(26,43,74,0.03) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(26,43,74,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,74,0.4) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      </div>

      {/* Bubble Background */}
      <BubbleBackground count={16} minRadius={15} maxRadius={72} opacity={0.1} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerView.ref} className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            {/* Left - Title */}
            <div>
              <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${headerView.inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                <span className="w-10 h-px bg-[#e6692c]" />
                <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Key Research Fields</span>
              </div>
              <h2 className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#1a2b4a] leading-tight transition-all duration-900 ${headerView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '150ms' }}>
                Leading Innovation Across
                <span className="text-[#e6692c]"> Critical Fields</span>
              </h2>
            </div>
            {/* Right - Description */}
            <div className={`transition-all duration-900 ${headerView.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Each research field is supported by expert teams and cutting-edge technologies, ensuring precision, innovation, and real-world relevance across every discipline.
              </p>
              <div className="flex items-center gap-2 mt-5">
                <div className="flex -space-x-1.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-[#1a2b4a] border-2 border-white flex items-center justify-center">
                      <i className="ri-user-line text-white text-[10px]" />
                    </div>
                  ))}
                </div>
                <span className="text-xs text-gray-500 ml-1">120+ Research Scientists</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Card - Large */}
        <FeaturedCard service={services[activeCard ?? 0]} isVisible={headerView.inView} />

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-4 gap-5 mt-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isActive={activeCard === index || (activeCard === null && index === 0)}
              isHovered={hoveredCard === index}
              onActivate={() => setActiveCard(index)}
              onHover={() => setHoveredCard(index)}
              onLeave={() => setHoveredCard(null)}
              parentInView={headerView.inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured Card                                                       */
/* ------------------------------------------------------------------ */
interface FeaturedCardProps {
  service: typeof services[0];
  isVisible: boolean;
}

function FeaturedCard({ service, isVisible }: FeaturedCardProps) {
  return (
    <div className={`relative rounded-2xl overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms', height: '420px' }}>
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover object-top transition-transform duration-[1200ms] scale-105 hover:scale-110" />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4a]/95 via-[#1a2b4a]/75 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex items-center p-10 lg:p-14">
        <div className="max-w-lg">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#e6692c] animate-pulse" />
            <span className="text-white/80 text-[11px] font-medium tracking-wider uppercase">Featured Research</span>
          </div>

          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight">{service.title}</h3>
          <p className="text-white/60 text-[15px] leading-relaxed mb-8 max-w-md">{service.description}</p>

          {/* Features */}
          <div className="flex flex-wrap gap-3 mb-8">
            {service.features.map((feature, i) => (
              <span key={i} className="px-4 py-2 rounded-lg bg-white/8 border border-white/10 text-white/70 text-xs font-medium tracking-wide hover:bg-white/15 hover:text-white transition-all duration-300 cursor-default">
                {feature}
              </span>
            ))}
          </div>

          {/* CTA */}
          <button className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#e6692c] text-white text-sm font-semibold uppercase tracking-wider rounded-lg overflow-hidden relative cursor-pointer whitespace-nowrap hover:shadow-lg hover:shadow-[#e6692c]/25 transition-all duration-300">
            <span className="relative z-10">Explore Field</span>
            <i className="ri-arrow-right-line text-base relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#d45a28] to-[#e6692c] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Right Side Stats */}
        <div className="hidden lg:flex absolute right-14 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-[#e6692c]">{service.stat}</p>
            <p className="text-white/50 text-xs font-medium mt-1 tracking-wide">{service.statLabel}</p>
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
          <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center cursor-pointer hover:bg-[#e6692c]/20 hover:border-[#e6692c]/40 transition-all duration-300">
            <i className="ri-play-fill text-white text-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Service Card                                                        */
/* ------------------------------------------------------------------ */
interface ServiceCardProps {
  service: typeof services[0];
  index: number;
  isActive: boolean;
  isHovered: boolean;
  onActivate: () => void;
  onHover: () => void;
  onLeave: () => void;
  parentInView: boolean;
}

function ServiceCard({ service, index, isActive, isHovered, onActivate, onHover, onLeave, parentInView }: ServiceCardProps) {
  return (
    <div
      className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ${
        isActive
          ? 'bg-[#1a2b4a] shadow-xl shadow-[#1a2b4a]/15 ring-1 ring-[#e6692c]/30'
          : 'bg-white shadow-sm hover:shadow-lg border border-gray-100 hover:border-[#e6692c]/20'
      } ${parentInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${550 + index * 120}ms` }}
      onClick={onActivate}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Active indicator bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 transition-all duration-500 ${isActive ? 'bg-[#e6692c]' : 'bg-transparent'}`} />

      <div className="p-6">
        {/* Top Row: Icon + Number */}
        <div className="flex items-start justify-between mb-5">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
            isActive
              ? 'bg-[#e6692c] shadow-lg shadow-[#e6692c]/30'
              : 'bg-[#fef3ee] group-hover:bg-[#e6692c] group-hover:shadow-lg group-hover:shadow-[#e6692c]/20'
          }`}>
            <i className={`${service.icon} text-xl transition-colors duration-300 ${
              isActive ? 'text-white' : 'text-[#e6692c] group-hover:text-white'
            }`} />
          </div>
          <span className={`text-[40px] font-bold leading-none transition-colors duration-300 ${
            isActive ? 'text-white/8' : 'text-gray-100 group-hover:text-[#e6692c]/10'
          }`}>
            0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className={`text-base font-bold mb-2.5 tracking-wide transition-colors duration-300 ${
          isActive ? 'text-white' : 'text-[#1a2b4a]'
        }`}>
          {service.title}
        </h3>

        {/* Description */}
        <p className={`text-[13px] leading-relaxed mb-5 transition-colors duration-300 line-clamp-2 ${
          isActive ? 'text-white/60' : 'text-gray-500'
        }`}>
          {service.description}
        </p>

        {/* Stat */}
        <div className={`flex items-center gap-3 pt-4 border-t transition-all duration-300 ${
          isActive ? 'border-white/10' : 'border-gray-100'
        }`}>
          <span className={`text-lg font-bold transition-colors duration-300 ${
            isActive ? 'text-[#e6692c]' : 'text-[#1a2b4a]'
          }`}>
            {service.stat}
          </span>
          <span className={`text-[11px] font-medium tracking-wide transition-colors duration-300 ${
            isActive ? 'text-white/40' : 'text-gray-400'
          }`}>
            {service.statLabel}
          </span>
          <div className="ml-auto">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              isActive
                ? 'bg-[#e6692c] text-white'
                : 'bg-gray-50 text-gray-400 group-hover:bg-[#e6692c] group-hover:text-white'
            }`}>
              <i className="ri-arrow-right-up-line text-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Hover shimmer effect */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${isHovered && !isActive ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent rotate-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

function useCountUp(target: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started, startOnView]);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function About() {
  const [activeCard, setActiveCard] = useState(0);
  const sectionAnim = useInView(0.15);

  const yearsCounter = useCountUp(40, 2000);
  const countriesCounter = useCountUp(30, 2000);
  const partnersCounter = useCountUp(500, 2500);

  const cards = [
    {
      title: 'Modepro',
      subtitle: 'Formulations & Manufacturing',
      description: 'Advanced pharmaceutical formulations and specialty manufacturing excellence delivering world-class solutions across global markets.',
      image: 'https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png',
      link: '/business/modepro',
      bgImage: 'https://readdy.ai/api/search-image?query=Modern%20pharmaceutical%20manufacturing%20facility%20with%20advanced%20stainless%20steel%20machinery%20and%20clean%20room%20environment%2C%20professional%20industrial%20setting%2C%20medicine%20production%20line%20with%20warm%20orange%20ambient%20lighting%2C%20cinematic%20wide%20angle%20shot&width=800&height=600&seq=modepro-bento-001&orientation=landscape',
      icon: 'ri-flask-line',
      stats: [{ value: '200+', label: 'Products' }, { value: '15+', label: 'Facilities' }],
      features: ['Oral Dosage Forms', 'Sterile Injectables', 'Topical Solutions'],
      accent: '#e6692c',
    },
    {
      title: 'RLFC',
      subtitle: 'Intermediates & API',
      description: 'Global partnerships in advanced intermediates and API excellence with cutting-edge research capabilities and regulatory compliance.',
      image: 'https://refexlifesciences.com/assets/RLFC-web-DNwvt2Dr.png',
      link: '/business/rlfc',
      bgImage: 'https://readdy.ai/api/search-image?query=Chemical%20laboratory%20with%20advanced%20analytical%20equipment%20and%20glassware%2C%20API%20manufacturing%20facility%20with%20modern%20instruments%2C%20pharmaceutical%20research%20center%20with%20warm%20lighting%20professional%20clean%20environment&width=800&height=600&seq=rlfc-bento-001&orientation=landscape',
      icon: 'ri-test-tube-line',
      stats: [{ value: '50+', label: 'APIs' }, { value: '30+', label: 'Markets' }],
      features: ['Custom Synthesis', 'Process R&D', 'Scale-up Services'],
      accent: '#7bbf45',
    },
    {
      title: 'Extrovis',
      subtitle: 'CRDMO Expertise',
      description: 'CRDMO expertise in specialty formulations and antibiotics with state-of-art production facilities and global distribution.',
      image: 'https://refexlifesciences.com/assets/Extrovis-CEB4cwPI.png',
      link: '/business/extrovis',
      bgImage: 'https://readdy.ai/api/search-image?query=Sterile%20pharmaceutical%20production%20facility%20with%20scientists%20in%20protective%20gear%20working%20with%20specialty%20medicine%2C%20clean%20room%20environment%20with%20advanced%20equipment%20and%20warm%20ambient%20lighting%2C%20cinematic%20photography&width=800&height=600&seq=extrovis-bento-001&orientation=landscape',
      icon: 'ri-capsule-line',
      stats: [{ value: '100+', label: 'Clients' }, { value: '20+', label: 'Countries' }],
      features: ['Antibiotics', 'Specialty Formulations', 'Contract Manufacturing'],
      accent: '#e6692c',
    },
  ];

  const strengths = [
    { icon: 'ri-award-line', label: 'GMP Certified' },
    { icon: 'ri-shield-check-line', label: 'WHO Approved' },
    { icon: 'ri-global-line', label: 'Global Reach' },
    { icon: 'ri-microscope-line', label: 'R&D Driven' },
  ];

  return (
    <section id="about" className="relative overflow-hidden">
      {/* ===== BUSINESS UNITS - BENTO GRID ===== */}
      <div className="relative z-10 bg-white">
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.05) 0%, transparent 70%)' }} />
          <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.04) 0%, transparent 70%)' }} />
          <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(26,43,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,74,0.3) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        </div>

        {/* Bubble Background */}
        <BubbleBackground count={16} minRadius={16} maxRadius={70} opacity={0.1} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pb-28 pt-20">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-5" data-aos="fade-right" data-aos-duration="800">
                <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
                <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">Our Businesses</span>
                <span className="w-16 h-px bg-gradient-to-r from-[#e6692c] to-transparent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] leading-tight" data-aos="fade-up" data-aos-duration="900" data-aos-delay="100">
                Three Pillars of <span className="text-[#e6692c]">Excellence</span>
              </h2>
            </div>
            <p className="hidden lg:block max-w-sm text-[#1a2b4a]/50 text-sm leading-relaxed text-right" data-aos="fade-left" data-aos-duration="900" data-aos-delay="200">
              Integrated pharmaceutical platform delivering innovation across formulations, APIs, and contract manufacturing.
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div ref={sectionAnim.ref} className="grid grid-cols-12 gap-5" style={{ minHeight: '560px' }}>
            {/* Large Featured Card - Left */}
            <Link
              to={cards[activeCard].link}
              className={`col-span-12 lg:col-span-7 relative rounded-2xl overflow-hidden cursor-pointer group transition-all duration-700 shadow-xl ${sectionAnim.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ minHeight: '520px', transitionDelay: '0.1s' }}
            >
              <div className="absolute inset-0 w-full h-full">
                <img src={cards[activeCard].bgImage} alt={cards[activeCard].title} className="w-full h-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 to-transparent" />

              <div className="absolute top-6 right-8 text-[120px] font-bold text-white/[0.04] leading-none select-none">0{activeCard + 1}</div>

              <div className="relative h-full flex flex-col justify-between p-8 lg:p-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl backdrop-blur-sm border flex items-center justify-center" style={{ background: `${cards[activeCard].accent}25`, borderColor: `${cards[activeCard].accent}40` }}>
                      <i className={`${cards[activeCard].icon} text-xl`} style={{ color: cards[activeCard].accent }} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: cards[activeCard].accent }}>{cards[activeCard].subtitle}</p>
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#e6692c] transition-all duration-400" style={{ background: 'transparent' }}>
                    <i className="ri-arrow-right-up-line text-white text-lg transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>

                <div>
                  <div className="w-48 h-16 mb-5 flex items-center">
                    <img src={cards[activeCard].image} alt={cards[activeCard].title} className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-95" />
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">{cards[activeCard].title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-lg mb-6">{cards[activeCard].description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cards[activeCard].features.map((f, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-full bg-white/[0.1] border border-white/15 text-white/70 text-xs font-medium tracking-wide">{f}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-8 pt-5 border-t border-white/10">
                    {cards[activeCard].stats.map((s, i) => (
                      <div key={i}>
                        <p className="text-2xl font-bold text-white">{s.value}</p>
                        <p className="text-white/40 text-xs font-medium mt-0.5">{s.label}</p>
                      </div>
                    ))}
                    <div className="ml-auto flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ color: cards[activeCard].accent }}>
                      <span>Explore</span>
                      <i className="ri-arrow-right-line text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Right Column - Stacked Cards */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
              {cards.map((card, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveCard(index)}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group flex-1 transition-all duration-700 border ${sectionAnim.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${activeCard === index ? 'shadow-lg' : 'shadow-sm hover:shadow-md'}`}
                  style={{
                    minHeight: '160px',
                    transitionDelay: `${0.2 + index * 0.1}s`,
                    background: activeCard === index ? '#fff' : '#fafafa',
                    borderColor: activeCard === index ? card.accent : 'rgba(26,43,74,0.08)',
                  }}
                >
                  <Link to={card.link} className="absolute inset-0 z-10" />

                  {/* Active indicator line */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl transition-all duration-500" style={{ background: activeCard === index ? card.accent : 'transparent' }} />

                  {/* Hover shimmer */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: `linear-gradient(105deg, transparent 40%, ${card.accent}08 50%, transparent 60%)` }} />

                  <div className="relative h-full flex items-center gap-5 p-6">
                    {/* Number */}
                    <div className="text-4xl font-bold transition-colors duration-500" style={{ color: activeCard === index ? card.accent : 'rgba(26,43,74,0.08)' }}>
                      0{index + 1}
                    </div>

                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 border" style={{ background: activeCard === index ? `${card.accent}15` : 'rgba(26,43,74,0.04)', borderColor: activeCard === index ? `${card.accent}30` : 'rgba(26,43,74,0.08)' }}>
                      <i className={`${card.icon} text-xl transition-colors duration-500`} style={{ color: activeCard === index ? card.accent : 'rgba(26,43,74,0.3)' }} />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-5 flex items-center">
                          <img src={card.image} alt={card.title} className="max-w-full max-h-full object-contain" style={{ filter: activeCard === index ? 'none' : 'grayscale(1) opacity(0.4)' }} />
                        </div>
                        <p className="text-[10px] font-bold tracking-[0.15em] uppercase transition-colors duration-500" style={{ color: activeCard === index ? card.accent : 'rgba(26,43,74,0.35)' }}>
                          {card.subtitle}
                        </p>
                      </div>
                      <h4 className="text-lg font-bold text-[#1a2b4a] mb-1">{card.title}</h4>
                      <p className="text-[#1a2b4a]/40 text-xs leading-relaxed line-clamp-2">{card.description}</p>
                    </div>

                    {/* Arrow */}
                    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500" style={{ background: activeCard === index ? card.accent : 'rgba(26,43,74,0.06)', color: activeCard === index ? '#fff' : 'rgba(26,43,74,0.3)' }}>
                      <i className="ri-arrow-right-up-line text-sm transition-transform duration-300 group-hover:rotate-45" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== WHO WE ARE SECTION ===== */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0fafa 0%, #fff7f3 100%)' }}>
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.06) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.05) 0%, transparent 70%)' }} />
          <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(26,43,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,74,0.3) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        </div>

        {/* Bubble Background */}
        <BubbleBackground
          count={14}
          minRadius={14}
          maxRadius={65}
          opacity={0.09}
          colors={['rgba(230,105,44,', 'rgba(123,191,69,']}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Column - Content */}
            <div>
              <div className="flex items-center gap-3 mb-6" data-aos="fade-right" data-aos-duration="800">
                <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
                <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">About Us</span>
                <span className="w-16 h-px bg-gradient-to-r from-[#e6692c] to-transparent" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#1a2b4a] leading-tight mb-6" data-aos="fade-up" data-aos-duration="900" data-aos-delay="100">
                Pioneering the Future of
                <span className="text-[#e6692c]"> Life Sciences</span>
              </h2>

              <div data-aos="fade-up" data-aos-duration="900" data-aos-delay="200">
                <p className="text-[#1a2b4a]/60 leading-relaxed mb-5 text-[15px]">
                  A leading pharmaceutical platform with <strong className="text-[#1a2b4a] font-semibold">40+ years</strong> of API excellence, global partnerships in advanced intermediates, and CRDMO expertise in specialty formulations and antibiotics.
                </p>
                <p className="text-[#1a2b4a]/60 leading-relaxed text-[15px]">
                  Pioneering scientific research to transform knowledge into real‑world solutions that improve patient outcomes worldwide.
                </p>
              </div>

              {/* Strength Badges */}
              <div className="flex flex-wrap gap-3 mt-8" data-aos="fade-up" data-aos-duration="900" data-aos-delay="300">
                {strengths.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#1a2b4a]/08 hover:border-[#e6692c]/40 hover:bg-[#e6692c]/5 transition-all duration-300 cursor-default shadow-sm">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className={`${item.icon} text-[#e6692c] text-sm`} />
                    </div>
                    <span className="text-[#1a2b4a]/70 text-xs font-medium tracking-wide">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10" data-aos="fade-up" data-aos-duration="900" data-aos-delay="400">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#e6692c] text-white text-sm font-semibold uppercase tracking-wider rounded-xl overflow-hidden relative cursor-pointer whitespace-nowrap hover:shadow-lg hover:shadow-[#e6692c]/25 transition-all duration-300"
                >
                  <span className="relative z-10">Discover Our Story</span>
                  <i className="ri-arrow-right-line text-lg relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-[#cf5a22] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ height: '500px' }}>
                <img
                  src="https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20research%20team%20collaborating%20in%20modern%20laboratory%2C%20scientists%20examining%20samples%20with%20advanced%20equipment%2C%20warm%20orange%20ambient%20lighting%2C%20corporate%20teamwork%20in%20clean%20sterile%20environment%2C%20high%20quality%20cinematic%20photography&width=700&height=500&seq=about-team-collab-005&orientation=landscape"
                  alt="Research Team"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent" />

                {/* Floating Stats */}
                <div ref={yearsCounter.ref} className="absolute -bottom-5 -left-3 bg-[#e6692c] rounded-xl p-5 shadow-2xl shadow-[#e6692c]/30" data-aos="zoom-in" data-aos-delay="500">
                  <p className="text-3xl font-bold text-white">{yearsCounter.count}+</p>
                  <p className="text-white/80 text-xs font-medium tracking-wide mt-1">Years of Excellence</p>
                </div>

                <div ref={countriesCounter.ref} className="absolute -top-3 -right-3 bg-white rounded-xl p-5 shadow-xl border border-[#1a2b4a]/08" data-aos="zoom-in" data-aos-delay="600">
                  <p className="text-3xl font-bold text-[#7bbf45]">{countriesCounter.count}+</p>
                  <p className="text-[#1a2b4a]/50 text-xs font-medium tracking-wide mt-1">Countries Served</p>
                </div>

                <div ref={partnersCounter.ref} className="absolute bottom-20 -right-3 bg-white rounded-xl p-5 shadow-xl border border-[#1a2b4a]/08" data-aos="zoom-in" data-aos-delay="700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#7bbf45]/10 flex items-center justify-center">
                      <i className="ri-team-line text-[#7bbf45] text-lg" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[#1a2b4a]">{partnersCounter.count}+</p>
                      <p className="text-[#1a2b4a]/50 text-xs font-medium">Research Partners</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rating Bar */}
              <div className="mt-10 flex items-center justify-between bg-white border border-[#1a2b4a]/08 rounded-xl p-5 shadow-sm" data-aos="fade-up" data-aos-delay="800">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2.5">
                    <img src="https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/satisfy-client-img-1.jpg" alt="Client" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                    <img src="https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/satisfy-client-img-2.jpg" alt="Client" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                    <img src="https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/satisfy-client-img-3.jpg" alt="Client" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                    <div className="w-10 h-10 rounded-full bg-[#e6692c] border-2 border-white flex items-center justify-center">
                      <span className="text-[10px] font-bold text-white">1K+</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#1a2b4a] text-sm font-semibold">Trusted Partners</p>
                    <p className="text-[#1a2b4a]/40 text-xs">Worldwide Network</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="ri-star-fill text-[#e6692c] text-sm" />
                    ))}
                  </div>
                  <p className="text-[#1a2b4a] font-bold text-lg">4.9<span className="text-[#1a2b4a]/30 text-sm font-normal">/5</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function AboutContent() {
  const [isStoryVisible, setIsStoryVisible] = useState(false);
  const [isPillarsVisible, setIsPillarsVisible] = useState(false);
  const storyRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === storyRef.current) setIsStoryVisible(true);
            if (entry.target === pillarsRef.current) setIsPillarsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (storyRef.current) observer.observe(storyRef.current);
    if (pillarsRef.current) observer.observe(pillarsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* About Refex Section — white + bubbles */}
      <section ref={storyRef} className="py-24 bg-white relative overflow-hidden">
        <BubbleBackground count={16} minRadius={18} maxRadius={75} opacity={0.12} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

        {/* Subtle grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(123,191,69,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — text */}
            <div>
              <div className={`inline-flex items-center gap-2.5 mb-6 transition-all duration-700 ${isStoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                <span className="w-8 h-px bg-[#e6692c]" />
                <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Our Story</span>
              </div>

              <h2 className={`text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-4 leading-tight uppercase tracking-wide transition-all duration-700 delay-100 ${isStoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                About Refex Life Sciences
              </h2>

              <p className={`text-lg text-[#e6692c] font-medium leading-relaxed mb-8 transition-all duration-700 delay-200 ${isStoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                Solving the science for tomorrow: from innovative chemistry to life changing formulations...
              </p>

              <div className={`space-y-5 text-[#1a2b4a]/65 text-base leading-relaxed transition-all duration-700 delay-300 ${isStoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <p>
                  At Refex Life Sciences, innovation defines who we are. As the pharmaceutical platform of the Refex Group, we combine cutting-edge science with customer-focused excellence to advance healthcare globally. From complex chemistry to speciality formulations, our expertise spans the entire pharmaceutical value chain—powered by <strong className="text-[#1a2b4a]">RLFC (APIs)</strong>, <strong className="text-[#1a2b4a]">Modepro (Advanced Intermediates)</strong>, and <strong className="text-[#1a2b4a]">Extrovis (Speciality Formulation CRDMO)</strong>.
                </p>
                <p>
                  Guided by our vision to transform molecules into meaningful innovations through science, collaboration, and human-centered delivery, we are building a future-ready, quality-centric, and integrated pharmaceutical ecosystem.
                </p>
                <p>
                  We drive sustainable growth through science-led innovation, technology-driven solutions, and trusted partnerships, ensuring superior patient outcomes, reliable global manufacturing, and supply chain excellence.
                </p>
              </div>

              <div className={`flex flex-wrap gap-4 mt-10 transition-all duration-700 delay-400 ${isStoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {[
                  { icon: 'ri-flask-line', label: 'Science-Led Innovation', color: '#e6692c' },
                  { icon: 'ri-global-line', label: 'Global Reach', color: '#7bbf45' },
                  { icon: 'ri-shield-check-line', label: 'Quality Centric', color: '#1a2b4a' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-100 shadow-sm">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className={`${item.icon} text-sm`} style={{ color: item.color }} />
                    </div>
                    <span className="text-[#1a2b4a] text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — image */}
            <div className={`relative transition-all duration-1000 delay-200 ${isStoryVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="relative overflow-hidden rounded-lg shadow-xl">
                <img
                  src="https://readdy.ai/api/search-image?query=Modern%20pharmaceutical%20research%20laboratory%20interior%20with%20scientists%20working%20at%20benches%2C%20advanced%20analytical%20equipment%2C%20clean%20bright%20white%20environment%20with%20green%20plants%20and%20natural%20light%2C%20professional%20scientific%20setting%20with%20warm%20tones%20and%20high%20quality%20photography&width=600&height=480&seq=about-story-img-001&orientation=landscape"
                  alt="Refex Life Sciences Laboratory"
                  className="w-full h-[420px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/30 via-transparent to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-5 border-l-4 border-[#e6692c]">
                <p className="text-3xl font-bold text-[#e6692c]">40+</p>
                <p className="text-[#1a2b4a]/60 text-xs uppercase tracking-wider mt-1">Years of Excellence</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-xl p-4 border-l-4 border-[#7bbf45]">
                <p className="text-2xl font-bold text-[#7bbf45]">30+</p>
                <p className="text-[#1a2b4a]/60 text-xs uppercase tracking-wider mt-1">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section — light tinted + bubbles */}
      <section ref={pillarsRef} className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f4faf0 0%, #fff7f3 100%)' }}>
        <BubbleBackground count={14} minRadius={15} maxRadius={65} opacity={0.10} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${isPillarsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-px bg-[#e6692c]" />
              <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Our Businesses</span>
              <span className="w-8 h-px bg-[#e6692c]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] uppercase tracking-wide">
              Three Pillars of Excellence
            </h2>
            <p className="text-[#1a2b4a]/55 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
              Our integrated pharmaceutical ecosystem is built on three powerful business verticals, each delivering world-class solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                to: '/business/rlfc',
                img: 'https://readdy.ai/api/search-image?query=modern%20pharmaceutical%20manufacturing%20facility%20with%20advanced%20API%20production%20equipment%2C%20clean%20room%20environment%20with%20stainless%20steel%20reactors%20and%20quality%20control%20systems%2C%20professional%20industrial%20setting%20with%20blue%20and%20white%20color%20scheme&width=400&height=300&seq=rlfc-about-001&orientation=landscape',
                logo: 'https://refexlifesciences.com/assets/RLFC-web-DNwvt2Dr.png',
                name: 'RLFC',
                sub: 'APIs',
                desc: '40+ years of API excellence, delivering complex chemistry solutions with proven reliability and global quality standards.',
                delay: 100,
                accent: '#e6692c',
              },
              {
                to: '/business/modepro',
                img: 'https://readdy.ai/api/search-image?query=advanced%20chemical%20synthesis%20laboratory%20with%20modern%20equipment%2C%20precision%20instruments%20and%20molecular%20structures%2C%20clean%20industrial%20environment%20with%20green%20and%20white%20tones%2C%20innovative%20pharmaceutical%20intermediates%20production&width=400&height=300&seq=modepro-about-001&orientation=landscape',
                logo: 'https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png',
                name: 'Modepro',
                sub: 'Advanced Intermediates',
                desc: 'Advanced intermediates expertise, strengthening our capabilities in complex molecular synthesis and pharmaceutical innovation.',
                delay: 200,
                accent: '#7bbf45',
              },
              {
                to: '/business/extrovis',
                img: 'https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/347c49270beef339d8e063b7da400eb7.jpeg',
                logo: 'https://refexlifesciences.com/assets/Extrovis-CEB4cwPI.png',
                name: 'Extrovis',
                sub: 'Speciality CRDMO',
                desc: 'Global CRDMO footprint in speciality formulations and antibiotics, delivering life-changing therapeutic solutions worldwide.',
                delay: 300,
                accent: '#1a2b4a',
              },
            ].map((item, index) => (
              <Link
                key={index}
                to={item.to}
                className={`group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer ${isPillarsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${item.delay}ms` }}
              >
                <div className="relative overflow-hidden h-52">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/80 via-[#1a2b4a]/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 z-10 flex items-end gap-3">
                    <div className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg">
                      <img src={item.logo} alt={`${item.name} Logo`} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.name}</h3>
                      <p className="text-xs text-gray-200">{item.sub}</p>
                    </div>
                  </div>
                  {/* Accent bar on hover */}
                  <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full transition-all duration-500 rounded-l-lg" style={{ background: item.accent }} />
                </div>
                <div className="p-6">
                  <p className="text-[#1a2b4a]/65 leading-relaxed text-sm mb-4">{item.desc}</p>
                  <div className="flex items-center font-semibold text-sm transition-all duration-300" style={{ color: item.accent }}>
                    Learn More
                    <i className="ri-arrow-right-line ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

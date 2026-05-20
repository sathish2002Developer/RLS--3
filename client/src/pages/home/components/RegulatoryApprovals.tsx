import { useEffect, useRef, useState, useCallback } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target: string, isVisible: boolean, duration = 1600) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    if (!isVisible) return;
    const numeric = parseFloat(target.replace(/[^0-9.]/g, ''));
    const suffix = target.replace(/[0-9.]/g, '');
    if (isNaN(numeric)) { setDisplay(target); return; }
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.floor(eased * numeric)}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(target);
    };
    requestAnimationFrame(step);
  }, [isVisible, target, duration]);
  return display;
}

function CertCard({ cert, index, inView }: {
  cert: { name: string; fullName: string; description: string; icon: string; color: string };
  index: number;
  inView: boolean;
}) {
  const delay = 80 + index * 110;
  return (
    <div
      className="group cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) scale(1)' : 'translateY(36px) scale(0.96)',
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
      }}
    >
      <div className="flex items-start gap-5 p-5 rounded-xl border border-[#1a2b4a]/06 bg-white hover:shadow-lg transition-all duration-300 hover:border-[#e6692c]/20 hover:-translate-y-1">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ background: `${cert.color}10`, border: `2px solid ${cert.color}25` }}
        >
          <i className={`${cert.icon} text-2xl`} style={{ color: cert.color }} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#1a2b4a] mb-1 uppercase tracking-wide">{cert.name}</h3>
          <p className="text-[#1a2b4a]/70 font-medium text-sm mb-1">{cert.fullName}</p>
          <p className="text-[#1a2b4a]/45 text-sm">{cert.description}</p>
          {/* Animated underline */}
          <div
            className="mt-2 h-0.5 rounded-full transition-all duration-500 group-hover:w-full"
            style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)`, width: inView ? '30%' : '0%', transitionDelay: `${delay + 300}ms` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function RegulatoryApprovals() {
  const headerView = useInView(0.2);
  const certsView = useInView(0.1);
  const bottomView = useInView(0.2);

  const certifications = [
    { name: 'WHO-GMP', fullName: 'World Health Organization', description: 'Good Manufacturing Practice Certified', icon: 'ri-global-line', color: '#e6692c' },
    { name: 'US FDA', fullName: 'Food & Drug Administration', description: 'United States FDA Approved Facility', icon: 'ri-shield-check-line', color: '#7bbf45' },
    { name: 'EU GMP', fullName: 'European Union', description: 'European GMP Compliance', icon: 'ri-building-2-line', color: '#e6692c' },
    { name: 'CDSCO', fullName: 'Central Drugs Standard', description: 'India Drug Regulatory Authority', icon: 'ri-government-line', color: '#7bbf45' },
    { name: 'ISO 9001', fullName: 'Quality Management', description: 'International Quality Standards', icon: 'ri-award-line', color: '#e6692c' },
    { name: 'CEP/COS', fullName: 'Certificate of Suitability', description: 'European Pharmacopoeia Certified', icon: 'ri-file-shield-2-line', color: '#7bbf45' },
  ];

  const bottomCards = [
    { icon: 'ri-file-list-3-line', title: 'DMF Support', desc: 'Complete documentation assistance' },
    { icon: 'ri-customer-service-2-line', title: 'Regulatory Affairs', desc: 'Dedicated expert team' },
    { icon: 'ri-refresh-line', title: 'Continuous Compliance', desc: 'Regular audits & updates' },
  ];

  return (
    <section id="regulatory" className="py-20 bg-white relative overflow-hidden">
      <BubbleBackground count={14} minRadius={14} maxRadius={65} opacity={0.09} colors={['rgba(230,105,44,', 'rgba(123,191,69,']} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div ref={headerView.ref} className="text-center mb-16">
          <div
            className="flex items-center justify-center gap-3 mb-5"
            style={{ opacity: headerView.inView ? 1 : 0, transform: headerView.inView ? 'translateY(0)' : 'translateY(-20px)', transition: 'opacity 0.7s ease 0ms, transform 0.7s ease 0ms' }}
          >
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">Regulatory Excellence</span>
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-6 leading-tight"
            style={{ opacity: headerView.inView ? 1 : 0, transform: headerView.inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 120ms, transform 0.7s ease 120ms' }}
          >
            Global Regulatory Approvals<br />&amp; <span className="text-[#7bbf45]">Certifications</span>
          </h2>
          <p
            className="text-[#1a2b4a]/55 max-w-2xl mx-auto"
            style={{ opacity: headerView.inView ? 1 : 0, transform: headerView.inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 240ms, transform 0.7s ease 240ms' }}
          >
            Our facilities and products meet the highest international regulatory standards, ensuring quality, safety, and efficacy across global markets.
          </p>

          {/* Decorative Dots */}
          <div
            className="flex justify-center gap-2 mt-8"
            style={{ opacity: headerView.inView ? 1 : 0, transform: headerView.inView ? 'scale(1)' : 'scale(0.5)', transition: 'opacity 0.5s ease 360ms, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 360ms' }}
          >
            <div className="w-3 h-3 bg-[#e6692c] transform rotate-45" />
            <div className="w-3 h-3 bg-[#7bbf45] transform rotate-45" />
            <div className="w-3 h-3 bg-[#e6692c] transform rotate-45" />
          </div>
        </div>

        {/* Certifications Grid */}
        <div ref={certsView.ref} className="grid md:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <CertCard key={index} cert={cert} index={index} inView={certsView.inView} />
          ))}
        </div>

        {/* Bottom Info */}
        <div ref={bottomView.ref} className="grid md:grid-cols-3 gap-6">
          {bottomCards.map((card, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white border border-[#1a2b4a]/08 p-5 rounded-xl group cursor-pointer hover:shadow-md hover:border-[#e6692c]/30 transition-all duration-300 hover:-translate-y-1"
              style={{
                opacity: bottomView.inView ? 1 : 0,
                transform: bottomView.inView ? 'translateX(0)' : 'translateX(-24px)',
                transition: `opacity 0.6s ease ${100 + i * 150}ms, transform 0.6s ease ${100 + i * 150}ms`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ background: i % 2 === 0 ? 'rgba(230,105,44,0.1)' : 'rgba(123,191,69,0.1)', border: `2px solid ${i % 2 === 0 ? 'rgba(230,105,44,0.2)' : 'rgba(123,191,69,0.2)'}` }}
              >
                <i className={`${card.icon} text-xl`} style={{ color: i % 2 === 0 ? '#e6692c' : '#7bbf45' }} />
              </div>
              <div>
                <h4 className="font-bold text-[#1a2b4a] text-sm uppercase tracking-wide">{card.title}</h4>
                <p className="text-[#1a2b4a]/45 text-xs mt-0.5">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

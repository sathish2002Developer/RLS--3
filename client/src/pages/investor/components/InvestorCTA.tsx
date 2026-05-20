
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function InvestorCTA() {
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

  const contactInfo = [
    { icon: 'ri-mail-line', label: 'Email', value: 'investors@refexlifesciences.com' },
    { icon: 'ri-phone-line', label: 'Phone', value: '+91 44 2345 6789' },
    { icon: 'ri-map-pin-line', label: 'Address', value: 'Chennai, Tamil Nadu, India' },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-white">
      <BubbleBackground count={18} minRadius={20} maxRadius={80} opacity={0.12}
        colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(40,38,104,']} />

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(135deg, #fff7f3 0%, #ffffff 40%, #f4faf0 100%)',
      }} />

      {/* Decorative accent shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.07) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-6 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Get In Touch</span>
            <span className="w-6 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-4">
            Stay Connected with <span className="text-[#e6692c]">Investor Updates</span>
          </h2>
          <p className="text-lg text-[#1a2b4a]/60 max-w-2xl mx-auto">
            Subscribe to receive the latest financial updates, quarterly results,
            and important announcements directly to your inbox.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          {/* Left: CTA text + buttons */}
          <div className={`bg-white rounded-2xl p-10 shadow-md border border-gray-100 flex flex-col justify-between transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div>
              <div className="w-14 h-14 bg-[#e6692c]/10 rounded-xl flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-3xl text-[#e6692c]"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1a2b4a] mb-4">
                Partner with a Growing <span className="text-[#7bbf45]">Pharma Leader</span>
              </h3>
              <p className="text-[#1a2b4a]/60 text-base leading-relaxed mb-8">
                Refex Life Sciences has delivered consistent growth over the past decade.
                Join our investor community and be part of the next chapter in pharmaceutical innovation.
              </p>
              <ul className="space-y-3 mb-8">
                {['Transparent financial reporting', 'Consistent dividend history', 'Strong ESG commitments', 'Global expansion roadmap'].map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#1a2b4a]/70">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-checkbox-circle-fill text-[#7bbf45] text-base"></i>
                    </div>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/"
                className="px-7 py-3.5 bg-[#e6692c] text-white font-semibold rounded-lg hover:bg-[#cf5a22] transition-all duration-300 cursor-pointer whitespace-nowrap shadow-lg shadow-[#e6692c]/25 flex items-center gap-2 text-sm">
                <i className="ri-mail-send-line"></i>
                Contact Investor Relations
              </Link>
              <Link to="/about"
                className="px-7 py-3.5 border-2 border-[#7bbf45] text-[#7bbf45] font-semibold rounded-lg hover:bg-[#7bbf45] hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-2 text-sm">
                <i className="ri-information-line"></i>
                About Our Company
              </Link>
            </div>
          </div>

          {/* Right: Contact info card */}
          <div className={`bg-gradient-to-br from-[#1a2b4a] to-[#282668] rounded-2xl p-10 shadow-xl flex flex-col justify-between transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div>
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <i className="ri-customer-service-2-line text-3xl text-[#7bbf45]"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Investor Contact</h3>
              <p className="text-white/60 text-sm mb-8">Our investor relations team is available Monday–Friday, 9am–6pm IST.</p>
              <div className="space-y-5">
                {contactInfo.map((item, index) => (
                  <div key={index}
                    className={`flex items-center gap-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                    style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : '0ms' }}>
                    <div className="w-12 h-12 bg-[#e6692c]/20 rounded-lg flex items-center justify-center shrink-0">
                      <i className={`${item.icon} text-xl text-[#e6692c]`}></i>
                    </div>
                    <div>
                      <div className="text-white/50 text-xs uppercase tracking-wider mb-0.5">{item.label}</div>
                      <div className="text-white font-medium text-sm">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-xs">
                For urgent matters, please call our dedicated investor helpline during business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

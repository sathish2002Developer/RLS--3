
import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

function useCountUp(target: string, isVisible: boolean, duration = 1800) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isVisible) return;
    const numeric = parseFloat(target.replace(/[^0-9.]/g, ''));
    const suffix = target.replace(/[0-9.]/g, '');
    if (isNaN(numeric)) { setDisplay(target); return; }

    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * numeric);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(target);
    };
    requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  return display;
}

function StatCard({ stat, index, isVisible }: { stat: { value: string; label: string; icon: string; color: string }; index: number; isVisible: boolean }) {
  const count = useCountUp(stat.value, isVisible, 1600 + index * 200);
  const delay = 200 + index * 150;

  return (
    <div
      className="bg-white border border-[#1a2b4a]/08 rounded-2xl p-8 text-center transition-all duration-700 hover:shadow-xl hover:-translate-y-2 cursor-pointer group"
      style={{
        boxShadow: '0 2px 12px rgba(26,43,74,0.06)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.95)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, box-shadow 0.3s ease, translate 0.3s ease`,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${stat.color}12` }}
      >
        <i className={`${stat.icon} text-xl`} style={{ color: stat.color }} />
      </div>
      <span
        className="text-4xl md:text-5xl font-bold block mb-2 tabular-nums"
        style={{
          color: stat.color,
          transition: `color 0.3s ease`,
        }}
      >
        {count}
      </span>
      <span className="text-[#1a2b4a]/55 text-sm uppercase tracking-wide">{stat.label}</span>

      {/* Bottom accent bar */}
      <div
        className="mt-4 h-0.5 rounded-full mx-auto transition-all duration-500 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)`, width: isVisible ? '40%' : '0%', transitionDelay: `${delay + 400}ms` }}
      />
    </div>
  );
}

export default function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleIntersect = useCallback(([entry]: IntersectionObserverEntry[]) => {
    if (entry.isIntersecting) setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [handleIntersect]);

  const stats = [
    { value: '550+', label: 'Customers', icon: 'ri-user-heart-line', color: '#e6692c' },
    { value: '100+', label: 'Innovative Products', icon: 'ri-flask-line', color: '#7bbf45' },
    { value: '80+', label: 'Countries', icon: 'ri-global-line', color: '#e6692c' },
    { value: '40+', label: 'Years Experience', icon: 'ri-time-line', color: '#7bbf45' },
  ];

  const features = [
    'Trusted by 550+ customers worldwide for quality, speed, and regulatory support',
    'Comprehensive portfolio of high-quality pharmaceutical products and APIs',
    'Serving across diverse international markets with excellence',
  ];

  return (
    <section ref={sectionRef} id="why-choose-us" className="py-20 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.05) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.04) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(26,43,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,74,0.3) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      </div>

      <BubbleBackground count={14} minRadius={14} maxRadius={68} opacity={0.1} colors={['rgba(230,105,44,', 'rgba(123,191,69,']} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div
              className="flex items-center gap-3 mb-5"
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-30px)', transition: 'opacity 0.7s ease 0ms, transform 0.7s ease 0ms' }}
            >
              <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
              <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">Why Choose Us</span>
              <span className="w-16 h-px bg-gradient-to-r from-[#e6692c] to-transparent" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-6 leading-tight"
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 100ms, transform 0.7s ease 100ms' }}
            >
              Powered by Technology,<br />
              <span className="text-[#7bbf45]">Driven by Scientific Curiosity</span>
            </h2>
            <p
              className="text-[#1a2b4a]/60 leading-relaxed mb-8"
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 200ms, transform 0.7s ease 200ms' }}
            >
              With access to advanced instrumentation and data analytics, our laboratory stays at the forefront of scientific progress. Our research solutions are as innovative as they are accurate – designed to keep you ahead.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                  style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)', transition: `opacity 0.6s ease ${300 + index * 100}ms, transform 0.6s ease ${300 + index * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-[#e6692c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="ri-check-line text-[#e6692c] text-xs" />
                  </div>
                  <p className="text-[#1a2b4a]/65 text-sm leading-relaxed">{feature}</p>
                </div>
              ))}
            </div>

            <div style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 600ms, transform 0.7s ease 600ms' }}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#e6692c] text-white px-8 py-4 font-semibold text-sm uppercase tracking-wider hover:bg-[#cf5a22] transition-colors cursor-pointer rounded-lg shadow-lg shadow-[#e6692c]/20 whitespace-nowrap"
              >
                Learn More About Us
                <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} isVisible={isVisible} />
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { src: 'https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/why-choose-image.jpg', alt: 'Laboratory' },
            { src: 'https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20scientists%20and%20researchers%20working%20in%20modern%20laboratory%20with%20advanced%20scientific%20equipment%2C%20team%20of%20dedicated%20professionals%20in%20white%20lab%20coats%20conducting%20pharmaceutical%20research%20and%20development%2C%20clean%20sterile%20laboratory%20environment%20with%20microscopes%20and%20analytical%20instruments&width=400&height=300&seq=scientists-research&orientation=landscape', alt: 'Research Team' },
            { src: 'https://readdy.ai/api/search-image?query=Global%20pharmaceutical%20markets%20and%20international%20healthcare%20distribution%20network%2C%20world%20map%20showing%20diverse%20international%20markets%20with%20regulatory%20excellence%2C%20professional%20pharmaceutical%20distribution%20across%20multiple%20countries%20with%20modern%20logistics&width=400&height=300&seq=global-markets&orientation=landscape', alt: 'Global Markets' },
          ].map((img, i) => (
            <div
              key={i}
              className="relative h-64 overflow-hidden group rounded-2xl shadow-md"
              style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)', transition: `opacity 0.8s ease ${700 + i * 150}ms, transform 0.8s ease ${700 + i * 150}ms` }}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

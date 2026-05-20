
import { useEffect, useRef, useState } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function InvestorHighlights() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const highlights = [
    { label: 'Revenue Growth', value: '32%', icon: 'ri-line-chart-line', description: 'Year-over-year growth' },
    { label: 'Market Cap', value: '₹850Cr', icon: 'ri-funds-line', description: 'Current valuation' },
    { label: 'Global Presence', value: '45+', icon: 'ri-global-line', description: 'Countries served' },
    { label: 'R&D Investment', value: '12%', icon: 'ri-flask-line', description: 'Of annual revenue' },
  ];

  const keyMetrics = [
    { year: 'FY 2024', revenue: '₹425 Cr', profit: '₹68 Cr', growth: '+28%' },
    { year: 'FY 2023', revenue: '₹332 Cr', profit: '₹52 Cr', growth: '+24%' },
    { year: 'FY 2022', revenue: '₹268 Cr', profit: '₹38 Cr', growth: '+19%' },
  ];

  return (
    <section ref={sectionRef} id="highlights" className="relative py-24 overflow-hidden bg-white">
      <BubbleBackground count={16} minRadius={18} maxRadius={75} opacity={0.11}
        colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(40,38,104,']} />

      {/* Subtle tinted background */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(160deg, #fff7f3 0%, #ffffff 50%, #f4faf0 100%)',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-6 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Financial Performance</span>
            <span className="w-6 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-6">
            Key Financial <span className="text-[#e6692c]">Highlights</span>
          </h2>
          <p className="text-lg text-[#1a2b4a]/60 max-w-3xl mx-auto">
            Our consistent growth trajectory reflects our commitment to excellence
            and strategic expansion in the pharmaceutical sector.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <div key={index}
              className={`bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-all duration-500 group border border-gray-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${150 + index * 100}ms` : '0ms' }}>
              <div className="w-16 h-16 mx-auto bg-[#e6692c]/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className={`${item.icon} text-3xl text-[#e6692c]`}></i>
              </div>
              <div className="text-4xl font-bold text-[#1a2b4a] mb-2">{item.value}</div>
              <div className="text-base font-semibold text-gray-700 mb-1">{item.label}</div>
              <div className="text-sm text-gray-400">{item.description}</div>
            </div>
          ))}
        </div>

        <div className={`bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="p-6 bg-gradient-to-r from-[#1a2b4a] to-[#282668]">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <i className="ri-bar-chart-2-line text-[#7bbf45]"></i>
              Financial Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Fiscal Year</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Revenue</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Net Profit</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {keyMetrics.map((metric, index) => (
                  <tr key={index}
                    className={`hover:bg-orange-50/40 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: isVisible ? `${600 + index * 100}ms` : '0ms' }}>
                    <td className="px-6 py-4 font-semibold text-[#1a2b4a]">{metric.year}</td>
                    <td className="px-6 py-4 text-gray-600">{metric.revenue}</td>
                    <td className="px-6 py-4 text-gray-600">{metric.profit}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#7bbf45]/10 text-[#7bbf45] font-semibold rounded-full text-sm">
                        <i className="ri-arrow-up-line"></i>
                        {metric.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

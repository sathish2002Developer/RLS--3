
import { useEffect, useRef, useState } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function InvestorReports() {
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

  const reports = [
    { title: 'Annual Report 2024', type: 'Annual Report', date: 'March 2024', size: '4.2 MB' },
    { title: 'Q3 FY24 Results', type: 'Quarterly Report', date: 'January 2024', size: '1.8 MB' },
    { title: 'Q2 FY24 Results', type: 'Quarterly Report', date: 'October 2023', size: '1.6 MB' },
    { title: 'Annual Report 2023', type: 'Annual Report', date: 'March 2023', size: '3.9 MB' },
    { title: 'Corporate Governance Report', type: 'Governance', date: 'March 2024', size: '2.1 MB' },
    { title: 'ESG Report 2024', type: 'ESG', date: 'April 2024', size: '3.5 MB' },
  ];

  const governance = [
    { title: 'Board of Directors', description: 'Meet our experienced leadership team guiding strategic decisions', icon: 'ri-team-line' },
    { title: 'Corporate Policies', description: 'Our commitment to ethical business practices and compliance', icon: 'ri-file-shield-2-line' },
    { title: 'Shareholder Information', description: 'Important information for our valued shareholders', icon: 'ri-user-star-line' },
  ];

  const typeColor: Record<string, string> = {
    'Annual Report': 'bg-[#e6692c]/10 text-[#e6692c]',
    'Quarterly Report': 'bg-[#7bbf45]/10 text-[#7bbf45]',
    'Governance': 'bg-[#1a2b4a]/10 text-[#1a2b4a]',
    'ESG': 'bg-[#7bbf45]/10 text-[#7bbf45]',
  };

  return (
    <section ref={sectionRef} id="reports" className="relative py-24 overflow-hidden bg-white">
      <BubbleBackground count={16} minRadius={18} maxRadius={75} opacity={0.11}
        colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(40,38,104,']} />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(160deg, #f4faf0 0%, #ffffff 50%, #fff7f3 100%)',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-6 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Reports &amp; Documents</span>
            <span className="w-6 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b4a] mb-6">
            Financial <span className="text-[#e6692c]">Reports</span>
          </h2>
          <p className="text-lg text-[#1a2b4a]/60 max-w-3xl mx-auto">
            Access our comprehensive financial reports, quarterly results, and corporate governance documents.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reports.map((report, index) => (
            <div key={index}
              className={`bg-white rounded-xl p-6 hover:shadow-xl transition-all duration-500 group cursor-pointer border border-gray-100 hover:border-[#e6692c]/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${150 + index * 80}ms` : '0ms' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#e6692c]/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className="ri-file-pdf-2-line text-2xl text-[#e6692c]"></i>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${typeColor[report.type] ?? 'bg-gray-100 text-gray-600'}`}>
                  {report.type}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#1a2b4a] mb-2 group-hover:text-[#e6692c] transition-colors">
                {report.title}
              </h3>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>{report.date}</span>
                <span>{report.size}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#e6692c] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <i className="ri-download-line"></i>
                Download PDF
              </div>
            </div>
          ))}
        </div>

        <div className={`bg-white rounded-2xl p-8 md:p-12 border border-gray-100 shadow-md transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-px bg-[#7bbf45]" />
              <span className="text-[#7bbf45] text-xs font-semibold tracking-[0.25em] uppercase">Governance</span>
              <span className="w-6 h-px bg-[#7bbf45]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1a2b4a]">Corporate Governance</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {governance.map((item, index) => (
              <div key={index}
                className={`bg-gradient-to-br from-white to-orange-50/30 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-500 cursor-pointer group border border-gray-100 hover:border-[#7bbf45]/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: isVisible ? `${600 + index * 100}ms` : '0ms' }}>
                <div className="w-14 h-14 bg-[#7bbf45]/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className={`${item.icon} text-2xl text-[#7bbf45]`}></i>
                </div>
                <h4 className="text-lg font-bold text-[#1a2b4a] mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

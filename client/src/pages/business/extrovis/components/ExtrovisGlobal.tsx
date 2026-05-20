
import { Link } from 'react-router-dom';

export default function ExtrovisGlobal() {
  return (
    <section className="py-20 bg-[#1a2b4a] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 border border-white/20 transform rotate-45"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-white/20 transform rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-wide leading-tight">
              Leadership with Purpose
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Our leadership team brings decades of global experience across research, regulatory sciences, manufacturing, and commercialization — steering Extrovis with clarity, responsibility, and long-term vision.
            </p>
            <Link 
              to="/about"
              className="inline-flex items-center gap-2 bg-[#ee6a31] text-white px-8 py-4 font-semibold text-sm uppercase tracking-wider hover:bg-[#d55a25] transition-colors cursor-pointer"
            >
              Meet our leadership team
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="200">
            <div className="bg-white/10 p-8 text-center">
              <span className="text-5xl font-bold text-[#ee6a31] block mb-2">30+</span>
              <span className="text-white/70 text-sm uppercase tracking-wide">Countries Served</span>
            </div>
            <div className="bg-white/10 p-8 text-center">
              <span className="text-5xl font-bold text-[#ee6a31] block mb-2">50+</span>
              <span className="text-white/70 text-sm uppercase tracking-wide">Formulations</span>
            </div>
            <div className="bg-white/10 p-8 text-center">
              <span className="text-5xl font-bold text-[#ee6a31] block mb-2">15+</span>
              <span className="text-white/70 text-sm uppercase tracking-wide">Therapy Areas</span>
            </div>
            <div className="bg-white/10 p-8 text-center">
              <span className="text-5xl font-bold text-[#ee6a31] block mb-2">100%</span>
              <span className="text-white/70 text-sm uppercase tracking-wide">GMP Compliance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

export default function RLFCHero() {
  return (
    <section className="relative min-h-[85vh] flex items-end overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20pharmaceutical%20manufacturing%20facility%20interior%20with%20stainless%20steel%20equipment%20clean%20room%20environment%20blue%20lighting%20industrial%20pharmaceutical%20production%20line%20sterile%20environment%20professional%20laboratory%20setting%20high%20tech%20machinery&width=1920&height=1080&seq=rlfc-hero-001&orientation=landscape')`
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#282668]/90 via-[#282668]/70 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-white/80 text-sm mb-8" data-aos="fade-up">
          <Link to="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
          <span>–</span>
          <Link to="/about" className="hover:text-white transition-colors cursor-pointer">About</Link>
          <span>–</span>
          <span className="text-white">RLFC</span>
        </div>

        {/* Badge */}
        <div 
          className="inline-block px-4 py-2 border border-white/40 rounded-full text-white text-xs tracking-widest uppercase mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          API Excellence
        </div>

        {/* Main Title */}
        <h1 
          className="text-7xl md:text-8xl lg:text-9xl font-light text-white tracking-wider mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          RLFC
        </h1>

        {/* Tagline */}
        <p 
          className="text-xl md:text-2xl text-white/90 font-light max-w-2xl leading-relaxed mb-10"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Advancing Pharmaceutical Innovation Through Quality APIs Since 1984
        </p>

        {/* CTA Button */}
        <a 
          href="#overview"
          className="inline-flex items-center gap-4 bg-white text-[#282668] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <span>Explore Capabilities</span>
          <span className="w-10 h-10 flex items-center justify-center bg-[#282668] text-white rounded-full group-hover:bg-[#1f1d4f] transition-colors">
            <i className="ri-arrow-down-line"></i>
          </span>
        </a>
      </div>

      {/* Scrolling Ticker */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#e6692c] py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center">
              {['API Manufacturing', 'Quality Assurance', 'Regulatory Compliance', 'Global Supply', 'R&D Excellence', 'Custom Synthesis', 'GMP Certified', 'Innovation'].map((item, index) => (
                <span key={index} className="flex items-center mx-8">
                  <i className="ri-sparkling-line text-white mr-3"></i>
                  <span className="text-white font-medium text-sm tracking-wide">{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

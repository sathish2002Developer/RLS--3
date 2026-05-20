
import { Link } from 'react-router-dom';

export default function ModeproHero() {
  return (
    <section className="relative min-h-[85vh] flex items-end overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://modepro.co.in/images/banner3.jpg')`
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#282668]/90 via-[#282668]/70 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#282668]/60 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-white/80 text-sm mb-8" data-aos="fade-up">
          <Link to="/" className="hover:text-[#e6692c] transition-colors cursor-pointer">Home</Link>
          <span>–</span>
          <Link to="/about" className="hover:text-[#e6692c] transition-colors cursor-pointer">About</Link>
          <span>–</span>
          <span className="text-[#e6692c]">Modepro</span>
        </div>

        {/* Badge */}
        <div 
          className="inline-block px-4 py-2 border border-[#e6692c]/60 rounded-full text-[#e6692c] text-xs tracking-widest uppercase mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Advanced Intermediates
        </div>

        {/* Main Title */}
        <h1 
          className="text-7xl md:text-8xl lg:text-9xl font-light text-white tracking-wider mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Modepro
        </h1>

        {/* Tagline */}
        <p 
          className="text-xl md:text-2xl text-white/90 font-light max-w-2xl leading-relaxed mb-10"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Pioneering Complex Molecular Synthesis for Pharmaceutical Innovation
        </p>

        {/* CTA Button */}
        <a 
          href="#overview"
          className="inline-flex items-center gap-4 bg-white text-[#282668] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <span>Discover Our Expertise</span>
          <span className="w-10 h-10 flex items-center justify-center bg-[#282668] text-white rounded-full group-hover:bg-[#e6692c] transition-colors">
            <i className="ri-arrow-down-line"></i>
          </span>
        </a>
      </div>

      {/* Scrolling Ticker */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#e6692c] py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center">
              {['Molecular Synthesis', 'Complex Chemistry', 'Process Development', 'Scale-Up Excellence', 'Custom Solutions', 'Quality Control', 'Innovation', 'Global Supply'].map((item, index) => (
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
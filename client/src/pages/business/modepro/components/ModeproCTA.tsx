
import { Link } from 'react-router-dom';

export default function ModeproCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="relative rounded-3xl overflow-hidden"
          data-aos="fade-up"
        >
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20chemistry%20laboratory%20partnership%20collaboration%20scientists%20working%20together%20professional%20environment%20clean%20bright%20lighting%20pharmaceutical%20research%20teamwork&width=1400&height=500&seq=modepro-cta-001&orientation=landscape')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#282668]/95 via-[#282668]/80 to-[#282668]/60"></div>

          {/* Content */}
          <div className="relative z-10 px-8 md:px-16 py-16 md:py-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Partner with Modepro for Your Intermediate Needs
              </h2>
              <p className="text-white/80 leading-relaxed mb-8">
                Whether you need catalog intermediates or custom synthesis solutions, our team is ready to support your pharmaceutical development programs with expertise and reliability.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 bg-white text-[#282668] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <i className="ri-arrow-right-line"></i>
                </Link>
                <a
                  href="mailto:info@refexlifesciences.com"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-mail-line"></i>
                  <span>info@refexlifesciences.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

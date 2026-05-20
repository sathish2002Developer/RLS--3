
import { Link } from 'react-router-dom';

export default function RLFCCTA() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20pharmaceutical%20research%20laboratory%20panoramic%20view%20scientists%20working%20advanced%20equipment%20blue%20ambient%20lighting%20professional%20clean%20environment%20high%20tech%20facility&width=1920&height=1080&seq=rlfc-cta-001&orientation=landscape')`
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#282668]/80"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight"
              data-aos="fade-up"
            >
              Partner with RLFC
            </h2>
            <p 
              className="text-white/80 text-lg leading-relaxed mb-8"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Connect with our API experts to discuss your pharmaceutical needs. Whether you require custom synthesis, scale-up services, or reliable API supply, we are here to support your success.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-4 bg-white text-[#282668] px-8 py-4 rounded-full font-medium hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <span>Start Conversation</span>
              <span className="w-10 h-10 flex items-center justify-center bg-[#282668] text-white rounded-full group-hover:bg-[#1f1d4f] transition-colors">
                <i className="ri-arrow-right-line"></i>
              </span>
            </Link>
          </div>

          {/* Right Content - Contact Info */}
          <div 
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Location</h4>
                  <p className="text-white/70 text-sm">Chennai, Tamil Nadu, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <i className="ri-mail-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <p className="text-white/70 text-sm">info@refexlifesciences.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Phone</h4>
                  <p className="text-white/70 text-sm">+91 44 4567 8900</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

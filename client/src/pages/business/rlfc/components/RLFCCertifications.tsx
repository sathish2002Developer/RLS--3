
export default function RLFCCertifications() {
  const certifications = [
    { name: 'US FDA', description: 'United States Food and Drug Administration Approved' },
    { name: 'EU GMP', description: 'European Union Good Manufacturing Practice Certified' },
    { name: 'WHO GMP', description: 'World Health Organization GMP Prequalified' },
    { name: 'ISO 9001', description: 'Quality Management System Certified' },
    { name: 'ISO 14001', description: 'Environmental Management System Certified' },
    { name: 'PMDA', description: 'Japan Pharmaceuticals and Medical Devices Agency' },
  ];

  return (
    <section className="py-24 bg-[#fff4ef]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span 
              className="inline-block px-4 py-2 bg-white text-[#e6692c] text-sm font-medium rounded-full mb-4"
              data-aos="fade-up"
            >
              Quality Assurance
            </span>
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#282668] mb-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Global Certifications &amp; Regulatory Approvals
            </h2>
            <p 
              className="text-gray-600 leading-relaxed mb-8"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              RLFC maintains the highest standards of quality and compliance, holding certifications from major regulatory bodies worldwide. Our commitment to excellence ensures that every API we manufacture meets or exceeds international pharmacopeial standards.
            </p>

            {/* Certifications Grid */}
            <div className="grid grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-4 hover:shadow-lg transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 50}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#e6692c]/10 flex items-center justify-center">
                      <i className="ri-checkbox-circle-fill text-[#e6692c] text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#282668] text-sm">{cert.name}</h4>
                      <p className="text-xs text-gray-500 line-clamp-1">{cert.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div 
            className="relative"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div className="w-full h-[500px] rounded-3xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=Pharmaceutical%20manufacturing%20facility%20exterior%20modern%20building%20clean%20architecture%20blue%20sky%20professional%20corporate%20pharmaceutical%20company%20headquarters&width=800&height=600&seq=rlfc-facility-1&orientation=landscape"
                alt="RLFC Manufacturing Facility"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#e6692c] flex items-center justify-center">
                  <i className="ri-award-fill text-white text-3xl"></i>
                </div>
                <div>
                  <span className="text-3xl font-bold text-[#282668]">40+</span>
                  <p className="text-sm text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

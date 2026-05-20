
export default function ExtrovisCapabilities() {
  const capabilities = [
    {
      icon: 'ri-add-line',
      title: 'R&D Excellence',
      description: 'Next-generation drug-device combinations, advanced delivery systems, peptides, sterile injectables, and platform technologies engineered to solve clinical and patient pain points.'
    },
    {
      icon: 'ri-global-line',
      title: 'Global Manufacturing',
      description: 'USFDA- and EU-GMP-approved facilities delivering high-containment manufacturing, sterile antibiotics, oncology formulations, and specialized dosage forms at global scale.'
    },
    {
      icon: 'ri-search-line',
      title: 'Strategic Partnership',
      description: 'Collaborative models built around speed, flexibility, and reliability — empowering our partners to accelerate development and global market access.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Capabilities Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {capabilities.map((cap, index) => (
            <div
              key={index}
              className="text-center group"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-[#282668] flex items-center justify-center group-hover:border-[#e6692c] group-hover:bg-[#e6692c] transition-all duration-300">
                  <i className={`${cap.icon} text-2xl text-[#282668] group-hover:text-white transition-colors`}></i>
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#282668] mb-4 uppercase tracking-wide">{cap.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>

        {/* Decorative Dots */}
        <div className="flex justify-center gap-2 mb-16" data-aos="fade-up">
          <div className="w-3 h-3 bg-[#e6692c] transform rotate-45"></div>
          <div className="w-3 h-3 bg-[#e6692c] transform rotate-45"></div>
          <div className="w-3 h-3 bg-[#e6692c] transform rotate-45"></div>
        </div>

        {/* Advancing Medicine Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-light text-[#282668] mb-4">
            Advancing Medicine
          </h2>
          <p className="text-2xl text-[#e6692c] font-light">
            Innovating to improve lives
          </p>
        </div>

        {/* Decorative Line */}
        <div className="flex justify-center items-center gap-1 mb-16 overflow-hidden" data-aos="fade-up">
          {[...Array(26)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-[#e6692c] transform rotate-45 flex-shrink-0"></div>
          ))}
        </div>
      </div>
    </section>
  );
}

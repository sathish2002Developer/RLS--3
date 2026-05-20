
export default function RLFCCapabilities() {
  const capabilities = [
    {
      title: 'Advanced Synthesis',
      description: 'Complex molecule synthesis capabilities including chiral chemistry, heterocyclic chemistry, and multi-step synthesis routes.',
      image: 'https://readdy.ai/api/search-image?query=Pharmaceutical%20chemical%20synthesis%20laboratory%20equipment%20glass%20reactors%20blue%20lighting%20modern%20clean%20room%20environment%20professional%20setting&width=600&height=400&seq=rlfc-cap-1&orientation=landscape',
      featured: true
    },
    {
      title: 'Quality Assurance',
      description: 'Rigorous quality control with advanced analytical instruments ensuring every batch meets global pharmacopeial standards.',
      image: 'https://readdy.ai/api/search-image?query=Pharmaceutical%20quality%20control%20laboratory%20HPLC%20equipment%20analytical%20instruments%20scientist%20testing%20samples%20modern%20lab&width=600&height=400&seq=rlfc-cap-2&orientation=landscape'
    },
    {
      title: 'Regulatory Compliance',
      description: 'Full compliance with US FDA, EU GMP, WHO, and other international regulatory requirements.',
      image: 'https://readdy.ai/api/search-image?query=Pharmaceutical%20documentation%20regulatory%20compliance%20certificates%20professional%20office%20setting%20quality%20management%20system&width=600&height=400&seq=rlfc-cap-3&orientation=landscape'
    }
  ];

  return (
    <section className="py-24 bg-[#fff4ef]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#282668]"
            data-aos="fade-up"
          >
            Our API Capabilities
          </h2>
          <p 
            className="text-gray-600 max-w-md leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Delivering pharmaceutical excellence through cutting-edge technology, stringent quality standards, and comprehensive regulatory compliance across all our manufacturing processes.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Card - Larger */}
          <div 
            className="bg-white rounded-3xl p-8 hover:shadow-xl transition-all duration-300"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="relative mb-6">
              <span className="absolute top-4 left-4 bg-[#e6692c] text-white text-xs px-3 py-1 rounded-full z-10">
                Featured
              </span>
              <div className="w-full h-64 rounded-2xl overflow-hidden">
                <img 
                  src={capabilities[0].image}
                  alt={capabilities[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-[#282668] mb-3">{capabilities[0].title}</h3>
            <p className="text-gray-600 leading-relaxed">{capabilities[0].description}</p>
          </div>

          {/* Right Column - Two Stacked Cards */}
          <div className="space-y-8">
            {capabilities.slice(1).map((cap, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6"
                data-aos="fade-up"
                data-aos-delay={150 + index * 50}
              >
                <div className="w-full md:w-48 h-40 rounded-xl overflow-hidden flex-shrink-0">
                  <img 
                    src={cap.image}
                    alt={cap.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-[#282668] mb-2">{cap.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{cap.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

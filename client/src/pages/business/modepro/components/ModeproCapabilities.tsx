
export default function ModeproCapabilities() {
  const capabilities = [
    {
      title: 'Complex Molecular Synthesis',
      description: 'Expertise in multi-step synthesis of complex molecules, including chiral compounds, heterocyclic structures, and stereoselective reactions.',
      image: 'https://readdy.ai/api/search-image?query=Complex%20molecular%20structure%203D%20visualization%20chemistry%20bonds%20atoms%20scientific%20illustration%20clean%20white%20background%20pharmaceutical%20research&width=600&height=400&seq=modepro-cap-001&orientation=landscape'
    },
    {
      title: 'Process Development',
      description: 'Innovative process development and optimization to achieve efficient, scalable, and cost-effective manufacturing routes.',
      image: 'https://readdy.ai/api/search-image?query=Chemical%20process%20development%20laboratory%20equipment%20reaction%20vessels%20monitoring%20systems%20scientific%20research%20facility%20clean%20modern%20environment&width=600&height=400&seq=modepro-cap-002&orientation=landscape'
    },
    {
      title: 'Scale-Up Excellence',
      description: 'Seamless transition from lab-scale to commercial production with robust process validation and quality assurance.',
      image: 'https://readdy.ai/api/search-image?query=Industrial%20scale%20chemical%20manufacturing%20facility%20large%20reactors%20stainless%20steel%20equipment%20pharmaceutical%20production%20clean%20professional%20environment&width=600&height=400&seq=modepro-cap-003&orientation=landscape'
    }
  ];

  return (
    <section className="py-24 bg-[#f4f4fb]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm text-gray-500 tracking-wide" data-aos="fade-up">
            /our-capabilities
          </span>
          <h2
            className="text-4xl md:text-5xl font-light text-[#282668] mt-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Intermediate Manufacturing Capabilities
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Our state-of-the-art facilities and expert team deliver exceptional quality across all aspects of intermediate production.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {capabilities.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#282668] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

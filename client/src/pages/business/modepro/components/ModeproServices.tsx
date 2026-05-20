
export default function ModeproServices() {
  const services = [
    {
      title: 'Custom Synthesis',
      description: 'Tailored synthesis of complex intermediates based on your specific requirements, from milligrams to metric tons.',
      features: ['Route scouting', 'Process optimization', 'Scale-up development', 'Technology transfer']
    },
    {
      title: 'Contract Manufacturing',
      description: 'Reliable contract manufacturing services with flexible capacity and stringent quality controls.',
      features: ['GMP compliance', 'Dedicated facilities', 'Supply chain security', 'Regulatory support']
    },
    {
      title: 'R&D Partnership',
      description: 'Collaborative research partnerships to accelerate your drug development programs.',
      features: ['Early-stage support', 'Process research', 'Analytical development', 'IP protection']
    }
  ];

  return (
    <section className="py-24 bg-[#f4f4fb]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm text-gray-500 tracking-wide" data-aos="fade-up">
            /our-services
          </span>
          <h2
            className="text-4xl md:text-5xl font-light text-[#282668] mt-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Partnership Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Flexible engagement models designed to support your pharmaceutical development journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#e6692c] text-white rounded-xl mb-6">
                <span className="text-xl font-bold">0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#282668] mb-4">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-600">
                    <i className="ri-check-line text-[#e6692c]"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

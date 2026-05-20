
export default function ExtrovisServices() {
  const services = [
    {
      title: 'Research',
      description: 'Our research centres operate at the heart of new and differentiated FDFs, APIs and Intermediates, with strategy and development teams in India, the EU and US.',
      image: 'https://www.extrovis.com/images/home/extrovis-group-1.png'
    },
    {
      title: 'Manufacturing',
      description: 'Extrovis Group operates a worldwide network of state-of-the-art manufacturing facilities that comply with the highest international quality standards and accreditations from all major global regulatory bodies.',
      image: 'https://www.extrovis.com/images/home/extrovis-group-2.png'
    },
    {
      title: 'Commercial',
      description: 'A global supply chain with an international customer care hub and local capabilities for key activities guarantees that we can deliver innovative solutions improving compliance and convenience.',
      image: 'https://www.extrovis.com/images/home/extrovis-group-3.png'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="text-center"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              <h3 className="text-lg font-bold text-[#282668] mb-6 uppercase tracking-widest">{service.title}</h3>

              {/* Image */}
              <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

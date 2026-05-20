
export default function ExtrovisOverview() {
  const cards = [
    {
      title: 'Healthcare-Centric Innovation',
      description: 'We focus on creating solutions that improve treatment delivery and practical use for patients and healthcare providers.',
      image: 'https://www.extrovis.com/images/home/our-way-bg-2.png'
    },
    {
      title: 'Partnership with Purpose',
      description: 'We collaborate with global pharmaceutical companies through long-term, strategic alliances grounded in shared responsibility.',
      image: 'https://www.extrovis.com/images/home/our-way-bg-4.png'
    },
    {
      title: 'Excellence in Specialty Manufacturing',
      description: 'We are committed to high-value, high-precision therapeutic categories where quality and continuity are critical.',
      image: 'https://www.extrovis.com/images/home/our-way-bg-3.png'
    }
  ];

  return (
    <section id="overview" className="py-0 bg-[#282668]">
      {/* Cards Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-0">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative h-80 overflow-hidden group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              {/* Background Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#282668] via-[#282668]/60 to-transparent"></div>

              {/* Diagonal Accent */}
              <div
                className="absolute bottom-0 left-0 w-full h-24"
                style={{
                  background: index === 0 ? 'linear-gradient(135deg, #e6692c 0%, #e6692c 50%, transparent 50%)' :
                              index === 1 ? 'linear-gradient(135deg, #282668 0%, #282668 50%, transparent 50%)' :
                              'linear-gradient(135deg, #e6692c 0%, #e6692c 50%, transparent 50%)',
                  opacity: 0.9
                }}
              ></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-lg font-bold mb-2 uppercase tracking-wide">{card.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase tracking-wide"
          data-aos="fade-up"
        >
          At the Heart of Evolving Therapies
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div data-aos="fade-up" data-aos-delay="100">
            <p className="text-white/80 leading-relaxed mb-6">
              Extrovis is an Indo-Swiss global CRDMO committed to the successful delivery of innovative and complex therapeutics to patients worldwide. Our global team of scientific and manufacturing experts brings decades of experience, supported by state-of-the-art manufacturing infrastructure across India, Europe, and the United States.
            </p>
            <p className="text-white/80 leading-relaxed mb-6">
              Extrovis partners with customers to meet the evolving expectations of regulatory and government agencies, while effectively navigating supply-chain complexities in global markets.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <p className="text-white/80 leading-relaxed mb-6">
              Our capabilities span sterile antibiotics (APIs and dosage forms), cytotoxic formulations (OSDs, injectables, and topicals), and female hormone products, serving regulated markets across the globe.
            </p>
            <p className="text-white/70 font-semibold">
              We enable safer, smarter, and more accessible medicines – from molecule to market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

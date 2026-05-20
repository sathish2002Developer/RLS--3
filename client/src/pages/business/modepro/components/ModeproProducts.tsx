
export default function ModeproProducts() {
  const categories = [
    {
      name: 'Chiral Intermediates',
      description: 'High-purity chiral building blocks for stereoselective drug synthesis',
      icon: 'ri-contrast-2-line'
    },
    {
      name: 'Heterocyclic Compounds',
      description: 'Complex heterocyclic structures for diverse therapeutic applications',
      icon: 'ri-shape-line'
    },
    {
      name: 'Fluorinated Intermediates',
      description: 'Specialized fluorine chemistry for enhanced drug properties',
      icon: 'ri-bubble-chart-line'
    },
    {
      name: 'Peptide Building Blocks',
      description: 'Protected amino acids and coupling reagents for peptide synthesis',
      icon: 'ri-links-line'
    },
    {
      name: 'Boronic Acids & Esters',
      description: 'Key intermediates for cross-coupling reactions in drug discovery',
      icon: 'ri-git-merge-line'
    },
    {
      name: 'Custom Intermediates',
      description: 'Tailored synthesis solutions for unique pharmaceutical requirements',
      icon: 'ri-settings-4-line'
    }
  ];

  const stats = [
    { value: '200+', label: 'Catalog Products' },
    { value: '50+', label: 'Custom Projects/Year' },
    { value: '99.5%', label: 'Average Purity' },
    { value: '24/7', label: 'Technical Support' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm text-gray-500 tracking-wide" data-aos="fade-up">
            /product-portfolio
          </span>
          <h2
            className="text-4xl md:text-5xl font-light text-[#282668] mt-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Intermediate Categories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Comprehensive portfolio of advanced intermediates serving diverse pharmaceutical applications worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-[#f4f4fb] rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              <div className="w-14 h-14 flex items-center justify-center bg-[#282668] text-white rounded-xl mb-4 group-hover:scale-110 transition-transform">
                <i className={`${category.icon} text-2xl`}></i>
              </div>
              <h3 className="text-lg font-semibold text-[#282668] mb-2">{category.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div
          className="mt-16 bg-[#282668] rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <span className="text-3xl md:text-4xl font-bold text-[#e6692c] block mb-2">{stat.value}</span>
              <span className="text-white/70 text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

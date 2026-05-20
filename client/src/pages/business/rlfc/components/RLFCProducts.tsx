
export default function RLFCProducts() {
  const products = [
    {
      category: 'Cardiovascular',
      items: ['Atorvastatin', 'Rosuvastatin', 'Losartan', 'Telmisartan'],
      icon: 'ri-heart-pulse-line',
    },
    {
      category: 'Anti-Diabetic',
      items: ['Metformin', 'Sitagliptin', 'Glimepiride', 'Vildagliptin'],
      icon: 'ri-drop-line',
    },
    {
      category: 'Anti-Infective',
      items: ['Azithromycin', 'Ciprofloxacin', 'Levofloxacin', 'Moxifloxacin'],
      icon: 'ri-shield-cross-line',
    },
    {
      category: 'CNS',
      items: ['Escitalopram', 'Sertraline', 'Duloxetine', 'Pregabalin'],
      icon: 'ri-brain-line',
    },
    {
      category: 'Gastrointestinal',
      items: ['Omeprazole', 'Pantoprazole', 'Esomeprazole', 'Rabeprazole'],
      icon: 'ri-capsule-line',
    },
    {
      category: 'Oncology',
      items: ['Imatinib', 'Gefitinib', 'Erlotinib', 'Capecitabine'],
      icon: 'ri-microscope-line',
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className="inline-block px-4 py-2 bg-[#fff4ef] text-[#e6692c] text-sm font-medium rounded-full mb-4"
            data-aos="fade-up"
          >
            Product Portfolio
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#282668] mb-4"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Therapeutic Categories
          </h2>
          <p 
            className="text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Our diverse API portfolio spans multiple therapeutic areas, serving pharmaceutical companies worldwide with high-quality active ingredients.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-[#fff4ef] rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={100 + index * 50}
            >
              <div className="w-14 h-14 rounded-xl bg-[#e6692c]/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                <i className={`${product.icon} text-2xl text-[#e6692c]`}></i>
              </div>
              <h3 className="text-xl font-bold text-[#282668] mb-3">{product.category}</h3>
              <ul className="space-y-2">
                {product.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e6692c]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div 
          className="mt-16 bg-[#282668] rounded-3xl p-8 md:p-12"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="text-4xl md:text-5xl font-bold text-[#e6692c] block mb-2">500+</span>
              <span className="text-white/70 text-sm">APIs in Portfolio</span>
            </div>
            <div>
              <span className="text-4xl md:text-5xl font-bold text-[#e6692c] block mb-2">6</span>
              <span className="text-white/70 text-sm">Therapeutic Areas</span>
            </div>
            <div>
              <span className="text-4xl md:text-5xl font-bold text-[#e6692c] block mb-2">100+</span>
              <span className="text-white/70 text-sm">DMFs Filed</span>
            </div>
            <div>
              <span className="text-4xl md:text-5xl font-bold text-[#e6692c] block mb-2">50+</span>
              <span className="text-white/70 text-sm">Countries Supplied</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

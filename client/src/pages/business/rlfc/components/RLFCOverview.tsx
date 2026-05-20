
export default function RLFCOverview() {
  const achievements = [
    { number: '500+', label: 'APIs Developed' },
    { number: '40+', label: 'Years Experience' },
    { number: '50+', label: 'Countries Served' },
    { number: '15+', label: 'Certifications' },
  ];

  return (
    <section id="overview" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left Content - 3 columns */}
          <div className="lg:col-span-3">
            <span 
              className="text-sm text-gray-500 tracking-wide"
              data-aos="fade-up"
            >
              /about-rlfc
            </span>
            
            <h2 
              className="text-4xl md:text-5xl font-light text-[#282668] mt-4 mb-8 leading-tight"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Pioneering API Manufacturing Excellence Since 1984
            </h2>

            <div className="space-y-6 text-gray-600 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
              <p>
                RLFC (Refex Life Sciences Fine Chemicals) stands as a beacon of pharmaceutical excellence with over four decades of expertise in Active Pharmaceutical Ingredient (API) manufacturing. Our journey began in 1984 with a vision to deliver world-class APIs that meet the highest standards of quality, safety, and efficacy.
              </p>
              <p>
                Today, RLFC is recognized globally as a trusted partner for pharmaceutical companies seeking reliable, high-quality APIs. Our state-of-the-art manufacturing facilities, combined with our unwavering commitment to innovation, have positioned us at the forefront of the pharmaceutical industry.
              </p>
              <p>
                We specialize in complex chemistry solutions, offering a diverse portfolio of APIs across multiple therapeutic categories including cardiovascular, anti-diabetic, anti-infective, and central nervous system medications. Our expertise extends to handling challenging molecules and developing cost-effective synthesis routes.
              </p>
            </div>

            {/* Team Avatars */}
            <div className="flex items-center gap-4 mt-10" data-aos="fade-up" data-aos-delay="300">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-gray-200"
                  >
                    <img 
                      src={`https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20scientist%20portrait%20headshot%20lab%20coat%20friendly%20expression%20clean%20background%20corporate%20photo&width=100&height=100&seq=rlfc-team-${i}&orientation=squarish`}
                      alt={`Team member ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Led by <span className="font-semibold text-[#282668]">200+</span> pharmaceutical scientists
              </p>
            </div>
          </div>

          {/* Right Content - 2 columns */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="200">
              {achievements.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#fff4ef] rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <span className="text-4xl font-bold text-[#e6692c] block mb-2">{item.number}</span>
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Logo */}
            <div className="mt-8 bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="300">
              <img 
                src="https://refexlifesciences.com/assets/RLFC-web-DNwvt2Dr.png"
                alt="RLFC Logo"
                className="w-full max-w-[200px] mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

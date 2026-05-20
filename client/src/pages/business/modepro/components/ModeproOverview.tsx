
export default function ModeproOverview() {
  const achievements = [
    { number: '200+', label: 'Intermediates' },
    { number: '25+', label: 'Years Expertise' },
    { number: '40+', label: 'Global Partners' },
    { number: '99.5%', label: 'Purity Standards' },
  ];

  return (
    <section id="overview" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left Content - 3 columns */}
          <div className="lg:col-span-3">
            <span className="text-sm text-gray-500 tracking-wide" data-aos="fade-up">
              /about-modepro
            </span>
            <h2
              className="text-4xl md:text-5xl font-light text-[#282668] mt-4 mb-8 leading-tight"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Advanced Intermediates for Next-Generation Pharmaceuticals
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
              <p>
                Modepro represents the cutting edge of pharmaceutical intermediate manufacturing, specializing in complex molecular synthesis that powers the global pharmaceutical industry. Our expertise lies in developing and producing high-quality intermediates that serve as essential building blocks for life-saving medications.
              </p>
              <p>
                With a focus on innovation and precision chemistry, Modepro has established itself as a trusted partner for pharmaceutical companies worldwide. Our advanced synthesis capabilities enable us to tackle the most challenging molecular structures, delivering intermediates with exceptional purity and consistency.
              </p>
              <p>
                We pride ourselves on our ability to scale complex chemistry from laboratory to commercial production while maintaining the highest quality standards. Our team of expert chemists and engineers work collaboratively to develop efficient, cost-effective synthesis routes that meet the evolving needs of the pharmaceutical industry.
              </p>
            </div>
            {/* Team Avatars */}
            <div className="flex items-center gap-4 mt-10" data-aos="fade-up" data-aos-delay="300">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                    <img
                      src={`https://readdy.ai/api/search-image?query=Professional%20chemist%20scientist%20portrait%20headshot%20lab%20coat%20safety%20glasses%20friendly%20expression%20clean%20background%20corporate%20photo&width=100&height=100&seq=modepro-team-${i}&orientation=squarish`}
                      alt={`Team member ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Led by <span className="font-semibold text-[#282668]">150+</span> expert chemists & engineers
              </p>
            </div>
          </div>

          {/* Right Content - 2 columns */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="200">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#f4f4fb] rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <span className="text-4xl font-bold text-[#282668] block mb-2">{item.number}</span>
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>
            {/* Logo */}
            <div className="mt-8 bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="300">
              <img
                src="https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png"
                alt="Modepro Logo"
                className="w-full max-w-[200px] mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

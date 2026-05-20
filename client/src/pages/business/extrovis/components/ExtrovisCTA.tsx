
import { useState } from 'react';

export default function ExtrovisCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-6 uppercase tracking-wide">
              Get in touch
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Whether you would like to explore the future of medicine or learn more about our global network and innovative solutions, use this form to send us your name and e-mail address.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our customer service team will be in contact soon.
            </p>
          </div>

          {/* Right Form */}
          <div data-aos="fade-up" data-aos-delay="200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1a2b4a] mb-2">Full name</label>
                <input 
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-0 py-3 border-b-2 border-gray-200 focus:border-[#ee6a31] outline-none transition-colors bg-transparent text-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1a2b4a] mb-2">E-mail address</label>
                <input 
                  type="email"
                  placeholder="Your e-mail"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-0 py-3 border-b-2 border-gray-200 focus:border-[#ee6a31] outline-none transition-colors bg-transparent text-gray-700"
                />
              </div>
              <button 
                type="submit"
                className="bg-[#ee6a31] text-white px-10 py-4 font-semibold text-sm uppercase tracking-wider hover:bg-[#d55a25] transition-colors cursor-pointer whitespace-nowrap"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        {/* Decorative Image */}
        <div className="mt-16 relative" data-aos="fade-up">
          <div className="absolute -top-20 right-0 w-64 h-64 opacity-20">
            <svg viewBox="0 0 200 200" fill="none">
              <path d="M0 100L100 0L200 100L100 200Z" fill="#ee6a31"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    { name: 'Jenny Wilson', role: 'Lab Supervisor', image: 'https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/author-1.jpg', quote: "You'll meet with our scientific advisor to define your research goals, scope, and budget. You'll meet with our scientific advisors to define your research." },
    { name: 'Grace Martin', role: 'Lab Supervisor', image: 'https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/author-6.jpg', quote: "You'll meet with our scientific advisor to define your research goals, scope, and budget. You'll meet with our scientific advisors to define your research." },
    { name: 'Emma Davis', role: 'Project Coordinator', image: 'https://demo.awaikenthemes.com/labrix/wp-content/uploads/2025/06/author-3.jpg', quote: "You'll meet with our scientific advisor to define your research goals, scope, and budget. You'll meet with our scientific advisors to define your research." },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      {/* Bubble Background */}
      <BubbleBackground count={12} minRadius={14} maxRadius={60} opacity={0.09} colors={['rgba(230,105,44,', 'rgba(123,191,69,']} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">Our Testimonials</span>
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-6 leading-tight" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
            What Our Clients Say<br />
            <span className="text-[#7bbf45]">About Their Experience</span>
          </h2>
        </div>

        {/* Decorative Dots */}
        <div className="flex justify-center gap-2 mb-12" data-aos="zoom-in" data-aos-delay="200">
          <div className="w-3 h-3 bg-[#e6692c] transform rotate-45" />
          <div className="w-3 h-3 bg-[#7bbf45] transform rotate-45" />
          <div className="w-3 h-3 bg-[#e6692c] transform rotate-45" />
        </div>

        {/* Testimonial Card */}
        <div className="relative max-w-4xl mx-auto" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          <div className="grid md:grid-cols-2 overflow-hidden rounded-2xl shadow-xl border border-[#1a2b4a]/06">
            {/* Image */}
            <div className="relative h-64 md:h-auto overflow-hidden">
              <img src={testimonials[currentSlide].image} alt={testimonials[currentSlide].name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#7bbf45]/10" />
            </div>

            {/* Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
              <div className="mb-6">
                <div className="w-12 h-12 bg-[#e6692c] rounded-xl flex items-center justify-center">
                  <i className="ri-double-quotes-l text-white text-2xl" />
                </div>
              </div>

              <p className="text-[#1a2b4a]/60 text-base leading-relaxed mb-8">{testimonials[currentSlide].quote}</p>

              <div className="border-t-2 border-[#e6692c] pt-6 w-16 mb-4" />

              <h4 className="text-lg font-bold text-[#1a2b4a] uppercase tracking-wide mb-1">{testimonials[currentSlide].name}</h4>
              <p className="text-[#7bbf45] text-sm font-medium">{testimonials[currentSlide].role}</p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button onClick={prevSlide} className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 w-12 h-12 border-2 border-[#1a2b4a]/20 rounded-xl flex items-center justify-center hover:border-[#e6692c] hover:bg-[#e6692c] hover:text-white transition-all duration-300 cursor-pointer text-[#1a2b4a] bg-white shadow-md" aria-label="Previous testimonial">
            <i className="ri-arrow-left-line text-xl" />
          </button>
          <button onClick={nextSlide} className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 w-12 h-12 border-2 border-[#1a2b4a]/20 rounded-xl flex items-center justify-center hover:border-[#e6692c] hover:bg-[#e6692c] hover:text-white transition-all duration-300 cursor-pointer text-[#1a2b4a] bg-white shadow-md" aria-label="Next testimonial">
            <i className="ri-arrow-right-line text-xl" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-3 mt-8" data-aos="fade-up" data-aos-delay="400">
          {testimonials.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 transform rotate-45 transition-all duration-300 cursor-pointer ${currentSlide === index ? 'bg-[#e6692c] scale-125' : 'bg-[#1a2b4a]/15 hover:bg-[#1a2b4a]/30'}`} aria-label={`Go to slide ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

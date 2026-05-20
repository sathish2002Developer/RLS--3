import { useState } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: 'ri-map-pin-fill',
      title: 'Visit Our Lab',
      content: '123 Science Park, Research District, Tech City, TC 12345'
    },
    {
      icon: 'ri-phone-fill',
      title: 'Call Us',
      content: '+1 (555) 123-4567'
    },
    {
      icon: 'ri-mail-fill',
      title: 'Email Us',
      content: 'contact@labrix.com'
    },
    {
      icon: 'ri-time-fill',
      title: 'Working Hours',
      content: 'Mon - Fri: 10:00 AM - 07:00 PM'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      {/* Bubble Background */}
      <BubbleBackground count={12} minRadius={14} maxRadius={62} opacity={0.09} colors={['rgba(230,105,44,', 'rgba(123,191,69,']} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.3em] uppercase">Get In Touch</span>
            <div className="w-2 h-2 rounded-full bg-[#e6692c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-6 leading-tight" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
            Let&apos;s Discuss Your<br /><span className="text-[#7bbf45]">Research Needs</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div data-aos="fade-right" data-aos-duration="1000">
            <p className="text-[#1a2b4a]/60 leading-relaxed mb-10">
              Whether you need laboratory testing, custom research, or scientific consultation, our team is ready to help you achieve your goals with precision and expertise.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group cursor-pointer" data-aos="fade-right" data-aos-duration="800" data-aos-delay={200 + index * 100}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105 ${index % 2 === 0 ? 'bg-[#e6692c]/10 border-2 border-[#e6692c]/20 group-hover:bg-[#e6692c] group-hover:border-[#e6692c]' : 'bg-[#7bbf45]/10 border-2 border-[#7bbf45]/20 group-hover:bg-[#7bbf45] group-hover:border-[#7bbf45]'}`}>
                    <i className={`${item.icon} text-xl transition-colors ${index % 2 === 0 ? 'text-[#e6692c] group-hover:text-white' : 'text-[#7bbf45] group-hover:text-white'}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a2b4a] text-sm uppercase tracking-wide mb-1">{item.title}</h3>
                    <p className="text-[#1a2b4a]/55 text-sm">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-10 flex gap-4" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
              {['ri-facebook-fill', 'ri-twitter-fill', 'ri-linkedin-fill', 'ri-instagram-fill'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border-2 border-[#1a2b4a]/15 rounded-lg flex items-center justify-center hover:border-[#e6692c] hover:bg-[#e6692c] hover:text-white transition-all duration-300 cursor-pointer text-[#1a2b4a]/50">
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-[#1a2b4a]/06">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-[#1a2b4a] uppercase tracking-wide mb-3">Your Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-0 py-3 bg-transparent border-b-2 border-[#1a2b4a]/15 focus:border-[#e6692c] focus:outline-none transition-colors text-sm text-[#1a2b4a]" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-[#1a2b4a] uppercase tracking-wide mb-3">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-0 py-3 bg-transparent border-b-2 border-[#1a2b4a]/15 focus:border-[#e6692c] focus:outline-none transition-colors text-sm text-[#1a2b4a]" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-[#1a2b4a] uppercase tracking-wide mb-3">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-0 py-3 bg-transparent border-b-2 border-[#1a2b4a]/15 focus:border-[#e6692c] focus:outline-none transition-colors text-sm text-[#1a2b4a]" placeholder="+1 (555) 000-0000" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-[#1a2b4a] uppercase tracking-wide mb-3">Subject</label>
                  <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-0 py-3 bg-transparent border-b-2 border-[#1a2b4a]/15 focus:border-[#e6692c] focus:outline-none transition-colors text-sm text-[#1a2b4a]" placeholder="Research Inquiry" />
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-bold text-[#1a2b4a] uppercase tracking-wide mb-3">Your Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} maxLength={500} className="w-full px-0 py-3 bg-transparent border-b-2 border-[#1a2b4a]/15 focus:border-[#e6692c] focus:outline-none transition-colors resize-none text-sm text-[#1a2b4a]" placeholder="Tell us about your research needs..." />
                <p className="text-xs text-[#1a2b4a]/35 mt-2">{formData.message.length}/500 characters</p>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full px-8 py-4 bg-[#e6692c] text-white text-sm font-bold uppercase tracking-wider hover:bg-[#cf5a22] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer rounded-lg shadow-lg shadow-[#e6692c]/20">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitStatus === 'success' && (
                <div className="mt-4 p-4 bg-[#7bbf45]/8 border-l-4 border-[#7bbf45] rounded-r-lg">
                  <p className="text-sm text-[#7bbf45] font-medium">Thank you! Your message has been sent successfully.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Home', action: () => scrollToSection('hero') },
    { label: 'About Us', action: () => scrollToSection('about') },
    { label: 'Services', action: () => scrollToSection('services') },
    { label: 'Contact', action: () => scrollToSection('contact') }
  ];

  const businessLinks = [
    { label: 'Modepro', href: '/business/modepro' },
    { label: 'RLFC', href: '/business/rlfc' },
    { label: 'Extrovis', href: '/business/extrovis' }
  ];

  const serviceLinks = [
    'Chemical Safety',
    'Materials Science',
    'Molecular Research',
    'Biomedical Research'
  ];

  return (
    <footer style={{ background: 'linear-gradient(135deg, #fff7f2 0%, #ffe8d6 50%, #fff3e8 100%)' }} className="relative overflow-hidden border-t border-orange-100">
      {/* Bubble Background */}
      <BubbleBackground count={14} minRadius={14} maxRadius={65} opacity={0.10} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(255,180,100,']} />

      {/* Main Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div data-aos="fade-up" data-aos-duration="800">
            <img src="https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/d14198072d3dd04ee77bd7d7269d6d78.jpeg" alt="Refex Life Sciences Logo" className="h-12 w-auto mb-6" />
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Our website serves as a comprehensive hub for researchers, institutions, and partners seeking cutting-edge scientific solutions.
            </p>
            <div className="flex gap-3">
              {['ri-facebook-fill', 'ri-twitter-fill', 'ri-linkedin-fill', 'ri-instagram-fill'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-orange-200 rounded-lg flex items-center justify-center hover:border-[#e6692c] hover:bg-[#e6692c] transition-all duration-300 cursor-pointer text-[#e6692c] hover:text-white">
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
            <h3 className="text-gray-800 font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <button onClick={link.action} className="text-gray-500 hover:text-[#e6692c] text-sm transition-colors cursor-pointer">{link.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Businesses */}
          <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            <h3 className="text-gray-800 font-bold text-sm uppercase tracking-wider mb-6">Our Businesses</h3>
            <ul className="space-y-3">
              {businessLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-gray-500 hover:text-[#e6692c] text-sm transition-colors cursor-pointer">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
            <h3 className="text-gray-800 font-bold text-sm uppercase tracking-wider mb-6">Our Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-500 text-sm cursor-pointer hover:text-[#e6692c] transition-colors">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-orange-100">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">Copyright &copy; 2026 Refex Life Sciences | All Rights Reserved</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-[#e6692c] text-sm transition-colors cursor-pointer">Legal Disclaimer</a>
              <a href="#" className="text-gray-400 hover:text-[#e6692c] text-sm transition-colors cursor-pointer">Privacy Policy</a>
              <a href="https://readdy.ai/?ref=logo" target="_blank" rel="nofollow noopener noreferrer" className="text-gray-400 hover:text-[#e6692c] text-sm transition-colors cursor-pointer">Powered by Readdy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

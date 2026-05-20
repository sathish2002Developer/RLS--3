
import { Link } from 'react-router-dom';

export default function ExtrovisFooter() {
  const navLinks = [
    { label: 'Who We Are', href: '/about' },
    { label: 'What We Offer', href: '/business/extrovis' },
    { label: 'Manufacturing Drug Substances', href: '/business/rlfc' },
    { label: 'Manufacturing Drug Products', href: '/business/modepro' },
    { label: 'Leadership', href: '/about' },
    { label: 'Get in touch', href: '/' },
    { label: 'Work with Us', href: '/' }
  ];

  return (
    <footer className="bg-[#1a2b4a]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Logo */}
          <div>
            <img 
              src="https://www.extrovis.com/images/extrovis-logo-white.svg"
              alt="Extrovis"
              className="h-10 mb-4"
            />
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {navLinks.map((link, index) => (
              <Link 
                key={index}
                to={link.href}
                className="text-white/70 hover:text-white text-sm transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              Copyright © 2025 Extrovis | Powered by Extrovis
            </p>
            <div className="flex gap-6">
              <Link to="/" className="text-white/50 hover:text-white text-sm transition-colors cursor-pointer">
                Legal Disclaimer
              </Link>
              <Link to="/" className="text-white/50 hover:text-white text-sm transition-colors cursor-pointer">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Powered by Readdy */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center">
          <a 
            href="https://readdy.ai/?ref=logo" 
            target="_blank" 
            rel="nofollow noopener noreferrer"
            className="text-white/30 hover:text-white/50 text-xs transition-colors"
          >
            Powered by Readdy
          </a>
        </div>
      </div>
    </footer>
  );
}

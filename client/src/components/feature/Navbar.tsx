import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const location = useLocation();

  // -------------------------------------------------------------------------
  // Effect: initialise component state and attach scroll listener
  // -------------------------------------------------------------------------
  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // -------------------------------------------------------------------------
  // Helper: smooth‑scroll to the contact section (or navigate to it)
  // -------------------------------------------------------------------------
  const scrollToContact = () => {
    try {
      if (location.pathname === '/') {
        const element = document.getElementById('contact');
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        } else {
          // Fallback – the element is missing; navigate to the hash instead
          window.location.hash = '#contact';
        }
      } else {
        // If we’re on another page, force a full navigation to the hash
        window.location.href = '/#contact';
      }
    } catch (err) {
      console.error('Failed to scroll to contact section:', err);
    } finally {
      // Ensure the mobile menu always closes after the action
      setIsMobileMenuOpen(false);
    }
  };

  // -------------------------------------------------------------------------
  // Helper: determine active navigation state
  // -------------------------------------------------------------------------
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isBusinessActive = () => location.pathname.startsWith('/business');

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'shadow-md' : ''
      }`}
      style={{
        backgroundColor: '#ffffff',
        height: isScrolled ? '80px' : '90px',
      }}
    >
      {/* Floating Diamond Pattern Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-4 right-20 w-3 h-3 rotate-45 bg-gray-300/40 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          style={{ transitionDelay: '200ms' }}
        />
        <div
          className={`absolute top-8 right-40 w-2 h-2 rotate-45 bg-gray-300/30 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          style={{ transitionDelay: '400ms' }}
        />
        <div
          className={`absolute bottom-4 right-32 w-4 h-4 rotate-45 bg-gray-300/35 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '300ms' }}
        />
        <div
          className={`absolute top-6 right-60 w-2.5 h-2.5 rotate-45 bg-gray-300/25 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          style={{ transitionDelay: '500ms' }}
        />
        <div
          className={`absolute bottom-6 right-52 w-2 h-2 rotate-45 bg-gray-300/30 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '600ms' }}
        />
        <div
          className={`absolute top-10 right-80 w-3 h-3 rotate-45 bg-gray-300/20 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          style={{ transitionDelay: '700ms' }}
        />
        <div
          className={`absolute bottom-3 right-72 w-1.5 h-1.5 rotate-45 bg-gray-300/35 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '450ms' }}
        />
        <div
          className={`absolute top-5 right-96 w-2 h-2 rotate-45 bg-gray-300/25 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          style={{ transitionDelay: '550ms' }}
        />
      </div>

      <div className="h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between relative">
        {/* Logo Section */}
        <Link
          to="/"
          className={`flex items-center gap-3 transition-all duration-700 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
        >
          <img 
            src="https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/d14198072d3dd04ee77bd7d7269d6d78.jpeg" 
            alt="Refex Life Sciences Logo" 
            className="h-12 w-auto"
          />
        </Link>

        {/* Hamburger Menu Button */}
        <button
          className={`relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer group transition-all duration-700 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}
          style={{ transitionDelay: '400ms' }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 bg-[#1a2b4a] rounded-full transition-all duration-300 group-hover:bg-red-500 ${
              isMobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-7'
            }`}
          />
          <span
            className={`block h-0.5 bg-[#1a2b4a] rounded-full transition-all duration-300 group-hover:bg-red-500 ${
              isMobileMenuOpen ? 'w-0 opacity-0' : 'w-5'
            }`}
          />
          <span
            className={`block h-0.5 bg-[#1a2b4a] rounded-full transition-all duration-300 group-hover:bg-red-500 ${
              isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'
            }`}
          />
        </button>
      </div>

      {/* Full Screen Menu Panel */}
      <div
        className={`fixed inset-0 bg-[#ffffff] z-40 transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{ top: isScrolled ? '80px' : '90px' }}
      >
        {/* Diamond Pattern in Menu */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-4 h-4 rotate-45 bg-gray-300/30" />
          <div className="absolute top-40 right-20 w-3 h-3 rotate-45 bg-gray-300/25" />
          <div className="absolute bottom-40 left-20 w-5 h-5 rotate-45 bg-gray-300/20" />
          <div className="absolute bottom-20 right-40 w-2 h-2 rotate-45 bg-gray-300/35" />
          <div className="absolute top-60 left-1/3 w-3 h-3 rotate-45 bg-gray-300/25" />
          <div className="absolute bottom-60 right-1/4 w-4 h-4 rotate-45 bg-gray-300/20" />
        </div>

        <div className="h-full max-w-7xl mx-auto px-6 lg:px-8 py-12 overflow-y-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Navigation Links */}
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-8">
                Navigation
              </h3>

              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-3xl lg:text-4xl font-light transition-all duration-300 hover:translate-x-4 hover:text-red-500 ${
                  isActive('/') ? 'text-red-500' : 'text-[#1a2b4a]'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-3xl lg:text-4xl font-light transition-all duration-300 hover:translate-x-4 hover:text-red-500 ${
                  isActive('/about') ? 'text-red-500' : 'text-[#1a2b4a]'
                }`}
              >
                About Us
              </Link>
              <Link
                to="/esg"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-3xl lg:text-4xl font-light transition-all duration-300 hover:translate-x-4 hover:text-red-500 ${
                  isActive('/esg') ? 'text-red-500' : 'text-[#1a2b4a]'
                }`}
              >
                ESG
              </Link>
              <Link
                to="/investor"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-3xl lg:text-4xl font-light transition-all duration-300 hover:translate-x-4 hover:text-red-500 ${
                  isActive('/investor') ? 'text-red-500' : 'text-[#1a2b4a]'
                }`}
              >
                Investor Relations
              </Link>
              <button
                onClick={scrollToContact}
                className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] transition-all duration-300 hover:translate-x-4 hover:text-red-500 cursor-pointer"
              >
                Contact
              </button>
            </div>

            {/* Business Cards */}
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-8">
                Our Businesses
              </h3>

              <Link
                to="/business/rlfc"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-[#1a2b4a] group-hover:text-red-500 transition-colors">
                      RLFC
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Active Pharmaceutical Ingredients
                    </p>
                  </div>
                  <i className="ri-arrow-right-line text-2xl text-gray-400 group-hover:text-red-500 group-hover:translate-x-2 transition-all"></i>
                </div>
              </Link>

              <Link
                to="/business/modepro"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-[#1a2b4a] group-hover:text-red-500 transition-colors">
                      Modepro
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Advanced Intermediates
                    </p>
                  </div>
                  <i className="ri-arrow-right-line text-2xl text-gray-400 group-hover:text-red-500 group-hover:translate-x-2 transition-all"></i>
                </div>
              </Link>

              <Link
                to="/business/extrovis"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-[#1a2b4a] group-hover:text-red-500 transition-colors">
                      Extrovis
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Speciality CRDMO Services
                    </p>
                  </div>
                  <i className="ri-arrow-right-line text-2xl text-gray-400 group-hover:text-red-500 group-hover:translate-x-2 transition-all"></i>
                </div>
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-8 text-sm text-gray-600">
              <a
                href="mailto:info@refexlifesciences.com"
                className="hover:text-red-500 transition-colors flex items-center gap-2"
              >
                <i className="ri-mail-line"></i>
                info@refexlifesciences.com
              </a>
              <a
                href="tel:+914442012500"
                className="hover:text-red-500 transition-colors flex items-center gap-2"
              >
                <i className="ri-phone-line"></i>
                +91 44 4201 2500
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Shadow Line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-50'
        }`}
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(0,0,0,0.08) 20%, rgba(0,0,0,0.08) 80%, transparent)',
        }}
      />
    </nav>
  );
}

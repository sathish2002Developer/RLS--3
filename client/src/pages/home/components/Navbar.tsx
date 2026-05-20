import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);

  // Handle scroll to toggle background/shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        !target.closest('.hamburger-button') &&
        !target.closest('.menu-panel')
      ) {
        setIsBusinessDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Smooth scroll to page sections
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      console.warn(`Element with id "${id}" not found.`);
      return;
    }

    const offset = 80; // height of fixed header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });

    // Close mobile menu after navigation
    setIsMobileMenuOpen(false);
    setIsBusinessDropdownOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white shadow-lg'
            : 'bg-white'
        }`}
      >
        <div className="relative">
          {/* Geometric Diamond Pattern - Right Side */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 opacity-20">
              {/* Diamond shapes */}
              <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[10%] top-1/3 w-5 h-5 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[15%] top-2/3 w-7 h-7 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[20%] top-1/4 w-6 h-6 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[25%] top-1/2 w-5 h-5 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[30%] top-3/4 w-6 h-6 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[35%] top-1/3 w-7 h-7 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[40%] top-2/3 w-5 h-5 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[12%] top-1/2 w-8 h-8 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[22%] top-1/3 w-6 h-6 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[28%] top-1/2 w-7 h-7 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[8%] top-3/4 w-5 h-5 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[18%] top-1/4 w-6 h-6 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[32%] top-1/2 w-5 h-5 bg-gray-300 rotate-45"></div>
              <div className="absolute right-[38%] top-1/4 w-6 h-6 bg-gray-200 rotate-45"></div>
              <div className="absolute right-[42%] top-3/4 w-7 h-7 bg-gray-300 rotate-45"></div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-3 animate-slideInLeft">
                <img 
                  src="https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/d14198072d3dd04ee77bd7d7269d6d78.jpeg"
                  alt="Refex Life Sciences Logo" 
                  className="h-12 w-auto"
                />
              </div>

              {/* Hamburger Menu Button - 3 lines style */}
              <button
                className="hamburger-button relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer group z-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  setIsBusinessDropdownOpen(false);
                }}
                aria-label="Toggle menu"
              >
                <span
                  className={`block w-7 h-0.5 bg-[#1a2b4a] transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                ></span>
                <span
                  className={`block w-7 h-0.5 bg-[#1a2b4a] transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                ></span>
                <span
                  className={`block w-7 h-0.5 bg-[#1a2b4a] transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Panel */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white menu-panel overflow-y-auto pt-20">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Side - Navigation Links */}
              <div className="space-y-6">
                <button
                  onClick={() => scrollToSection('hero')}
                  className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <Link
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors"
                >
                  About
                </Link>

                {/* Business Submenu */}
                <div>
                  <button
                    onClick={() =>
                      setIsBusinessDropdownOpen(!isBusinessDropdownOpen)
                    }
                    className="flex items-center gap-3 text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors cursor-pointer"
                  >
                    Business
                    <i
                      className={`ri-arrow-down-s-line text-2xl transition-transform duration-300 ${
                        isBusinessDropdownOpen ? 'rotate-180' : ''
                      }`}
                    ></i>
                  </button>

                  {isBusinessDropdownOpen && (
                    <div className="mt-4 ml-6 space-y-3 border-l-2 border-[#e6692c] pl-6">
                      <Link
                        to="/business/rlfc"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-xl text-gray-600 hover:text-[#e6692c] transition-colors"
                      >
                        RLFC - APIs
                      </Link>
                      <Link
                        to="/business/modepro"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-xl text-gray-600 hover:text-[#e6692c] transition-colors"
                      >
                        Modepro - Advanced Intermediates
                      </Link>
                      <Link
                        to="/business/extrovis"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-xl text-gray-600 hover:text-[#e6692c] transition-colors"
                      >
                        Extrovis - Speciality CRDMO
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/esg"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors"
                >
                  ESG
                </Link>
                <Link
                  to="/investor"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors"
                >
                  Investor
                </Link>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="block text-3xl lg:text-4xl font-light text-[#1a2b4a] hover:text-[#e6692c] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </div>

              {/* Right Side - Business Cards */}
              <div className="hidden lg:block">
                <h3 className="text-xs font-semibold text-[#e6692c] uppercase tracking-widest mb-5">
                  Our Businesses
                </h3>
                <div className="flex flex-col gap-3">
                  <Link
                    to="/business/rlfc"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group relative overflow-hidden rounded-xl h-28 w-full"
                  >
                    <img
                      src="https://refexlifesciences.com/assets/RLFC-web-DNwvt2Dr.png"
                      alt="RLFC"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4a]/85 via-[#1a2b4a]/40 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center px-6">
                      <div>
                        <h4 className="text-lg font-bold text-white">RLFC</h4>
                        <p className="text-xs text-gray-200 mt-0.5">APIs</p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/business/modepro"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group relative overflow-hidden rounded-xl h-28 w-full"
                  >
                    <img
                      src="https://refexlifesciences.com/assets/Modepro-web-Cl_mdkF4.png"
                      alt="Modepro"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4a]/85 via-[#1a2b4a]/40 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center px-6">
                      <div>
                        <h4 className="text-lg font-bold text-white">Modepro</h4>
                        <p className="text-xs text-gray-200 mt-0.5">Advanced Intermediates</p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/business/extrovis"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group relative overflow-hidden rounded-xl h-28 w-full"
                  >
                    <img
                      src="https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/347c49270beef339d8e063b7da400eb7.jpeg"
                      alt="Extrovis"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e6692c]/85 via-[#e6692c]/40 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center px-6">
                      <div>
                        <h4 className="text-lg font-bold text-white">Extrovis</h4>
                        <p className="text-xs text-gray-200 mt-0.5">Speciality CRDMO</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Contact Info */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-2">Get in touch</p>
                  <a
                    href="mailto:info@refexlifesciences.com"
                    className="text-[#1a2b4a] hover:text-[#e6692c] transition-colors"
                  >
                    info@refexlifesciences.com
                  </a>
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 bg-[#e6692c] text-white font-medium rounded-lg hover:bg-[#cf5a22] transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
}
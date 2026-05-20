import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AboutNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3 animate-slideInLeft">
              <img 
                src="https://static.readdy.ai/image/d0ead66ce635a168f1e83b108be94826/d14198072d3dd04ee77bd7d7269d6d78.jpeg"
                alt="Refex Life Sciences Logo" 
                className="h-12 w-auto"
              />
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#282668] whitespace-nowrap ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors duration-300 whitespace-nowrap text-[#282668] ${
                isScrolled ? '' : 'text-white'
              }`}
            >
              About Us
            </Link>
            
            {/* Business Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsBusinessDropdownOpen(true)}
              onMouseLeave={() => setIsBusinessDropdownOpen(false)}
            >
              <button
                className={`text-sm font-medium transition-colors duration-300 hover:text-[#282668] whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  isScrolled ? 'text-gray-800' : 'text-white'
                }`}
              >
                Business
                <i className={`ri-arrow-down-s-line transition-transform duration-300 ${isBusinessDropdownOpen ? 'rotate-180' : ''}`}></i>
              </button>
              
              {isBusinessDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                  <Link
                    to="/business/rlfc"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#F5F9F8] hover:text-[#282668] transition-colors"
                  >
                    <span className="font-medium">RLFC</span>
                    <span className="block text-xs text-gray-500 mt-0.5">APIs</span>
                  </Link>
                  <Link
                    to="/business/modepro"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#F5F9F8] hover:text-[#282668] transition-colors"
                  >
                    <span className="font-medium">Modepro</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Advanced Intermediates</span>
                  </Link>
                  <Link
                    to="/business/extrovis"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#F5F9F8] hover:text-[#282668] transition-colors"
                  >
                    <span className="font-medium">Extrovis</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Speciality CRDMO</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/esg"
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#282668] whitespace-nowrap ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              ESG
            </Link>
            <Link
              to="/investor"
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#282668] whitespace-nowrap ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              Investor
            </Link>
            <Link
              to="/"
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#282668] whitespace-nowrap ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              Contact Us
            </Link>
          </div>

          <div className="hidden lg:block">
            <Link
              to="/"
              className="px-6 py-3 bg-[#282668] text-white text-sm font-medium rounded-lg hover:bg-[#1f1d4f] transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              Get In Touch
            </Link>
          </div>

          <button
            className="lg:hidden text-2xl cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line ${isScrolled ? 'text-gray-800' : 'text-white'}`}></i>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
            <div className="flex flex-col space-y-4 px-6 py-4">
              <Link
                to="/"
                className="text-sm font-medium text-gray-800 hover:text-[#282668] transition-colors text-left cursor-pointer whitespace-nowrap"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium text-[#282668] transition-colors text-left cursor-pointer whitespace-nowrap"
              >
                About Us
              </Link>
              
              {/* Mobile Business Links */}
              <div className="border-l-2 border-[#14b8a6] pl-4 space-y-3">
                <span className="text-sm font-semibold text-gray-900">Business</span>
                <Link
                  to="/business/rlfc"
                  className="block text-sm text-gray-600 hover:text-[#282668] transition-colors"
                >
                  RLFC - APIs
                </Link>
                <Link
                  to="/business/modepro"
                  className="block text-sm text-gray-600 hover:text-[#282668] transition-colors"
                >
                  Modepro - Advanced Intermediates
                </Link>
                <Link
                  to="/business/extrovis"
                  className="block text-sm text-gray-600 hover:text-[#282668] transition-colors"
                >
                  Extrovis - Speciality CRDMO
                </Link>
              </div>

              <Link
                to="/esg"
                className="text-sm font-medium text-gray-800 hover:text-[#282668] transition-colors text-left cursor-pointer whitespace-nowrap"
              >
                ESG
              </Link>
              <Link
                to="/investor"
                className="text-sm font-medium text-gray-800 hover:text-[#282668] transition-colors text-left cursor-pointer whitespace-nowrap"
              >
                Investor
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-gray-800 hover:text-[#282668] transition-colors text-left cursor-pointer whitespace-nowrap"
              >
                Contact Us
              </Link>
              <Link
                to="/"
                className="px-6 py-3 bg-[#282668] text-white text-sm font-medium rounded-lg hover:bg-[#1f1d4f] transition-all duration-300 cursor-pointer whitespace-nowrap text-center"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

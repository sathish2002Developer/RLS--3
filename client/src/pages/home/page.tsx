import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '../../components/feature/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import RegulatoryApprovals from './components/RegulatoryApprovals';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GoToTop from '../../components/feature/GoToTop';

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-cubic',
        offset: 80,
        delay: 0,
        mirror: false,
      });
    } catch (error) {
      console.error('AOS initialization failed:', error);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <RegulatoryApprovals />
      <Testimonials />
      <Contact />
      <Footer />
      <GoToTop />
    </div>
  );
}

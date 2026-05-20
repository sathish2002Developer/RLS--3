
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '../../../components/feature/Navbar';
import RLFCHero from './components/RLFCHero';
import RLFCOverview from './components/RLFCOverview';
import RLFCCapabilities from './components/RLFCCapabilities';
import RLFCProducts from './components/RLFCProducts';
import RLFCCertifications from './components/RLFCCertifications';
import RLFCCTA from './components/RLFCCTA';
import Footer from '../../home/components/Footer';
import GoToTop from '../../../components/feature/GoToTop';

export default function RLFCPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-cubic',
        offset: 100,
      });
    } catch (error) {
      console.error('AOS initialization failed:', error);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <RLFCHero />
      <RLFCOverview />
      <RLFCCapabilities />
      <RLFCProducts />
      <RLFCCertifications />
      <RLFCCTA />
      <Footer />
      <GoToTop />
    </div>
  );
}

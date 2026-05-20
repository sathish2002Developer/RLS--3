
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '../../../components/feature/Navbar';
import ModeproHero from './components/ModeproHero';
import ModeproOverview from './components/ModeproOverview';
import ModeproCapabilities from './components/ModeproCapabilities';
import ModeproProducts from './components/ModeproProducts';
import ModeproServices from './components/ModeproServices';
import ModeproCTA from './components/ModeproCTA';
import Footer from '../../home/components/Footer';
import GoToTop from '../../../components/feature/GoToTop';

export default function ModeproPage() {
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
      <ModeproHero />
      <ModeproOverview />
      <ModeproCapabilities />
      <ModeproProducts />
      <ModeproServices />
      <ModeproCTA />
      <Footer />
      <GoToTop />
    </div>
  );
}

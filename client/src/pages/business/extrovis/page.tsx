
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ExtrovisNavbar from './components/ExtrovisNavbar';
import ExtrovisHero from './components/ExtrovisHero';
import ExtrovisOverview from './components/ExtrovisOverview';
import ExtrovisCapabilities from './components/ExtrovisCapabilities';
import ExtrovisServices from './components/ExtrovisServices';
import ExtrovisGlobal from './components/ExtrovisGlobal';
import ExtrovisCTA from './components/ExtrovisCTA';
import ExtrovisFooter from './components/ExtrovisFooter';
import GoToTop from '../../../components/feature/GoToTop';

export default function ExtrovisPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-out-cubic',
        offset: 50,
      });
    } catch (error) {
      console.error('AOS initialization failed:', error);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <ExtrovisNavbar />
      <ExtrovisHero />
      <ExtrovisOverview />
      <ExtrovisCapabilities />
      <ExtrovisServices />
      <ExtrovisGlobal />
      <ExtrovisCTA />
      <ExtrovisFooter />
      <GoToTop />
    </div>
  );
}

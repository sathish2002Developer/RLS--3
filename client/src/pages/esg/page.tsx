
import { useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import ESGHero from './components/ESGHero';
import ESGCommitment from './components/ESGCommitment';
import ESGInitiatives from './components/ESGInitiatives';
import ESGCTA from './components/ESGCTA';
import Footer from '../home/components/Footer';
import GoToTop from '../../components/feature/GoToTop';

export default function ESGPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <ESGHero />
      <ESGCommitment />
      <ESGInitiatives />
      <ESGCTA />
      <Footer />
      <GoToTop />
    </div>
  );
}

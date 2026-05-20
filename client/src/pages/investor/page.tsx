
import { useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import InvestorHero from './components/InvestorHero';
import InvestorHighlights from './components/InvestorHighlights';
import InvestorReports from './components/InvestorReports';
import InvestorCTA from './components/InvestorCTA';
import Footer from '../home/components/Footer';
import GoToTop from '../../components/feature/GoToTop';

export default function InvestorPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <InvestorHero />
      <InvestorHighlights />
      <InvestorReports />
      <InvestorCTA />
      <Footer />
      <GoToTop />
    </div>
  );
}

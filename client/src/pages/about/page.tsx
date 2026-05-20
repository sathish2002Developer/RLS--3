import { useEffect } from 'react';
import Navbar from '../../components/feature/Navbar';
import AboutContent from './components/AboutContent';
import OurJourney from './components/OurJourney';
import VisionMission from './components/VisionMission';
import LeadershipTeam from './components/LeadershipTeam';
import Footer from '../home/components/Footer';
import GoToTop from '../../components/feature/GoToTop';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        <AboutContent />
      </div>
      <OurJourney />
      <VisionMission />
      <LeadershipTeam />
      <Footer />
      <GoToTop />
    </div>
  );
}
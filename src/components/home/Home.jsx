import Navbar from '../navbar/Navbar.jsx';
import { HeroSection, SecondSection, CommunitySection } from '../HomeSections.jsx';
import Footer from '../Footer.jsx';

function Home() {
  return (
    <div className="relative">
      <Navbar />
      <HeroSection />
      
      <SecondSection />
      <CommunitySection />
      <Footer />
    </div>
  );
}

export default Home;
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Faq from '../components/landing/Faq';
import Footer from '../components/landing/Footer';

export default function LandingPage({ onStart, onLearn }) {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar onStart={onStart} onLearn={onLearn} />
      <Hero onStart={onStart} />
      <Features />
      <Faq />
      <Footer />
    </div>
  );
}

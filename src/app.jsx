import Navbar from './components/navbar';
import Footer from './components/footer';
import HeroSection from './components/heroSection';
import AboutSection from './components/aboutSection';
import ServicesSection from './components/servicesSection';
import IndustriesSection from './components/industriesSection';
import WhyPararobo from './components/whyPararobo';
import OurWork from './components/ourWork';
import ContactSection from './components/contactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <IndustriesSection />
        <WhyPararobo />
        <OurWork />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

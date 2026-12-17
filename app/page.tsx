import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeatureShowcase from '@/components/FeatureShowcase';
import SecuritySection from '@/components/SecuritySection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureShowcase />
        <SecuritySection />
      </main>
      <Footer />
    </div>
  );
}
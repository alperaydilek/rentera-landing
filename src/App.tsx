import { ParallaxProvider } from 'react-scroll-parallax';
import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { FeatureGrid } from './components/FeatureGrid';
import { ParallaxBand } from './components/ParallaxBand';
import { Integrations } from './components/Integrations';
import { ThemesShowcase } from './components/ThemesShowcase';
import { Pricing } from './components/Pricing';
import { ChartsShowcase } from './components/ChartsShowcase';
import { References } from './components/References';
import { CTAForm } from './components/CTAForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <ParallaxProvider>
      <div className="min-h-screen bg-white">
        <NavBar />
        <main>
          <Hero />
          <FeatureGrid />
          <ParallaxBand />
          <Integrations />
          <ThemesShowcase />
          <Pricing />
          <ChartsShowcase />
          <References />
          <CTAForm />
        </main>
        <Footer />
      </div>
    </ParallaxProvider>
  );
}

export default App;

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Ecosystem from './components/Ecosystem/Ecosystem';
import PlatformCH2 from './components/PlatformCH2/PlatformCH2';
import EscrowFlow from './components/EscrowFlow/EscrowFlow';
import Footer from './components/Footer/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ecosystem />
        <PlatformCH2 />
        <EscrowFlow />
      </main>
      <Footer />
    </>
  );
}

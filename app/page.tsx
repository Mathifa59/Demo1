import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Problema from '@/components/Problema';
import Solucion from '@/components/Solucion';
import Beneficios from '@/components/Beneficios';
import Diferencial from '@/components/Diferencial';
import Demo from '@/components/Demo';
import Casos from '@/components/Casos';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import RevealProvider from '@/components/RevealProvider';

export default function Page() {
  return (
    <RevealProvider>
      <Nav />
      <main>
        <Hero />
        <Problema />
        <Solucion />
        <Beneficios />
        <Diferencial />
        <Demo />
        <Casos />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </RevealProvider>
  );
}

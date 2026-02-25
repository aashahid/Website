import Hero from '@/components/sections/Hero';
import WhyUs from '@/components/sections/WhyUs';
import Benefits from '@/components/sections/Benefits';
import Solutions from '@/components/sections/Solutions';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <Hero />
      <Benefits />
      <Solutions />
      <Footer />
    </main>
  );
}
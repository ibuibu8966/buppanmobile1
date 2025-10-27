import { Hero } from '@/components/Hero';
import { PricingTable } from '@/components/PricingTable';
import { Features } from '@/components/Features';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PricingTable />
      <Features />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

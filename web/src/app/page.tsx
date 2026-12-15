import { getCalls, getFaqs } from "@/lib/db";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PricingCalculator } from "@/components/PricingCalculator";
import { CallSimulator } from "@/components/CallSimulator";
import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  const calls = getCalls();
  const faqs = getFaqs();

  return (
    <div className="min-h-full bg-paper text-ink overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <PricingCalculator />
        <CallSimulator />
        <Dashboard initialCalls={calls} initialFaqs={faqs} />
      </main>
      <Footer />
    </div>
  );
}

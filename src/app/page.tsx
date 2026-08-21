import { HeroSection } from "@/components/home/hero";
import { FeaturesSection } from "@/components/home/features";
import { PersonalLedgerSection } from "@/components/home/personal-ledger";
import { WhyArthaSection } from "@/components/home/why-artha";
import { Footer } from "@/components/home/footer";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <PersonalLedgerSection />
      <WhyArthaSection />
      <Footer />
    </main>
  );
}

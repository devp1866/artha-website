import { HeroSection } from "@/components/home/hero";
import { FeaturesSection } from "@/components/home/features";
import { PersonalLedgerSection } from "@/components/home/personal-ledger";
import { WhyArthaSection } from "@/components/home/why-artha";
import { Footer } from "@/components/home/footer";
import { getAppDistributionInfo } from "@/lib/app-release";

export default function Home() {
  const distribution = getAppDistributionInfo();

  return (
    <main className="flex-1 flex flex-col min-h-screen">
      <HeroSection distribution={distribution} />
      <FeaturesSection />
      <PersonalLedgerSection />
      <WhyArthaSection />
      <Footer />
    </main>
  );
}

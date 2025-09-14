import { MainBanner, SavingsSpotlight } from "@/components/molecules";
import EarnAndSave from "@/components/molecules/Home/EarnAndSave";
import HowItWork from "@/components/molecules/Home/HowItWork";

export default function Home() {
  return (
    <main>
      <MainBanner />
      <SavingsSpotlight />
      <EarnAndSave />
      <HowItWork />
    </main>
  );
}

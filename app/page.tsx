import MainBanner from "@/components/organisms/Home/MainBanner";
import SavingsSpotlight from "@/components/organisms/Home/SavingsSpotlight";
import BicesterCollection from "@/components/organisms/Home/BicesterCollection";
import WhereToRedeem from "@/components/organisms/Home/WhereToRedeem";
import EarnAndSave from "@/components/organisms/Home/EarnAndSave";
import EarnCreditGlobally from "@/components/organisms/Home/EarnCreditGlobally";
import HowItWork from "@/components/organisms/Home/HowItWork";

export default function Home() {
  return (
    <main>
      <MainBanner />
      <SavingsSpotlight />
      <EarnAndSave />
      <BicesterCollection />
      <HowItWork />
      <EarnCreditGlobally />
      <WhereToRedeem />
    </main>
  );
}

import Icon from "@/components/atoms/Icon";
import {
  MainBanner,
  SavingsSpotlight,
  BicesterCollection,
  WhereToRedeem,
} from "@/components/molecules";
import EarnAndSave from "@/components/molecules/Home/EarnAndSave";
import EarnCreditGlobally from "@/components/molecules/Home/EarnCreditGlobally";
import HowItWork from "@/components/molecules/Home/HowItWork";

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

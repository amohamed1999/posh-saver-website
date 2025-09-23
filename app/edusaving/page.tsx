import EdusavingHeader from "@/components/molecules/Edusaving/EdusavingHeader";
import HowItWorks from "@/components/molecules/Edusaving/HowItWorks";
import Image from "next/image";
import styles from "./styles.module.css";
import RedeemGlobally from "@/components/molecules/Edusaving/RedeemGlobally";
import WhereToRedeem from "@/components/molecules/Edusaving/WhereToRedeem";
import ChooseMembership from "@/components/molecules/Edusaving/ChooseMembership";
import EducationCategoryCoversEverything from "@/components/molecules/Edusaving/EducationCategoryCoversEverything";

export default function Edusaving() {
  return (
    <main className={styles.main}>
      <div className={styles.logo}>
        <Image
          src="/assets/images/edu-logo.jpg"
          alt="logo"
          width={352}
          height={66}
        />
      </div>
      <EdusavingHeader />
      <HowItWorks />
      <RedeemGlobally />
      <WhereToRedeem />
      <ChooseMembership />
      <EducationCategoryCoversEverything />
    </main>
  );
}

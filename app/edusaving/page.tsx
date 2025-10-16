import EdusavingHeader from "@/components/organisms/Edusaving/EdusavingHeader";
import HowItWorks from "@/components/organisms/Edusaving/HowItWorks";
import Image from "next/image";
import styles from "./styles.module.css";
import RedeemGlobally from "@/components/organisms/Edusaving/RedeemGlobally";
import WhereToRedeem from "@/components/organisms/Edusaving/WhereToRedeem";
import ChooseMembership from "@/components/organisms/Edusaving/ChooseMembership";
import EducationCategoryCoversEverything from "@/components/organisms/Edusaving/EducationCategoryCoversEverything";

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

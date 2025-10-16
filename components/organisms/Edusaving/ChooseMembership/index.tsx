import Title from "../Title";
import EducationMembershipCard from "../EducationMembershipCard";
import { educationMembershipTiers } from "@/constants/dummyData/educationMembershipData";
import styles from "./styles.module.css";

export default function ChooseMembership() {
  return (
    <div className={styles.container}>
      <Title title="CHOOSE THE MEMBERSHIP THAT FITS YOUR ANNUAL EDUCATION SPEND:" />

      {/* Membership Cards Grid */}
      <div className={styles.cardsContainer}>
        {educationMembershipTiers.map((tier) => (
          <EducationMembershipCard
            key={tier.id}
            title={tier.title}
            backgroundImage={tier.backgroundImage}
            price={tier.price}
            feeRange={tier.feeRange}
            creditInWallet={tier.creditInWallet}
          />
        ))}
      </div>
    </div>
  );
}

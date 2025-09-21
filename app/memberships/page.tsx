import { MembershipCard } from "@/components/molecules";
import Text from "@/components/atoms/Text";
import { membershipTiers } from "@/constants/dummyData/membershipData";
import styles from "./styles.module.css";

export default function MembershipsPage() {
  return (
    <main className={styles.membershipsPage}>
      {/* Header Section */}
      <section className={styles.headerSection}>
        <div className={styles.titleContainer}>
          <Text
            variant="roboto40Semibold"
            color="goldRush2"
            className={styles.pageTitle}
          >
            Membership Tiers
          </Text>
        </div>
      </section>

      {/* Membership Cards Section */}
      <section className={styles.cardsSection}>
        <div className={styles.cardsContainer}>
          {membershipTiers.map((tier) => (
            <div key={tier.id} className={styles.cardWrapper}>
              <MembershipCard
                title={tier.title}
                description={tier.description}
                backgroundImage={tier.backgroundImage}
                price={tier.price}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

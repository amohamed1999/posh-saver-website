import MembershipCard from "@/components/organisms/MembershipCard";
import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { getMembershipTypes } from "@/actions/Memberships";

export default async function MembershipsPage() {
  const membershipTiers = await getMembershipTypes();
  return (
    <>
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
          {membershipTiers.results.map((tier) => (
            <div key={tier.id} className={styles.cardWrapper}>
              <MembershipCard
                title={tier.name
                  .replace("(POSH SAVER)", "")
                  .replace("(POSH SAVER & EDUSAVING)", "")}
                description={tier.notes}
                backgroundImage={
                  tier.website_image || "/assets/images/black.png"
                }
                price={tier.price}
                slug={String(tier.id)}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

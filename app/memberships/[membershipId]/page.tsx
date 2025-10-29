import { notFound } from "next/navigation";
import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import Image from "next/image";
import JoinNowModal from "@/components/atoms/JoinNowModal";
import { getMembership } from "@/actions/Memberships";
import { getAllCountries } from "@/actions/Countries";

interface MembershipDetailPageProps {
  params: Promise<{
    membershipId: string;
  }>;
}

export default async function MembershipDetailPage({
  params,
}: MembershipDetailPageProps) {
  const { membershipId } = await params;
  const countries = await getAllCountries();
  const membershipTier = await getMembership(membershipId);

  // If no matching tier found, show 404
  if (!membershipTier) {
    notFound();
  }

  return (
    <div className={styles.container}>
      {/* Left Side - Membership Card Image */}
      <div className={styles.imageContainer}>
        <Image
          src={membershipTier.website_image || "/assets/images/black.png"}
          alt={`${membershipTier.name} membership card`}
          width={251}
          height={401}
          objectFit="cover"
          className={styles.membershipImage}
        />
      </div>

      {/* Right Side - Details */}
      <div className={styles.detailsContainer}>
        {/* Price Section */}
        <div className={styles.priceSection}>
          <Text
            variant="poppins58Thin"
            color="goldRush2"
            className={styles.price}
          >
            £{new Intl.NumberFormat("en-GB").format(membershipTier.price)}
          </Text>
          <Text
            variant="montserrat28Semibold"
            color="goldRush2"
            className={styles.subscriptionText}
          >
            Subscription Fee
          </Text>
        </div>

        {/* Benefits Section */}
        <div
          className={styles.benefitsSection}
          dangerouslySetInnerHTML={{ __html: membershipTier.website_benefits }}
        />

        {/* Join Now Button */}
        <button popoverTarget="joinNow" className={styles.joinButton}>
          <Text
            variant="roboto15Semibold"
            color="white"
            className={styles.joinButtonText}
          >
            Join Now
          </Text>
        </button>
        <JoinNowModal countries={countries} />
      </div>
    </div>
  );
}

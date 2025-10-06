"use client";

import { notFound } from "next/navigation";
import {
  membershipTiers,
  MembershipTier,
} from "@/constants/dummyData/membershipData";
import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import Image from "next/image";
import JoinNowModal from "@/components/atoms/JoinNowModel";

interface MembershipDetailPageProps {
  params: {
    slug: string;
  };
}

export default function MembershipDetailPage({
  params,
}: MembershipDetailPageProps) {
  const { slug } = params;

  // Find the membership tier based on the slug
  const membershipTier: MembershipTier | undefined = membershipTiers.find(
    (tier) => tier.slug === slug
  );

  // If no matching tier found, show 404
  if (!membershipTier) {
    notFound();
  }

  const handleJoinNow = () => {
    // TODO: Implement join functionality
  };

  return (
    <div className={styles.container}>
      {/* Left Side - Membership Card Image */}
      <div className={styles.imageContainer}>
        <Image
          src={membershipTier.backgroundImage}
          alt={`${membershipTier.title} membership card`}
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
            £{membershipTier.price.toLocaleString()}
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
        <div className={styles.benefitsSection}>
          {/* Credit Benefit */}
          <div className={styles.benefitItem}>
            <Text
              variant="montserrat20Semibold"
              color="white"
              className={styles.benefitTitle}
            >
              -Credit Benefit 25%
            </Text>
            <Text
              variant="roboto14Semibold"
              color="white"
              className={styles.benefitDescription}
            >
              of all eligible purchases credited to your Posh Saver Wallet
            </Text>
          </div>

          {/* Maximum Annual Credit */}
          <div className={styles.benefitItem}>
            <Text
              variant="montserrat20Semibold"
              color="white"
              className={styles.benefitTitle}
            >
              -Maximum Annual Credit
            </Text>
            <Text
              variant="roboto14Semibold"
              color="white"
              className={styles.benefitDescription}
            >
              Up to £{(membershipTier.price * 5).toLocaleString()}
            </Text>
          </div>
          <div />
          {/* Redemption Access */}
          <div className={styles.benefitItem}>
            <Text
              variant="montserrat20Semibold"
              color="white"
              className={styles.benefitTitle}
            >
              -Redemption Access
            </Text>
            <Text
              variant="roboto14Semibold"
              color="white"
              className={styles.benefitDescription}
            >
              Full access to all listed redemption categories
            </Text>
          </div>

          {/* Redemption Value */}
          <div className={styles.benefitItem}>
            <Text
              variant="montserrat20Semibold"
              color="white"
              className={styles.benefitTitle}
            >
              -Redemption Value
            </Text>
            <Text
              variant="roboto14Semibold"
              color="white"
              className={styles.benefitDescription}
            >
              You may redeem up to 25% of the item or service&apos;s value using
              your wallet balance
            </Text>
          </div>
        </div>

        {/* Join Now Button */}
        <button
          popoverTarget="joinNow"
          className={styles.joinButton}
          onClick={handleJoinNow}
        >
          <Text
            variant="roboto15Semibold"
            color="white"
            className={styles.joinButtonText}
          >
            Join Now
          </Text>
        </button>
        <JoinNowModal />
      </div>
    </div>
  );
}

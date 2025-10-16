"use client";

import Text from "@/components/atoms/Text";
import ImageAtom from "@/components/atoms/ImageAtom";
import styles from "./styles.module.css";

interface EducationMembershipCardProps {
  title: string;
  backgroundImage: string;
  price: number;
  feeRange: string;
  creditInWallet: number;
}

const EducationMembershipCard = ({
  title,
  backgroundImage,
  price,
  feeRange,
  creditInWallet,
}: EducationMembershipCardProps) => {
  return (
    <div className={styles.container}>
      {/* Membership Card Image */}
      <div className={styles.cardImageContainer}>
        <ImageAtom
          src={backgroundImage}
          alt={`${title} membership card`}
          width={265}
          height={424}
          objectFit="cover"
          className={styles.cardImage}
        />
      </div>

      {/* Bottom Info Section */}
      <div className={styles.infoContainer}>
        <Text
          variant="roboto16Regular"
          color="goldRush2"
          className={styles.infoText}
        >
          {feeRange}
        </Text>
        <Text
          variant="roboto16Regular"
          color="goldRush2"
          className={styles.infoText}
        >
          * Membership Fee: £{price.toLocaleString()}
        </Text>
        <Text
          variant="roboto16Regular"
          color="goldRush2"
          className={styles.infoText}
        >
          * Credit in Wallet: Up to £{creditInWallet.toLocaleString()}
        </Text>
      </div>
    </div>
  );
};

export default EducationMembershipCard;

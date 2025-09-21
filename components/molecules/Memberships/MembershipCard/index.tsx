"use client";

import { MembershipCardProps } from "./types";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import ImageAtom from "@/components/atoms/ImageAtom";
import Link from "next/link";

const MembershipCard = ({
  title,
  description,
  backgroundImage,
  price,
}: MembershipCardProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.membershipCardContainer}>
        <div className={styles.membershipCard}>
          {/* Background Image */}
          <div className={styles.backgroundImageContainer}>
            <ImageAtom
              src={backgroundImage}
              alt={title}
              width={280}
              height={450}
              objectFit="cover"
              className={styles.backgroundImage}
            />
          </div>

          {/* Content Overlay */}
          <div className={styles.contentOverlay}>
            <div className={styles.contentContainer}>
              <div className={styles.textContainer}>
                {/* Title */}
                <div className={styles.titleContainer}>
                  <Text
                    variant="roboto20Semibold"
                    color="goldRush2"
                    className={styles.title}
                  >
                    {title}
                  </Text>
                </div>

                {/* Description */}
                <div className={styles.descriptionContainer}>
                  <Text
                    variant="opensans14Regular"
                    color="white"
                    className={styles.description}
                  >
                    {description}
                  </Text>
                </div>

                {/* Read More Button */}
                <Link
                  href={`/memberships/${title.toLowerCase()}`}
                  className={styles.readMoreButton}
                  type="button"
                >
                  <Text
                    variant="roboto15Semibold"
                    color="goldRush2"
                    className={styles.readMoreText}
                  >
                    Read More..
                  </Text>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Text */}
      <Text
        variant="poppins30Regular"
        color="goldRush2"
        className={styles.bottomText}
      >
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "GBP",
          currencyDisplay: "code",
          minimumFractionDigits: 0,
        }).format(price)}
      </Text>

      <Link
        href={`/memberships/${title.toLowerCase()}`}
        className={styles.bottomText}
      >
        <Text variant="roboto20Medium" color="blackPearl5">
          Compare
        </Text>
      </Link>
    </div>
  );
};

export default MembershipCard;

import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import Title from "../Title";

export default function RedeemGlobally() {
  return (
    <div className={styles.container}>
      <Title title="REDEEM YOUR CREDIT GLOBALLY" />
      <Text variant="roboto16Regular" color="goldRush2" className={styles.text}>
        Use your Posh Saver wallet to cover 25% of the total cost on millions of
        travel and lifestyle experiences worldwide. <br /> Whether you’re
        enrolling your child in school, pursuing your own academic path, or
        simply upskilling through a weekend workshop, every education-related
        spend qualifies you to earn Posh Saver credit.
      </Text>
    </div>
  );
}

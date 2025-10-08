"use client";

import Link from "next/link";
import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";

export default function Error() {
  return (
    <section className={styles.errorHeaderSection}>
      <div className={styles.errorTitleContainer}>
        <Text
          variant="roboto40Semibold"
          color="goldRush2"
          className={styles.errorPageTitle}
        >
          Sorry. Something went wrong!
        </Text>
        <Link href="/memberships">
          <Text
            variant="roboto28Semibold"
            color="white"
            className={styles.errorGoBackText}
          >
            Go back
          </Text>
        </Link>
      </div>
    </section>
  );
}

import React from "react";
import styles from "./styles.module.css";
import ImageAtom from "@/components/atoms/ImageAtom";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top Section - Powered by & Partnership */}
      <div className={styles.topSection}>
        <div className={styles.container}>
          <div className={styles.poweredBySection}>
            <span className={styles.poweredByText}>Powered by</span>
            <div className={styles.logoContainer}>
              <ImageAtom
                src="/assets/images/emerald.png"
                alt="Powered by logo"
                className={styles.logo}
                width={270}
                height={112}
              />
            </div>
          </div>

          <span className={styles.separator}>.</span>

          <div className={styles.partnershipSection}>
            <span className={styles.partnershipText}>In partnership with</span>
            <div className={styles.logoContainer}>
              <ImageAtom
                src="/assets/images/visa.png"
                alt="Partnership logo"
                className={styles.logo}
                width={270}
                height={112}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Copyright & Links */}
      <div className={styles.bottomSection}>
        <div className={styles.container}>
          <span className={styles.copyright}>
            Copyright {new Date().getFullYear()} - Posh Saver
          </span>
          <Link href="/terms-conditions" className={styles.termsLink}>
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

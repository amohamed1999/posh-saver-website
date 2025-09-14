import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import Link from "next/link";
import VideoModal from "./VideoModal";

const BicesterCollection = () => {
  return (
    <section className={styles.bicesterSection}>
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          <div className={styles.textContent}>
            <Text variant="roboto40Semibold" className={styles.mainHeading}>
              THE BICESTER
              <br />
              COLLECTION
            </Text>

            <Text variant="roboto20Regular" className={styles.description}>
              Enjoy exclusive savings at the world&apos;s most
              <br />
              prestigious outlet destinations.
            </Text>

            <div className={styles.buttonsContainer}>
              <Link
                href="/the-bicester-collection"
                className={styles.buttonWrapper}
              >
                <Text variant="roboto20Semibold" className={styles.buttonText}>
                  Find out more
                </Text>
              </Link>

              <Link
                href="/about-the-bicester-collection"
                className={styles.buttonWrapper}
              >
                <Text variant="roboto20Semibold" className={styles.buttonText}>
                  The Villages
                </Text>
              </Link>
            </div>
          </div>

          <VideoModal />
        </div>
      </div>
    </section>
  );
};

export default BicesterCollection;

import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { SavingsSpotlightData } from "@/constants/dummyData/homeData";

const SavingsSpotlight = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div
          className={styles.imageContainer}
          style={{
            backgroundImage: `url(${SavingsSpotlightData.coverImage})`,
          }}
        />

        <div className={styles.contentContainer}>
          <Text
            variant="bigshoulders35Semibold"
            color="goldRush2"
            className={styles.title}
          >
            {SavingsSpotlightData?.title}
          </Text>

          <Text
            variant="poppins18Regular"
            color="white"
            className={styles.description}
          >
            {SavingsSpotlightData?.description}
          </Text>
        </div>
      </div>
    </section>
  );
};

export default SavingsSpotlight;

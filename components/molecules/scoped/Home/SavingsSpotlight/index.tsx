import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { SavingsSpotlightData } from "@/constants/dummyData/homeData";

const SavingsSpotlight = () => {
  return (
    <div className={styles.container}>
      <div
        className={styles.imageContainer}
        style={{
          backgroundImage: `url(${SavingsSpotlightData.coverImage.src})`,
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

        <Text variant="poppins14Regular" color="white" className={styles.text}>
          {SavingsSpotlightData?.description}
        </Text>
      </div>
    </div>
  );
};

export default SavingsSpotlight;

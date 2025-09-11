import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { howItWorkData } from "@/constants/dummyData/homeData";

const HowItWork = () => {
  return (
    <div
      className={`${styles.mainContainer}`}
      style={{
        backgroundImage: `url(${howItWorkData.coverImage})`,
      }}
    >
      <div className={`${styles.container}`}>
        <div className={styles.contentContainer}>
          <Text
            variant="bigshoulders35Semibold"
            color="goldRush2"
            className={styles.title}
          >
            {howItWorkData?.title}
          </Text>

          <Text
            variant="poppins18Regular"
            color="white"
            className={styles.description}
          >
            {howItWorkData?.description}
          </Text>
        </div>

        {/* <div className={styles.imageContainer}>
        <Image
          src={howItWorkData?.workImage}
          width={200}
          height={200}
          alt=""
        />
      </div> */}
        <div
          className={styles.imageContainer}
          style={{
            backgroundImage: `url(${howItWorkData.workImage})`,
          }}
        />
      </div>
    </div>
  );
};

export default HowItWork;

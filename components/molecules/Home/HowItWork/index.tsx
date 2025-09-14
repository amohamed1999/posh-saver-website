import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { howItWorkData } from "@/constants/dummyData/homeData";
import Image from "next/image";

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
            variant="bigshoulders45Semibold"
            color="goldRush2"
            className={styles.title}
          >
            {howItWorkData?.title}
          </Text>

          <div className={styles.stepContainer}>
            {howItWorkData?.steps?.map((item, index) => (
              <div key={index} className={styles.stepWrapper}>
                <Image
                  src={item?.icon}
                  width={66}
                  height={66}
                  alt="how it work step"
                />

                <div className={styles.stepInfo}>
                  <Text
                    variant="roboto18Semibold"
                    color="white"
                    className={styles.description}
                  >
                    {`${item?.id}- ${item?.title}`}
                  </Text>
                  <Text
                    variant="poppins14Regular"
                    color="white"
                    className={styles.description}
                  >
                    {item?.subtitle}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>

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

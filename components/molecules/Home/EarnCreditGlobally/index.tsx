import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import { creditGloballyData } from "@/constants/dummyData/homeData";
import Link from "next/link";

const EarnCreditGlobally = () => {
  return (
    <div
      className={`${styles.container}`}
      style={{
        backgroundImage: `url(${creditGloballyData.coverImage})`,
      }}
    >
      <div className={styles.innerContainer}>
        <div className={styles.content}>
          <Text variant="bigshoulders40Semibold" color="blackPearl5">
            {creditGloballyData?.title}
          </Text>

          <div className={styles.stepContainer}>
            {creditGloballyData?.steps?.slice(0, 5).map((item, index) => (
              <div key={index} className={styles.stepWrapper}>
                <Text variant="roboto20Semibold" color="goldRush2">
                  {item?.title}
                </Text>
              </div>
            ))}

            {creditGloballyData?.steps?.length > 5 && (
              <Link href="">
                <Text variant="roboto20Semibold" color="goldRush2">
                  More...
                </Text>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarnCreditGlobally;

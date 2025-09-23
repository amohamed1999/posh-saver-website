import Image from "next/image";
import styles from "./style.module.css";
import { whereRedeemdata } from "@/constants/dummyData/homeData";
import { whereRedeemDataTwo } from "@/constants/dummyData/homeData";
import Text from "@/components/atoms/Text";

function Where_To_Redeem() {
  return (
     <>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Text
              color="goldRush2"
              variant="poppins36Semibold"
              className={`${styles.title} ${styles.pls}`}
            >
              {whereRedeemdata?.header.title}
            </Text>
            <Text
              variant="poppins20Regular"
              color="blackPearl5"
              className={styles.subtitle}
            >
              {whereRedeemdata?.header.subtitle}
            </Text>
          </div>

          <div className={styles.cards}>
            {whereRedeemdata?.cards?.map((item, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className={styles.image}
                  />
                </div>
                <Text
                  variant="roboto18Semibold"
                  color="goldRush2"
                  className={styles.pls}
                >
                  {item.title}
                </Text>
                <Text
                  color="blackPearl5"
                  variant="roboto14Regular400"
                  className={`${styles.cardText} ${styles.pls}`}
                >
                  {item.text}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Text
              variant="poppins20Regular"
              color="blackPearl5"
              className={styles.subtitle}
            >
              {whereRedeemDataTwo?.header.subtitle}
            </Text>
          </div>

          <div className={styles.cards}>
            {whereRedeemDataTwo?.cards?.map((item, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className={styles.image}
                  />
                </div>
                <Text
                  variant="roboto18Semibold"
                  color="goldRush2"
                  className={styles.pls}
                >
                  {item.title}
                </Text>
                <Text
                  color="blackPearl5"
                  variant="roboto14Regular400"
                  className={`${styles.cardText} ${styles.pls}`}
                >
                  {item.text}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Where_To_Redeem

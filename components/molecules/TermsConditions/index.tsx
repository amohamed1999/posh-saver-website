import { termsData } from "@/constants/dummyData/homeData";
import styles from "./style.module.css";
import Text from "@/components/atoms/Text";

function TermsConditions() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {termsData.map((item) => (
          <div key={item.id}>
            <Text
              variant="roboto14Regular"
              color="blackPearl5"
              className={styles.text}
            >
              {item.text}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TermsConditions;

import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";

export default function EdusavingHeader() {
  return (
    <div className={styles.container}>
      <div className={styles.imageSection} />
      <div className={styles.textSection}>
        <Text
          variant="helvetica18Bold"
          color="goldRush2"
          className={styles.text}
        >
          RECEIVE 25% CREDIT IN YOUR POSH SAVER WALLET ON ANY SCHOOL OR
          UNIVERSITY FEES, ANYWHERE IN THE WORLD.
        </Text>
      </div>
    </div>
  );
}

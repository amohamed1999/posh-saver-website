import Title from "../Title";
import styles from "./styles.module.css";
import Image from "next/image";

export default function HowItWorks() {
  return (
    <div className={styles.container}>
      <Title title="HOW IT WORKS?" />
      <div className={styles.imageContainer}>
        <div className={styles.imageSection}>
          <Image
            src="/assets/images/how-it-works-image-773fe2.jpg"
            alt="How It Works"
            width={538.97}
            height={383.98}
            className={styles.image}
          />
        </div>
        <div className={styles.imageSectionTwo}>
          <Image
            src="/assets/images/how-it-works-section2-image-2c17fd.jpg"
            alt="How It Works"
            width={561.03}
            height={403.98}
            className={styles.image}
          />
        </div>
      </div>
    </div>
  );
}

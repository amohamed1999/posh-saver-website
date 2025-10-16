import styles from "./styles.module.css";
import Title from "../Title";
import Image from "next/image";

export default function EducationCategoryCoversEverything() {
  return (
    <div className={styles.container}>
      <Title title="THE EDUCATION CATEGORY COVERS EVERY FORM OF EDUCATIONAL EXPENSE" />

      <div className={styles.imageContainer}>
        <Image
          src="/assets/images/education-category-hero-741887.jpg"
          alt="Education Category Hero"
          width={600}
          height={619}
          objectFit="cover"
          className={styles.heroImage}
        />
      </div>
    </div>
  );
}

import styles from "./styles.module.css";
import Title from "../Title";
import WhereToRedeemCategories from "../../../organisms/Home/WhereToRedeem/WhereToRedeemCategories";

export default function WhereToRedeem() {
  return (
    <div className={styles.container}>
      <Title title="WHERE TO REDEEM YOUR CREDIT GLOBALLY?" />
      <WhereToRedeemCategories />
    </div>
  );
}

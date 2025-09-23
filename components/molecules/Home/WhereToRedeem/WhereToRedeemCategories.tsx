import Link from "next/link";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import { whereToRedeemData } from "@/constants/dummyData/homeData";
import Text from "@/components/atoms/Text";
import iconList from "@/components/atoms/Icon/list";

export default function WhereToRedeemCategories() {
  return (
    <>
      <div className={styles.categoriesGrid}>
        {whereToRedeemData.categories.map((category) => (
          <Link
            href={"/where-you-can-redeem"}
            key={category.id}
            className={styles.categoryItem}
          >
            <div className={styles.iconContainer}>
              <Icon
                name={category.icon as keyof typeof iconList}
                size={35}
                color="goldRush2"
              />
            </div>
            <Text
              variant="roboto18Semibold"
              color="white"
              className={styles.categoryTitle}
            >
              {category.title}
            </Text>
          </Link>
        ))}
      </div>
      <div className={styles.mobileCategoriesGrid}>
        {whereToRedeemData.categories.map((category) => (
          <Link
            href={"/where-you-can-redeem"}
            key={`mobile-${category.id}`}
            className={styles.mobileCategoryItem}
          >
            <div className={styles.mobileIconContainer}>
              <Icon
                name={category.icon as keyof typeof iconList}
                size={30}
                color="goldRush2"
              />
            </div>
            <span className={styles.mobileCategoryTitle}>{category.title}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

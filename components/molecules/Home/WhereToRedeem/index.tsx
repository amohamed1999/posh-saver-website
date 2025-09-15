import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import { whereToRedeemData } from "@/constants/dummyData/homeData";
import styles from "./styles.module.css";
import iconList from "@/components/atoms/Icon/list";
import Link from "next/link";

const WhereToRedeem = () => {
  return (
    <>
      <div
        className={`${styles.container} ${styles.desktopContainer}`}
        style={{
          backgroundImage: `url(${whereToRedeemData.coverImage})`,
        }}
      >
        {/* Background overlay */}
        <div className={styles.backgroundOverlay} />

        {/* Desktop Layout */}
        <div className={styles.mainContainer}>
          {/* Left Section - Title and Categories */}
          <div
            className={styles.leftSection}
            style={{
              backgroundImage: `url(${whereToRedeemData.leftSectionCoverImage})`,
            }}
          >
            <div className={styles.titleSection}>
              <Text
                variant="bigshoulders45Semibold"
                color="goldRush2"
                className={styles.title}
              >
                {whereToRedeemData.title}
              </Text>
            </div>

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
          </div>

          {/* Right Section - Description */}
          <div className={styles.rightSection}>
            {/* Background overlay */}
            <div className={styles.backgroundOverlay} />

            <div className={styles.descriptionContainer}>
              <Text
                variant="poppins18Regular"
                color="white"
                className={styles.description}
              >
                {whereToRedeemData.description}
              </Text>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Layout */}

      <div
        className={`${styles.container} ${styles.mobileBackgroundContainer}`}
        style={{
          backgroundImage: `url(${whereToRedeemData.leftSectionCoverImage})`,
        }}
      >
        <div className={styles.mobileContainer}>
          {/* Title Section */}
          <div className={styles.mobileTitleSection}>
            <h2 className={styles.mobileTitle}>{whereToRedeemData.title}</h2>
          </div>

          {/* Categories Grid */}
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
                <span className={styles.mobileCategoryTitle}>
                  {category.title}
                </span>
              </Link>
            ))}
          </div>

          {/* Description Section */}
          <div className={styles.mobileDescriptionSection}>
            <Text
              variant="poppins14Medium"
              color="blackPearl5"
              className={styles.mobileDescription}
            >
              {whereToRedeemData.description}
            </Text>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhereToRedeem;

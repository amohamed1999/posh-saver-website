import Text from "@/components/atoms/Text";
import VideoMolecule from "../VideoMolecule";
import styles from "./styles.module.css";
import Link from "next/link";
import { mainBannerData } from "@/constants/dummyData/homeData";

const MainBanner = () => {
  return (
    <div className={styles.container}>
      <VideoMolecule
        videoSource={mainBannerData?.videoSource}
        customContainer={styles.videoContainer}
      />

      <div className={styles.content}>
        <Text
          variant="bigshoulders39Semibold"
          color="goldRush2"
          className={styles.title}
        >
          {mainBannerData?.title}
        </Text>

        <Link href={"/memberships"} className={styles.linkBtn}>
          <div className={styles.navigationText}>
            <Text
              variant="roboto20Semibold"
              color="blackPearl5"
              className={styles.defaultText}
            >
              {mainBannerData?.defaultText}
            </Text>
            <Text
              variant="roboto20Semibold"
              color="white"
              className={styles.hoverText}
            >
              {mainBannerData?.hoverText}
            </Text>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default MainBanner;

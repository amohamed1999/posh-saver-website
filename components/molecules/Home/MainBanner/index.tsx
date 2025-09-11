import Text from "@/components/atoms/Text";
import VideoMolecule from "../VideoMolecule";
import styles from "./styles.module.css";
import Link from "next/link";
import { mainBanner } from "@/constants/dummyData/homeData";

const MainBanner = () => {
  return (
    <div className={styles.container}>
      <VideoMolecule videoSource={mainBanner?.videoSource} />

      <div className={styles.content}>
        <Text
          variant="bigshoulders39Semibold"
          color="goldRush2"
          className={styles.title}
        >
          {mainBanner?.title}
        </Text>

        <Link href={"#"} className={styles.linkBtn}>
          <div className={styles.navigationText}>
            <Text
              variant="roboto20Semibold"
              color="blackPearl5"
              className={styles.defaultText}
            >
              {mainBanner?.defaultText}
            </Text>
            <Text
              variant="roboto20Semibold"
              color="white"
              className={styles.hoverText}
            >
              {mainBanner?.hoverText}
            </Text>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default MainBanner;

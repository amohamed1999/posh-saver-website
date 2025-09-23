"use client";

import { useRef } from "react";
import Text from "@/components/atoms/Text";
import VideoMolecule from "../VideoMolecule";
import styles from "./styles.module.css";
import { EarnAndSaveData } from "@/constants/dummyData/homeData";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useAnimatedPercentages } from "@/hooks/useAnimatedPercentages";

const EarnAndSave = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(containerRef, { threshold: 0.5 });

  const animatedPercentages = useAnimatedPercentages(
    EarnAndSaveData?.data || [],
    isInView
  );

  return (
    <section className={styles.section} ref={containerRef}>
      <VideoMolecule
        videoSource={EarnAndSaveData.videoSource}
        customContainer={styles.videoContainer}
      />
      <div className={styles.overlay} />
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          {EarnAndSaveData.data.map((item, index) => {
            const isEven = item.id % 2 === 0;
            const textColor = isEven ? "blackPearl5" : "white";
            const dividerColor = isEven
              ? "var(--color-black-pearl-5)"
              : "var(--color-white)";

            return (
              <div className={styles.content} key={index}>
                <div
                  className={styles.divider}
                  style={{ backgroundColor: dividerColor }}
                />

                <Text
                  variant="roboto35Semibold"
                  color={textColor}
                  className={styles.title}
                >
                  {`${item.id}- ${item.title}`}
                </Text>

                <div className={styles.mainInfo}>
                  <Text
                    variant="roboto69Semibold"
                    color={textColor}
                    className={styles.percentage}
                  >
                    {`${item.subtitle} ${animatedPercentages[index]}%`}
                  </Text>

                  <Text
                    variant="robotoslab36Semibold"
                    color={textColor}
                    className={styles.category}
                  >
                    {item.category}
                  </Text>
                </div>

                <div
                  className={styles.divider}
                  style={{ backgroundColor: dividerColor }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EarnAndSave;

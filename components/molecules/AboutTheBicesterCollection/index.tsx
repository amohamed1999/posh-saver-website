import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import Link from "next/link";
import Card from "./Card";
import { AboutTheBicesterCollectionItem } from "./types";
import { AboutTheBicesterCollectionData } from "@/constants/dummyData/AboutTheBicesterCollection";

function AboutTheBicesterCollection() {
  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <Text variant="roboto23Semibold" color="goldRush2">
          About The Bicester Collection
        </Text>
      </div>
      <div className={styles.containerCard}>
        {AboutTheBicesterCollectionData?.map(
          (item: AboutTheBicesterCollectionItem) => (
            <Card
              key={item.id}
              id={item.id}
              title={item.title}
              content={item.content}
              underline={item.underline}
            />
          )
        )}
      </div>
    </div>
  );
}

export default AboutTheBicesterCollection;

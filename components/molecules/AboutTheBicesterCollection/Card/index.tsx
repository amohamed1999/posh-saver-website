import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import Link from "next/link";
import { AboutTheBicesterCollectionItem } from "../types";

function Card({
  id,
  title,
  content,
  underline,
}: AboutTheBicesterCollectionItem) {
  return (
    <div className={styles.card} key={id}>
      {underline && (
        <Text
          variant="opensans14RegularCondensed"
          className={styles.underline}
          color="armadillo"
        >
          {underline}
        </Text>
      )}
      <Text variant="opensans14RegularCondensed" color="armadillo">
        {title}
      </Text>
      <Text
        variant="opensans14Regular"
        color="coolGray"
        className={styles.text}
      >
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </Text>
    </div>
  );
}

export default Card;

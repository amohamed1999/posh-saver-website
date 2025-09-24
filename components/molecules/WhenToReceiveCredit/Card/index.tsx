import React from "react";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import { Step } from "../types";
import iconList from "@/components/atoms/Icon/list";
function Card({ icon, text, title }: Step) {
  return (
    <div className={styles.container}>
      <Icon name={icon as keyof typeof iconList} width={45} height={45} />
      <div className={styles.content}>
        <Text variant="roboto20Regular" color="goldRush2">
          {title}
        </Text>
        <Text variant="opensans14Regular" color="blackPearl5">
          {text}
        </Text>
      </div>
    </div>
  );
}

export default Card;

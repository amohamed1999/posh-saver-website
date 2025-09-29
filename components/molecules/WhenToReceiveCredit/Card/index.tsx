import React from "react";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import { Step } from "../types";
import iconList from "@/components/atoms/Icon/list";

function Card({ icon, text, title }: Step) {
  return (
    <div className={styles.container}>
      <Icon
        name={icon as keyof typeof iconList}
        width={icon === "party" ? 120 : 45}
        height={icon === "party" ? 120 : 45}
      />

      {icon === "party" && (
        <a
          style={{
            visibility: "hidden",
            position: "absolute",
            top: 0,
            left: 0,
          }}
          href="https://lordicon.com/"
        >
          Icons by Lordicon.com
        </a>
      )}
      <div className={styles.content}>
        <Text variant="opensans22Regular" color="goldRush2">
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

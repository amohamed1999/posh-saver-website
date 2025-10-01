import React from "react";
import { TitleProps } from "./types";
import styles from "./styles.module.css";
import getClassName from "@/utils/getClassName";

const Title: React.FC<TitleProps> = ({ title, className }) => {
  return (
    <div className={getClassName([styles.container, className ?? ""])}>
      <h2 className={styles.text}>{title}</h2>
    </div>
  );
};

export default Title;

import React from "react";
import styles from "./styles.module.css";
function Button({ Text }: { Text: string }) {
  return (
    <button className={styles.btn} type="submit">
      {Text}
    </button>
  );
}

export default Button;

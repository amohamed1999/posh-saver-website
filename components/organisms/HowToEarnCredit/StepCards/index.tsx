import React from "react";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import { StepProps } from "../types";
import { IconProps } from "@/components/atoms/Icon/types";

// type StepPropsWithIcon = Omit<StepProps, "Icon"> & { Icon: IconProps["name"] };

function StepCards({ Steps }: { Steps: StepProps[] }) {
  return (
    <div className={styles.container}>
      {Steps.map((e) => (
        <div className={styles.CardContainer} key={e.id}>
          <div className={styles.iconContainer}>
            <Icon name={e.Icon as IconProps["name"]} width={130} height={130} />
            {e.Arrow && (
              <Icon
                name="howToEarnCreditArrow"
                className={e.rotate ? styles.arrow : styles.Rotatearrow}
                width={150}
                height={50}
              />
            )}
          </div>
          <Text
            variant="opensans15Regular"
            className={styles.title}
            color="blackPearl5"
          >
            {e.Title}
          </Text>
        </div>
      ))}
    </div>
  );
}

export default StepCards;

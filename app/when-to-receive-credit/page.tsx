import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import Card from "@/components/organisms/WhenToReceiveCredit/Card";
import { dataReceive } from "@/constants/dummyData/WhenToReceiveCredit";

function page() {
  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <Text variant="roboto25Semibold" color="goldRush2">
          {dataReceive.title}
        </Text>
        <Text variant="roboto14Semibold" color="blackPearl5">
          {dataReceive.text}
        </Text>
      </div>
      <div className={styles.containerCard}>
        <div className={styles.Cards}>
          {dataReceive.steps.map(
            (e) =>
              e.id % 2 == 1 && (
                <Card key={e.id} icon={e.Icon} title={e.title} text={e.Text} />
              )
          )}
        </div>
        <div className={styles.Cards}>
          {dataReceive.steps.map(
            (e) =>
              e.id % 2 == 0 && (
                <Card key={e.id} icon={e.Icon} title={e.title} text={e.Text} />
              )
          )}
        </div>
      </div>
    </div>
  );
}

export default page;

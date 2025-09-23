import Text from "@/components/atoms/Text";
import React from "react";
import styles from "./styles.module.css";
import StepCards from "@/components/molecules/HowToEarnCredit/StepCards";
import { Notes, steps } from "@/constants/dummyData/HowToEarnCredit";
import NoteCard from "@/components/molecules/HowToEarnCredit/NoteCard";

function Page() {
  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <Text variant="opensans22Regular" color="goldRush2">
          How to Earn Credit with Posh Saver?
        </Text>
      </div>
      <div className={styles.content}>
        <StepCards Steps={steps} />
        <NoteCard
          title={Notes.title}
          AlphaList={Notes.AlphaList}
          heading={Notes.heading}
          list={Notes.list}
        />
      </div>
    </div>
  );
}

export default Page;

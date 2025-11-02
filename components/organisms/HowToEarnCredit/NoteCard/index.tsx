import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import Link from "next/link";
import { NotesProps } from "../types";

function NoteCard({ title, list, AlphaList, heading }: NotesProps) {
  return (
    <div className={styles.noteContainer}>
      <div className={styles.Note}>
        <Text
          variant="fontawesome14Black"
          className={styles.heading}
          color="black4"
        >
          Important Note
        </Text>
        <p>
          <Text variant="opensans14Regular" color="black4">
            {title}
          </Text>
          <ol className={styles.list}>
            {list.map((e, i) => (
              <li className={styles.point} key={i}>
                {e}
              </li>
            ))}

            <ol className={styles.Alpha}>
              {AlphaList.map((e, i) => (
                <li className={styles.point} key={i}>
                  {e}
                </li>
              ))}
            </ol>
          </ol>
        </p>
      </div>
      <div className={styles.Note}>
        <Text variant="opensans14Regular" color="black4">
          <Text variant="fontawesome14Black" color="black4">
            Note:
          </Text>{" "}
          {heading}
        </Text>
        <div className={styles.btnContrainer}>
          <Link href="/unaccepted-receipts" className={styles.btn}>
            Unaccepted Receipts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;

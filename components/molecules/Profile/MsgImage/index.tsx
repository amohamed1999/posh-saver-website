"use client";

import Icon from "@/components/atoms/Icon";
import { MsgImageProps } from "./types";
import styles from "./styles.module.css";

export default function MsgImage({
  messageImage,
  popoverId,
  msgImageModal,
  handleSaveFile,
}: MsgImageProps) {
  return (
    <div className={styles.alignItemsCenter}>
      <button
        popoverTarget={popoverId}
        popoverTargetAction="show"
        className={styles.messageImgageContainer}
        onClick={() => {
                    messageImage && msgImageModal?.(messageImage);
        }}
      >
        <div className={styles.messageImageOverlay}>
          <Icon size={48} name="close" />
        </div>
        <img src={messageImage} className={styles.messageImage} />
      </button>
      <div className={styles.p2}>
        <button
          onClick={() => handleSaveFile(messageImage)}
          className={styles.downloadButton}
        >
          <Icon name="file" size={24} />
        </button>
      </div>
    </div>
  );
}

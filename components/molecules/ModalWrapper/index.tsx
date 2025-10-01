"use client";
// import CLOSE_ICON from '/public/Images/close-btn-icon.svg'
import { ModalWrapperProps } from "./types";
import styles from "./styles.module.css";
import Image from "next/image";
import Icon from "@/components/atoms/Icon";

export default function ModalWrapper({
  children,
  size,
  hideCloseBtn = false,
  isEtisaltPin = false,
  id,
}: ModalWrapperProps) {
  return (
    <div
      className={`${styles.modal} ${isEtisaltPin ? styles.isEtisaltPin : ""}`}
    >
      <div className={`${styles.modalBox} ${size && styles[size]}`}>
        {!hideCloseBtn && (
          <div className={styles.closeBtnContainer}>
            <button popoverTarget={id} popoverTargetAction="hide">
              {/* <Image width={24} height={24} src={CLOSE_ICON} alt="closeIcon" /> */}
              <Icon name="close" size={24} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

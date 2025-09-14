import React from "react";
import Icon from "@/components/atoms/Icon";
import getClassName from "@/utils/getClassName";
import styles from "./styles.module.css";
import type { ModalContainerProps } from "./types";

export default function ModalContainer({
  id,
  children,
  className,
  contentClassName,
  showCloseButton = true,
  closeButtonClassName,
  closeButtonIconSize = 30,
  onClose,
}: ModalContainerProps) {
  return (
    <div
      id={id}
      popover="auto"
      className={getClassName([styles.modalContainer, className ?? ""])}
    >
      <div
        className={getClassName([styles.modalContent, contentClassName ?? ""])}
      >
        {showCloseButton && (
          <button
            popoverTarget={id}
            popoverTargetAction="hide"
            className={getClassName([
              styles.closeButton,
              closeButtonClassName ?? "",
            ])}
            onClick={onClose ?? undefined}
          >
            <Icon name="close" size={closeButtonIconSize} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

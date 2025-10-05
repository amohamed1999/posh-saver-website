import { CustomToastProps } from "./types";
import styles from "./styles.module.css";
import Icon from "../../../atoms/Icon";
import Text from "../../../atoms/Text";

export default function CustomToast({
  toastType,
  title,
  msg,
  showCloseIcon = false,
}: CustomToastProps) {
  const icons: Record<
    string,
    keyof typeof import("../../../atoms/Icon/list").default
  > = {
    warning: "file",
    danger: "close",
    info: "globe",
    success: "about",
  };
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <Icon name={icons[toastType]} size={24} />
        </div>
        {title && (
          <Text
            variant="roboto18Semibold"
            color="carbon"
            className={styles.title}
          >
            {title}
          </Text>
        )}
        {showCloseIcon && (
          <div className={styles.closeBtn}>
            <Icon name="close" size={20} />
          </div>
        )}
      </div>

      {msg && (
        <div className={styles.messageContainer}>
          <Text variant="roboto14Regular" color="trout" className={styles.msg}>
            {msg}
          </Text>
        </div>
      )}
    </div>
  );
}

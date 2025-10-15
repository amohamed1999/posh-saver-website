import { CustomToastProps } from "./types";
import styles from "./styles.module.css";
import Icon from "../../../atoms/Icon";
import Text from "../../../atoms/Text";
import { IconName } from "@/components/atoms/Icon/types";

export default function CustomToast({ data }: CustomToastProps) {
  const icons: Record<string, IconName> = {
    warning: "warning",
    danger: "danger",
    info: "info",
    success: "success",
  };
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <Icon name={icons[data.toastType]} size={20} />
        </div>
        {data.title && (
          <Text
            variant="roboto18Semibold"
            color="carbon"
            className={styles.title}
          >
            {data.title}
          </Text>
        )}
        {data.showCloseIcon && (
          <div className={styles.closeBtn}>
            <Icon name="close" size={14} />
          </div>
        )}
      </div>

      {data.msg && (
        <div className={styles.messageContainer}>
          <Text variant="roboto14Regular" color="trout" className={styles.msg}>
            {data.msg}
          </Text>
        </div>
      )}
    </div>
  );
}

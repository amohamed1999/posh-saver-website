import { Dropdown } from "antd";
import { NavMenuProps } from "./types";
import styles from "./styles.module.css";
import Icon from "../Icon";
import Text from "../Text";

export default function NavMenu({
  className,
  containerStyle,
  items = [],
  placeholder = "EMPTY_STRING",
  size = "large",
  prefixIcon,
  prefixIconSize = 16.52,
  ...props
}: NavMenuProps) {
  return (
    <div className={containerStyle}>
      <div
        className={`${styles.inputWithIconContainer} ${styles[size]} ${className}`}
      >
        {prefixIcon && (
          <Icon
            name={prefixIcon}
            width={prefixIconSize}
            height={prefixIconSize}
            className={styles.prefixIcon}
          />
        )}

        <Dropdown className={className} menu={{ items }} {...props}>
          <a
            onClick={(e) => e.preventDefault()}
            className={styles.navigationLink}
          >
            <Text
              variant="opensans12Regular"
              color="carbon"
              className={styles.navigationText}
            >
              {placeholder} <Icon name="angleDownGold" size={12} />
            </Text>
          </a>
        </Dropdown>
      </div>
    </div>
  );
}

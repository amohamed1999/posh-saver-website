import { LoaderProps } from "./types";
import Icon from "../Icon";
import styles from "./styles.module.css";

export default function Loader({ containerStyle, size }: LoaderProps) {
  const sizes = {
    Small: 24,
    Medium: 64,
    Large: 112,
  };

  return (
    <div className={`${styles.container} ${containerStyle}`}>
      <Icon name="loader" size={sizes[size]} color="goldRush" />
    </div>
  );
}

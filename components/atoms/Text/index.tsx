import { TextProps } from "./types";
import styles from "./styles.module.scss";

export default function Text({
  children,
  className,
  color,
  variant,
  ...props
}: TextProps) {
  return (
    <p
      {...props}
      className={`${styles[variant]} ${className} ${styles.text} ${color}`}
    >
      {children}
    </p>
  );
}

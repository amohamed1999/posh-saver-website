import { TextProps } from "./types";
import styles from "./styles.module.css";

export default function Text({
  children,
  className,
  color,
  variant,
  ...props
}: TextProps) {
  return (
    <span
      {...props}
      className={`${styles[variant]} ${className} ${styles.text} ${color}`}
    >
      {children}
    </span>
  );
}

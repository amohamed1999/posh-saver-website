import Link from "next/link";
import { NavLinkProps } from "./types";
import styles from "./styles.module.css";
import Text from "../Text";

export default function NavLink({
  href,
  label,
  className,
  textClassName,
}: NavLinkProps) {
  return (
    <Link
      href={href || "#"}
      className={`${styles.navigationLink} ${className}`}
    >
      <Text
        variant="opensans12Regular"
        color="goldRush2"
        className={`${styles.navigationText} ${textClassName}`}
      >
        {label}
      </Text>
    </Link>
  );
}

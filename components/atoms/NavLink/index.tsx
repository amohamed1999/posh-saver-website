"use client";

import { NavLinkProps } from "./types";
import styles from "./styles.module.css";
import Text from "../Text";
import { useRouter } from "next/navigation";

export default function NavLink({
  href,
  label,
  className,
  textClassName,
  popoverTarget,
  popoverTargetAction,
}: NavLinkProps) {
  const router = useRouter();
  return (
    <button
      className={`${styles.navigationLink} ${className}`}
      popoverTarget={popoverTarget}
      popoverTargetAction={popoverTargetAction}
      onClick={() => {
        router.push(href || "#");
      }}
    >
      <Text
        variant="opensans12Regular"
        color="goldRush2"
        className={`${styles.navigationText} ${textClassName}`}
      >
        {label}
      </Text>
    </button>
  );
}

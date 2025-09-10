import iconList from "./list";
import { IconProps } from "./types";
import styles from "./styles.module.css";
import Image from "next/image";

export default function Icon({
  name,
  size = 20,
  width,
  height,
  color,
  className,
  onClick,
}: IconProps) {
  return (
    <Image
      className={`${className} ${onClick ? styles.icon : ""}`}
      width={width ?? size}
      height={height ?? size}
      alt={name}
      src={iconList[name]}
      style={{
        height: height ?? size,
        width: width ?? size,
        color: color,
      }}
      onClick={onClick}
    />
  );
}

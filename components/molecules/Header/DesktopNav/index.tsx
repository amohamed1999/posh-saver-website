import NavMenu from "@/components/atoms/NavMenu";
import { defaultNavigationItems } from "..";
import NavLink from "@/components/atoms/NavLink";
import styles from "./styles.module.css";

export default function DesktopNav() {
  return (
    <ul className={styles.navigationList}>
      {defaultNavigationItems.map((navItem) => (
        <li key={navItem.id} className={styles.navigationItem}>
          {navItem.items ? (
            <NavMenu
              items={navItem.items}
              placeholder={navItem.label}
              size="small"
            />
          ) : (
            <NavLink href={navItem.href || "#"} label={navItem.label} />
          )}
        </li>
      ))}
    </ul>
  );
}

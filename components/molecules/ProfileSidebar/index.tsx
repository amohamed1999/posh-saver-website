"use client";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Text from "../../atoms/Text";
import { SIDEBAR_LINKS } from "@/constants/sidebarLinks";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import { ProfileSidebarProps } from "./types";

export default function ProfileSidebar({ children }: ProfileSidebarProps) {
  const pathname = usePathname();

  return (
    <div className={styles.main}>
      <div className={styles.sidebar}>
        <nav className={styles.desktopNav}>
          <div className={styles.navLinks}>
            {SIDEBAR_LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`${styles.navLink} ${
                  pathname === link.href ? styles.activeLink : ""
                }`}
              >
                <Icon name={link.icon} />
                <Text
                  variant="roboto16Regular"
                  color={pathname === link.href ? "blackPearl5" : "white"}
                  className={styles.linkText}
                >
                  {link.title}
                </Text>
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <main className={styles.content}>
        <Suspense
          fallback={
            <div className={styles.loader}>
              <Text variant="roboto18Semibold" color="goldRush2">
                Loading...
              </Text>
            </div>
          }
        >
          {children}
        </Suspense>
      </main>
    </div>
  );
}

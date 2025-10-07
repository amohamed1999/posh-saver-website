"use server";
import { Suspense } from "react";
import Link from "next/link";
import Text from "../../../atoms/Text";
import { SIDEBAR_LINKS } from "@/constants/sidebarLinks";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import { ProfileSidebarProps } from "./types";
import Loader from "@/components/atoms/Loader";
// import { headers } from "next/headers";

// async function getServerPath() {
//   const h = await headers();
//   const host = h.get("host");
//   const protocol = h.get("x-forwarded-proto") || "http";
//   const url = h.get("x-url") || ""; // x-url is not always set, so fallback
//   // If you want just the pathname, you may need to parse it from referer or url
//   const referer = h.get("referer");
//   // Example: extract pathname from referer
//   let pathname = "";
//   if (referer) {
//     try {
//       pathname = new URL(referer).pathname;
//     } catch {}
//   }
//   return { host, protocol, url, pathname };
// }

export default async function ProfileSidebar({
  children,
}: ProfileSidebarProps) {
  // TODO: Get the current path on the server side and highlight the active link
  // const { pathname } = await getServerPath();
  return (
    <div className={styles.main}>
      <div className={styles.sidebar}>
        <nav className={styles.desktopNav}>
          <div className={styles.navLinks}>
            {SIDEBAR_LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`${styles.navLink} `}
                // pathname === link.href ? styles.activeLink : ""
              >
                <Icon name={link.icon} />
                <Text
                  variant="roboto16Regular"
                  // color={pathname === link.href ? "blackPearl5" : "white"}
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
              <Loader size="Medium" />
            </div>
          }
        >
          {children}
        </Suspense>
      </main>
    </div>
  );
}

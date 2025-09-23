import styles from "./styles.module.css";

export default function layout({ children }: { children: React.ReactNode }) {
  return <main className={styles.membershipsPage}>{children}</main>;
}

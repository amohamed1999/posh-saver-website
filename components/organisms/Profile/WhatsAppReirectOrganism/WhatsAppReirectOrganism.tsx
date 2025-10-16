"use client";

import Text from "@/components/atoms/Text";
import Logo from "@/public/assets/images/logo.png";
import styles from "./styles.module.css";
import Link from "next/link";
import Image from "next/image";
export default function WhatsAppReirectOrganism() {
  return (
    <section className={styles.container}>
      <Image alt="circleImg" src={Logo} width={390} height={115} />
      <Text variant="robotoslab25Semibold" color="goldRush2">
        For assistance, please chat with us on WhatsApp
      </Text>

      <Link
        href={process.env.NEXT_PUBLIC_WHATSAPP_LINK || ""}
        className={styles.link}
      >
        <Text variant="robotoslab16Regular" color="black2">
          Open WhatsApp
        </Text>
      </Link>
    </section>
  );
}

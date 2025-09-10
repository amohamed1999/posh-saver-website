"use client";
import Link from "next/link";
import { HeaderProps } from "./types";
import Text from "@/components/atoms/Text";
import DropdownInput from "@/components/atoms/DropdownInput";
import styles from "./styles.module.css";
import Image from "next/image";

const defaultNavigationItems = [
  { id: "about", label: "About", href: "/about" },
  { id: "how-it-works", label: "How it works", href: "/how-it-works" },
  {
    id: "memberships",
    label: "Memberships",
    href: "/memberships",
    options: [
      { value: "basic", label: "Basic Plan" },
      { value: "premium", label: "Premium Plan" },
      { value: "enterprise", label: "Enterprise Plan" },
    ],
  },
  {
    id: "earning-credit",
    label: "Earning Credit",
    href: "/earning-credit",
    options: [
      { value: "referrals", label: "Referrals" },
      { value: "purchases", label: "Purchases" },
      { value: "reviews", label: "Reviews" },
    ],
  },
  {
    id: "redeeming-credit",
    label: "Redeeming Credit",
    href: "/redeeming-credit",
    options: [
      { value: "gift-cards", label: "Gift Cards" },
      { value: "discounts", label: "Discounts" },
      { value: "cash-back", label: "Cash Back" },
    ],
  },
  { id: "edusaving", label: "EDUSAVING", href: "/edusaving" },
];

export default function Header({
  navigationItems = defaultNavigationItems,
  logoAlt = "Posh Saver",
  className,
}: HeaderProps) {
  const handleNavigationClick = (item: (typeof navigationItems)[0]) => {
    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <header className={`${styles.header} ${className || ""}`}>
      {/* Logo Section */}
      <div className={styles.logoSection}>
        <Image
          src="/assets/images/logo-desktop.png"
          alt={logoAlt}
          width={873}
          height={120}
          className={styles.logoDesktop}
        />
        <Image
          src="/assets/images/logo-mobile.png"
          alt={logoAlt}
          width={623}
          height={120}
          className={styles.logoMobile}
        />
      </div>

      {/* Navigation Section */}
      <nav className={styles.navigationSection}>
        <ul className={styles.navigationList}>
          {navigationItems.map((item) => (
            <li key={item.id} className={styles.navigationItem}>
              {item.options ? (
                <DropdownInput
                  options={item.options}
                  placeholder={item.label}
                  size="small"
                  className={styles.navigationDropdown}
                  containerStyle={styles.dropdownWrapper}
                />
              ) : (
                <Link
                  href={item.href || "#"}
                  className={styles.navigationLink}
                  onClick={() => handleNavigationClick(item)}
                >
                  <Text
                    variant="opensans12Regular"
                    color="goldRush2"
                    className={styles.navigationText}
                  >
                    {item.label}
                  </Text>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

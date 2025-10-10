"use client";
import styles from "./styles.module.css";
import Image from "next/image";
import { NavigationItem } from "./types";
import Link from "next/link";
import MobileNav from "./MobileNav";
import DesktopNav from "./DesktopNav";
import Topbar from "./Topbar";
import { Customer } from "@/actions/Customers/types";

export const defaultNavigationItems: NavigationItem[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "how-it-works", label: "How it works", href: "/#works" },
  {
    id: "memberships",
    label: "Memberships",
    href: "#",
    items: [
      {
        key: "MembershipTiers",
        label: <Link href="/memberships">Membership Tiers</Link>,
      },
      {
        key: "MembershipComparison",
        label: <Link href="/membership-comparison">Membership Comparison</Link>,
      },
      {
        key: "HowToJoin",
        label: <Link href="/how-to-become-a-member">How to Join?</Link>,
      },
      {
        key: "WhentoRenew?",
        label: <Link href="/when-to-renew">When to Renew?</Link>,
      },
      {
        key: "HowWhenToRenewYourMembership",
        label: (
          <Link href="/how-when-to-renew-your-membership">How to Renew?</Link>
        ),
      },
    ],
  },
  {
    id: "earning-credit",
    label: "Earning Credit",
    href: "#",
    items: [
      {
        key: "HowToEarnCredit",
        label: <Link href="/how-to-earn-credit">How to Earn Credit?</Link>,
      },
      {
        key: "WhereToEarnCredit",
        label: <Link href="/where-to-earn-credit">Where To Earn Credit?</Link>,
      },
      {
        key: "WhenToEarnCredit",
        label: <Link href="/when-to-receive-credit">When To Earn Credit?</Link>,
      },
      {
        key: "UnacceptedReceipts",
        label: <Link href="/unaccepted-receipts">Unaccepted Receipts</Link>,
      },
      {
        key: "EarningCreditExample",
        label: <Link href="/example">Earning Credit Example</Link>,
      },
    ],
  },
  {
    id: "redeeming-credit",
    label: "Redeeming Credit",
    href: "#",
    items: [
      {
        key: "HowToRedeem",
        label: <Link href="/how-to-redeem">How to Redeem?</Link>,
      },
      {
        key: "WhereToRedeem",
        label: <Link href="/where-you-can-redeem">Where To Redeem?</Link>,
      },
      {
        key: "WhenToRedeem",
        label: <Link href="/when-to-redeem">When to Redeem?</Link>,
      },
      {
        key: "RedemptionExample",
        label: <Link href="/redemption-example">Redemption Example</Link>,
      },
    ],
  },
  { id: "edusaving", label: "EDUSAVING", href: "/edusaving" },
];

export default function Header({ userData }: { userData?: Customer | null }) {
  return (
    <header className={styles.header}>
      <Topbar userData={userData} />
      {/* Logo Section */}
      <Link href="/" className={styles.logoSection}>
        <Image
          src="/assets/images/logo-desktop.png"
          alt="Posh Saver"
          width={873}
          height={120}
          className={styles.logoDesktop}
        />
        <Image
          src="/assets/images/logo-mobile.png"
          alt="Posh Saver"
          width={623}
          height={120}
          className={styles.logoMobile}
        />
      </Link>

      {/* Navigation Section */}
      <nav className={styles.navigationSection}>
        <DesktopNav />
        <MobileNav />
      </nav>
    </header>
  );
}

"use client";
import styles from "./styles.module.css";
import Image from "next/image";
import { NavigationItem } from "./types";
import Link from "next/link";
import MobileNav from "./MobileNav";
import DesktopNav from "./DesktopNav";
import Topbar from "./Topbar";
import { Customer } from "@/actions/Customers/types";
import NavLink from "@/components/atoms/NavLink";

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
        label: (
          <NavLink
            href="/memberships"
            label="Membership Tiers"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "MembershipComparison",
        label: (
          <NavLink
            href="/membership-comparison"
            label="Membership Comparison"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "HowToJoin",
        label: (
          <NavLink
            href="/how-to-become-a-member"
            label="How to Join?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "WhentoRenew?",
        label: (
          <NavLink
            href="/when-to-renew"
            label="When to Renew?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "HowWhenToRenewYourMembership",
        label: (
          <NavLink
            href="/how-when-to-renew-your-membership"
            label="How to Renew?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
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
        label: (
          <NavLink
            href="/how-to-earn-credit"
            label="How to Earn Credit?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "WhereToEarnCredit",
        label: (
          <NavLink
            href="/where-to-earn-credit"
            label="Where To Earn Credit?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "WhenToEarnCredit",
        label: (
          <NavLink
            href="/when-to-receive-credit"
            label="When To Earn Credit?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "UnacceptedReceipts",
        label: (
          <NavLink
            href="/unaccepted-receipts"
            label="Unaccepted Receipts"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "EarningCreditExample",
        label: (
          <NavLink
            href="/example"
            label="Earning Credit Example"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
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
        label: (
          <NavLink
            href="/how-to-redeem"
            label="How to Redeem?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "WhereToRedeem",
        label: (
          <NavLink
            href="/where-you-can-redeem"
            label="Where To Redeem?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "WhenToRedeem",
        label: (
          <NavLink
            href="/when-to-redeem"
            label="When to Redeem?"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
      },
      {
        key: "RedemptionExample",
        label: (
          <NavLink
            href="/redemption-example"
            label="Redemption Example"
            className={styles.subNavLink}
            textClassName={styles.subNavLinkText}
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
          />
        ),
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

"use client";
import Text from "../../../atoms/Text";
import Icon from "../../../atoms/Icon";
import styles from "./styles.module.css";
import LoginModal from "@/components/molecules/Header/LoginModal";
import Link from "next/link";
import { Customer } from "@/actions/Customers/types";
import { logout } from "@/actions/Auth";
import { useRouter } from "next/navigation";

export default function Topbar({ userData }: { userData?: Customer | null }) {
  const router = useRouter();

  // useAutoLogin();
  // const dispatch = useDispatch();
  // const searchParams = useSearchParams();

  // useEffect(() => {
  //   if (
  //     searchParams.has("payment") &&
  //     searchParams.get("payment") === "success"
  //   ) {
  //     showToast({
  //       toastType: "success",
  //       title: "Registeration Successful! Please Login",
  //       showCloseIcon: true,
  //     });
  //   }

  //   if (
  //     searchParams.has("paymentStatus") &&
  //     searchParams.get("paymentStatus") === "CANCELLED"
  //   ) {
  //     showToast({
  //       toastType: "danger",
  //       title: "Quotation payment cancelled!",
  //       showCloseIcon: true,
  //     });
  //   } else if (
  //     searchParams.has("payment_quotation") &&
  //     searchParams.get("payment_quotation") === "success"
  //   ) {
  //     showToast({
  //       toastType: "success",
  //       title: "Quotation Payment Successful!",
  //       showCloseIcon: true,
  //     });
  //   }

  // if (
  //   searchParams.has('payment_renewal') &&
  //   searchParams.get('payment_renewal') === 'success'
  // ) {
  //   showToast({
  //     toastType: 'success',
  //     title: `Card Renewal Successful!`,
  //     showCloseIcon: true,
  //   })
  // }
  // }, [searchParams]);

  const LOGGEDIN_TOPBAR_LINKS: Array<{
    title: string;
    iconName: keyof typeof import("../../../atoms/Icon/list").default;
    alt: string;
    width: number;
    height: number;
    href: string;
    className?: string;
    popoverTarget?: string;
    onclick?: () => Promise<void>;
  }> = [
    {
      title: "My Wallet",
      iconName: "walletLogo",
      alt: "walletIcon",
      width: 16.53,
      height: 14.98,
      href: "/profile/my-wallet",
    },
    {
      title: "Profile",
      iconName: "profileIcon",
      alt: "profileIcon",
      width: 16.52,
      height: 16.52,
      href: "/profile",
      className: styles.profileIcon,
    },
    {
      title: "Logout",
      iconName: "loginIcon",
      alt: "logoutIcon",
      width: 16.52,
      height: 16.52,
      href: "/logout",
      onclick: logout,
    },
  ];

  const TOPBAR_LINKS: Array<{
    title: string;
    iconName: keyof typeof import("../../../atoms/Icon/list").default;
    alt: string;
    width: number;
    height: number;
    href?: string;
    popoverTarget?: string;
  }> = [
    {
      title: "Login",
      iconName: "globe",
      alt: "loginIcon",
      width: 16.52,
      height: 16.52,
      popoverTarget: "loginPopover",
    },
    {
      title: "Join Now",
      iconName: "file",
      alt: "joinIcon",
      width: 16.52,
      height: 16.52,
      href: "/memberships",
    },
  ];

  return (
    <div className={styles.container}>
      {userData?.id ? (
        <>
          <Link href="/profile" className={styles.row}>
            <Text variant="roboto14Regular" color="carbon">
              {userData?.first_name} {userData?.last_name}
            </Text>
          </Link>
          {LOGGEDIN_TOPBAR_LINKS.map((ele, index) => (
            <Link
              href={ele.href}
              key={index}
              className={styles.row}
              onClick={async (e) => {
                e.preventDefault();
                await ele.onclick?.();
                router.push("/");
                router.refresh();
              }}
            >
              <Icon
                name={ele.iconName}
                width={ele.width}
                height={ele.height}
                className={ele.className}
              />
              <Text variant="roboto14Regular" color="carbon">
                {ele.title}
              </Text>
            </Link>
          ))}
        </>
      ) : (
        <>
          {TOPBAR_LINKS.map((ele, index) => {
            if (ele.href) {
              return (
                <Link href={ele.href} key={index} className={styles.row}>
                  <Icon
                    name={ele.iconName}
                    width={ele.width}
                    height={ele.height}
                  />
                  <Text variant="roboto14Regular" color="carbon">
                    {ele.title}
                  </Text>
                </Link>
              );
            }

            return (
              <button
                key={index}
                className={styles.row}
                popoverTarget={ele.popoverTarget}
              >
                <Icon
                  name={ele.iconName}
                  width={ele.width}
                  height={ele.height}
                />
                <Text variant="roboto14Regular" color="carbon">
                  {ele.title}
                </Text>
              </button>
            );
          })}

          <LoginModal />
        </>
      )}
    </div>
  );
}

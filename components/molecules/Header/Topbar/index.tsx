"use client";
// import { useEffect } from "react";
import Text from "../../../atoms/Text";
import Icon from "../../../atoms/Icon";
import styles from "./styles.module.css";
import LoginModal from "@/components/molecules/Header/LoginModal";
import Link from "next/link";
// import { useAppSelector } from "@/reducers/hooks";
// import useAutoLogin from "@/hooks/useAutoLogin";
// import DropdownInput from "../../../atoms/DropdownInput";
// import { useGetCurrenciesQuery } from "../../../apis/services/currency";
// import logoutHandler from "../../../utils/logoutHandler";
// import { setCurrency } from "../../../reducers/appReducer";
// import { useDispatch } from "react-redux";
// import { useSearchParams } from "next/navigation";
// import showToast from "@/utils/showToast";

const Topbar = () => {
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

  // const { data: currenciesData, isLoading: isCurrenciesLoading } =
  //   useGetCurrenciesQuery();

  // const user = useAppSelector((state: any) => state.auth.userData);
  const user = false
    ? {
        id: 1,
        first_name: "John",
        last_name: "Doe",
      }
    : null;

  const LOGGEDIN_TOPBAR_LINKS: Array<{
    title: string;
    iconName: keyof typeof import("../../../atoms/Icon/list").default;
    alt: string;
    width: number;
    height: number;
    href: string;
    popoverTarget?: string;
  }> = [
    // {
    //   title: "My Wallet",
    //   iconName: "about",
    //   alt: "walletIcon",
    //   width: 16.53,
    //   height: 14.98,
    //   href: "/profile/my-wallet",
    //   onClick: undefined,
    // },
    {
      title: "Profile",
      iconName: "globe",
      alt: "profileIcon",
      width: 16.52,
      height: 16.52,
      href: "/profile",
    },
    {
      title: "Logout",
      iconName: "close",
      alt: "logoutIcon",
      width: 16.52,
      height: 16.52,
      href: "/logout",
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
      {user?.id ? (
        <>
          <Link href="/profile" className={styles.row}>
            <Text variant="roboto14Regular" color="carbon">
              {user.first_name} {user.last_name}
            </Text>
          </Link>
          {LOGGEDIN_TOPBAR_LINKS.map((ele, index) => (
            <Link href={ele.href} key={index} className={styles.row}>
              <Icon name={ele.iconName} width={ele.width} height={ele.height} />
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
};

export default Topbar;

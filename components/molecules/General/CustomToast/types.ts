import { ToastContentProps } from "react-toastify";

export type CustomToastData = {
  title?: string;
  msg?: string;
  toastType: "success" | "warning" | "danger" | "info";
  showCloseIcon?: boolean;
};

export type CustomToastProps = ToastContentProps<CustomToastData>;

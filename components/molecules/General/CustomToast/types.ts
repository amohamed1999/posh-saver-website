export interface CustomToastProps {
  title?: string;
  msg?: string;
  toastType: "success" | "warning" | "danger" | "info";
  showCloseIcon?: boolean;
}

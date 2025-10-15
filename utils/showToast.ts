import { toast } from "react-toastify";
import CustomToast from "@/components/molecules/General/CustomToast";
import { CustomToastData } from "@/components/molecules/General/CustomToast/types";

export default function showToast({
  toastType,
  title,
  msg,
  showCloseIcon,
}: CustomToastData) {
  const options = {
    className: `${toastType}Toast`,
    data: {
      title,
      msg,
      showCloseIcon,
      toastType,
    },
  };
  toast(CustomToast, options);
}

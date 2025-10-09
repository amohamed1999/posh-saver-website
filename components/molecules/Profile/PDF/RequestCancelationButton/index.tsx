"use client";
import { requestcancelationQuotation } from "@/actions/Quotation";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";

export default function RequestCancelationButton({ id }: { id: string }) {
  const router = useRouter();
  const handlerequestCancelation = async (ID: string) => {
    try {
      await requestcancelationQuotation(ID);
      router.refresh();
    } catch {}
  };

  return (
    <button
      className={`${styles.alignItemsCenter} ${styles.cancellationRequest}`}
      onClick={() => handlerequestCancelation(String(id))}
    >
      Request Cancellation
    </button>
  );
}

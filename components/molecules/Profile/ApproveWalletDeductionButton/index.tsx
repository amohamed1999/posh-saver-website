"use client";
import { approveQuotationWalletDeduction } from "@/actions/Quotation";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";

export default function ApproveWalletDeductionButton({ id }: { id: string }) {
  const router = useRouter();
  const handleApproveWalletDeduction = async () => {
    await approveQuotationWalletDeduction(id);
    router.refresh();
  };
  return (
    <button
      className={`${styles.cancellationRequest} w-100`}
      onClick={handleApproveWalletDeduction}
    >
      Approve Wallet Deduction
    </button>
  );
}

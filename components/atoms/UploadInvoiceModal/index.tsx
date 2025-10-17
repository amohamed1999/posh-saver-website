"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Text from "@/components/atoms/Text";
import TextInputAtom from "@/components/atoms/TextInputAtom";
import DropdownInput from "@/components/atoms/DropdownInput";
import ModalContainer from "@/components/atoms/ModalContainer";
import UploadDragger from "@/components/molecules/General/UploadDragger";
import { createInvoice } from "@/actions/Invoices";
import showToast from "@/utils/showToast";
import styles from "./styles.module.css";
import type { UploadInvoiceFormValues } from "./types";
import { Currencies } from "@/actions/Currency/types";
import { useRouter } from "next/navigation";

const UploadInvoiceModal = ({
  currencies,
}: {
  currencies: (keyof Currencies)[];
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<UploadInvoiceFormValues>({
    defaultValues: {
      amount: "",
      currency: "GBP",
      invoice_attachments: [],
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      setIsSubmitting(true);

      // Create FormData
      const formData = new FormData();
      formData.append("amount", data.amount);
      formData.append("currency", data.currency);

      // Append all files
      if (data.invoice_attachments && data.invoice_attachments.length > 0) {
        data.invoice_attachments.forEach((file) => {
          formData.append("invoice_attachments", file);
        });
      }

      const result = await createInvoice(formData);

      if ("success" in result && !result.success) {
        showToast({
          toastType: "danger",
          title: "Failed to upload invoice",
          showCloseIcon: true,
        });
        return;
      }

      showToast({
        toastType: "success",
        title: "Invoice uploaded successfully!",
        showCloseIcon: true,
      });

      // Close modal
      const modal = document.getElementById("uploadInvoice");
      modal?.hidePopover();

      // Reset form
      reset();
      router.refresh();
    } catch (error) {
      console.error("Error uploading invoice:", error);
      showToast({
        toastType: "danger",
        title: "An error occurred while uploading the invoice",
        showCloseIcon: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <ModalContainer id="uploadInvoice" onClose={() => reset()}>
      <form className={styles.uploadInvoiceModal} onSubmit={onSubmit}>
        <div className={styles.headerTitle}>
          <Text
            variant="roboto23Semibold"
            color="goldRush2"
            className={styles.headerTitleText}
          >
            Upload Invoice
          </Text>
        </div>

        <div className={styles.container}>
          {/* Amount Input */}
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="amount"
              rules={{
                required: "Amount is required",
                pattern: {
                  value: /^[0-9]+(\.[0-9]{1,2})?$/,
                  message: "Please enter a valid amount",
                },
              }}
              render={({ field }) => (
                <TextInputAtom
                  placeholder="Amount"
                  onChange={field.onChange}
                  value={field.value}
                  type="text"
                  status={errors?.amount?.message ? "error" : "default"}
                  errorMsg={errors?.amount?.message as string}
                />
              )}
            />
          </div>

          {/* Currency Dropdown */}
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="currency"
              rules={{
                required: "Currency is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  options={
                    currencies.map((currency) => ({
                      label: currency,
                      value: currency,
                    })) ?? []
                  }
                  placeholder="Currency"
                  onChange={field.onChange}
                  value={field.value}
                  showSearch
                  onFilter={(search, item) =>
                    (item?.label?.toLowerCase() ?? "").includes(
                      search.toLowerCase()
                    )
                  }
                  status={errors?.currency?.message ? "error" : ""}
                  errorMsg={errors?.currency?.message as string}
                />
              )}
            />
          </div>

          {/* Invoice Attachments Upload */}
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="invoice_attachments"
              rules={{
                required: "At least one invoice attachment is required",
              }}
              render={({ field }) => (
                <div>
                  <UploadDragger
                    multiple
                    onChange={({ fileList }) => {
                      field.onChange(fileList);
                    }}
                  />
                  {field.value && field.value.length > 0 && (
                    <div className={styles.fileList}>
                      <Text variant="roboto16Regular" color="white">
                        {field.value.length} file(s) selected
                      </Text>
                    </div>
                  )}
                  {errors?.invoice_attachments?.message && (
                    <Text variant="roboto16Regular" color="red">
                      {errors?.invoice_attachments?.message as string}
                    </Text>
                  )}
                </div>
              )}
            />
          </div>
        </div>

        <button
          className={styles.submitBtn}
          type="submit"
          disabled={isSubmitting}
        >
          <Text variant="roboto20Medium" color="black2">
            {isSubmitting ? "Uploading..." : "Upload Invoice"}
          </Text>
        </button>
      </form>
    </ModalContainer>
  );
};

export default UploadInvoiceModal;

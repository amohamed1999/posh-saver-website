"use client";

import styles from "./styles.module.css";
import dayjs from "dayjs";
import Text from "@/components/atoms/Text";
import { Invoice } from "@/actions/Invoices/types";
import COLORS from "@/constants/COLORS";
import MsgImage from "@/components/organisms/Profile/MsgImage";
import ModalContainer from "@/components/atoms/ModalContainer";
import { saveAs } from "file-saver";
import { useState } from "react";

interface InvoiceDetailsProps {
  data: Invoice;
}

const getStatusColor = (status: Invoice["status"]): keyof typeof COLORS => {
  switch (status) {
    case "approved":
      return "grasshopper";
    case "rejected":
      return "red";
    case "pending":
      return "goldRush2";
    default:
      return "white";
  }
};

const InvoiceDetails = ({ data }: InvoiceDetailsProps) => {
  const [modalImage, setModalImage] = useState<string>("");

  const handleSaveFile = (fileTarget: string) => {
    if (fileTarget) {
      saveAs(fileTarget, fileTarget?.split("/")?.at(-1)?.split(".")?.[0]);
    }
  };

  const msgImageModal = (img: string) => {
    setModalImage(img);
  };
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data?.currency ?? "USD",
  });

  return (
    <div className={styles.main}>
      <div className={styles.rowBetween}>
        <Text variant="roboto18Semibold" className={styles.line40}>
          Invoice
        </Text>
      </div>

      <div className={styles.viewContainer}>
        <div className={styles.confirmationTextContainer}>
          <Text
            color="white"
            variant="roboto18Semibold"
            className={styles.line40}
          >
            Invoice Details
          </Text>
        </div>

        <div className={styles.customerInfo}>
          {/* Invoice ID */}
          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Invoice ID
            </Text>
            <Text
              color="white"
              className={styles.line40}
              variant="roboto18Semibold"
            >
              #{data?.id}
            </Text>
          </div>

          {/* Date */}
          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Date
            </Text>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto18Semibold"
            >
              {dayjs(data?.created_at).format("DD/MM/YYYY")}
            </Text>
          </div>

          {/* Amount */}
          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Amount
            </Text>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto18Semibold"
            >
              {CurrencyFormatter.format(Number(data?.amount))}
            </Text>
          </div>

          {/* Status */}
          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Status
            </Text>
            <Text
              className={styles.line40}
              variant="roboto18Semibold"
              color={getStatusColor(data?.status) as keyof typeof COLORS}
            >
              {data?.status?.charAt(0).toUpperCase() + data?.status?.slice(1)}
            </Text>
          </div>
        </div>

        {/* Invoice Attachments */}
        {data?.invoice_attachments && data.invoice_attachments.length > 0 && (
          <div className={styles.attachmentsSection}>
            <Text
              color="white"
              variant="roboto18Semibold"
              className={styles.line40}
            >
              Invoice Attachments
            </Text>

            <div className={styles.flexWrapGap}>
              {data.invoice_attachments.map((attachment) => (
                <MsgImage
                  key={attachment.id}
                  msgImageModal={msgImageModal}
                  popoverId="invoiceAttachment"
                  messageImage={attachment.attachment}
                  handleSaveFile={handleSaveFile}
                />
              ))}
            </div>
          </div>
        )}

        <ModalContainer id="invoiceAttachment">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={modalImage}
            alt="Invoice attachment"
            className={styles.modalImg}
          />
        </ModalContainer>
      </div>
    </div>
  );
};

export default InvoiceDetails;

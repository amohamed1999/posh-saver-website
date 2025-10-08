"use client";

import {
  useApproveQuotationWalletDeductionMutation,
  useGetGeneralQuotationQuery,
  useRequestcancelationQuotationMutation,
} from "../../../apis/services/generalQuotations";
import { useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import downloadIcon from "/public/Images/downloadIcon.svg";
import TextAtom from "../../atoms/TextAtom/TextAtom";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import AccommodationQuotationView from "../AccommodationQuotation/page";
import FlightQuotationView from "../FlightQuotation/page";
import GeneralQuotationView from "../GeneralQuotation/page";
import PdfDocument from "../PDF/PdfDocument";
import { pdf } from "@react-pdf/renderer";
import { useGetCompanyQuery } from "../../../apis/services/companies";
import { useSearchParams } from "next/navigation";
import MsgImage from "../chat/MsgImage";
import ModalWrapper from "../../molecules/ModalWrapper";
import handleErrors from "../../../utils/handleErrors";
import Link from "next/link";
import ErrorBoundary from "../../atoms/ErrorBoudary";

export default function QuotationOrConfirmationDetails({
  params: { confirmationID, quotationID },
}: {
  params: { confirmationID?: string; quotationID?: string };
}) {
  const searchParams = useSearchParams();
  const [modalImg, setModalImg] = useState<string | null>(null);

  const hasProviderEtisalat = searchParams.get("provider") === "etisalat";

  const { data: quotation, refetch } = useGetGeneralQuotationQuery(
    (confirmationID || quotationID) ?? ""
  );
  const { data: company } = useGetCompanyQuery(
    String(quotation?.customer.company) || "",
    { skip: !quotation }
  );
  const [RequestCancellation] = useRequestcancelationQuotationMutation();

  const accommodationTotals: number = quotation
    ? quotation?.accomodation_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;
  const flightTotals: number = quotation
    ? quotation?.flight_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;
  const generalTotals: number = quotation
    ? quotation?.quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;

  const total = accommodationTotals + flightTotals + generalTotals;

  const isWalletDeducted =
    accommodationTotals === 0 && flightTotals === 0 && generalTotals === 0;

  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: quotation?.currency ?? "GBP",
  });

  const generatePDF = async (fileName: string) => {
    const FILE_NAME = [];

    FILE_NAME.push(
      `${quotation?.customer.first_name} ${quotation?.customer.last_name}`
    );

    if (quotation?.quotations) {
      // eslint-disable-next-line no-unused-expressions
      quotation?.quotations?.length > 0 && FILE_NAME.push("General");
    }
    if (quotation?.accomodation_quotations) {
      // eslint-disable-next-line no-unused-expressions
      quotation?.accomodation_quotations?.length > 0 &&
        FILE_NAME.push("Accommodation");
    }
    if (quotation?.flight_quotations) {
      // eslint-disable-next-line no-unused-expressions
      quotation?.flight_quotations?.length > 0 && FILE_NAME.push("Flight");
    }

    const blob = await pdf(
      <PdfDocument
        generalQuotation={quotation}
        total={total}
        companyLogo={(company?.logo as string) || ""}
        isConfirmation={!!confirmationID}
      />
    ).toBlob();
    saveAs(blob, `${FILE_NAME.join(" ")} ${fileName} `);
  };
  const handlerequestCancelation = (ID: string) => {
    RequestCancellation(ID)
      .unwrap()
      .then(() => {
        refetch();
      })
      .catch(handleErrors);
  };
  const handleSaveFile = (fileTarget: string) => {
    if (fileTarget)
      saveAs(fileTarget, fileTarget?.split("/")?.at(-1)?.split(".")?.[0]);
  };

  const [approveWalletDeduction, { isLoading: isApproveWalletLoading }] =
    useApproveQuotationWalletDeductionMutation();

  const handleApproveWalletDeduction = () => {
    approveWalletDeduction(quotationID as string)
      .unwrap()
      .then(() => {
        refetch();
      })
      .catch(handleErrors);
  };

  return (
    <ErrorBoundary>
      <div className={styles.main}>
        {!hasProviderEtisalat && (
          <div className="d-flex justify-content-between ">
            <TextAtom fontSize="Headline18">
              {confirmationID ? "Confirmation" : "Quotation"}
            </TextAtom>
            <button
              className="d-flex align-items-center gap-2 bg-transparent border-0"
              onClick={() =>
                generatePDF(confirmationID ? "Confirmation" : "Quotation")
              }
            >
              <Image alt="download Icon" src={downloadIcon} />
              <TextAtom color="Gold" fontSize="Paragraph14">
                Download {confirmationID ? "Confirmation" : "Quotation"}
              </TextAtom>
            </button>
          </div>
        )}
        <div className={styles.viewContainer}>
          <div className={styles.confirmationTextContainer}>
            <TextAtom color="DarkText" fontSize="Headline18">
              {confirmationID ? "Confirmation" : "Quotation"} Details
            </TextAtom>
          </div>

          <div className={styles.customerInfo}>
            <div className="d-flex justify-content-between gap-2">
              <TextAtom color="DarkText" fontSize="Headline16">
                {quotation?.customer?.first_name}{" "}
                {quotation?.customer?.last_name}
              </TextAtom>
              <TextAtom color="DarkText" fontSize="Paragraph14">
                {dayjs(quotation?.created_on).format("DD/MM/YYYY")}
              </TextAtom>
            </div>
            <div className="d-flex justify-content-between gap-2">
              <TextAtom color="DarkText" fontSize="Headline16">
                Reference
              </TextAtom>
              <TextAtom color="DarkText" fontSize="Paragraph14">
                {quotation?.quotation_id}
              </TextAtom>
            </div>
            <div className="d-flex justify-content-between gap-2">
              <TextAtom color="DarkText" fontSize="Headline16">
                MemberShip
              </TextAtom>
              <TextAtom color="DarkText" fontSize="Paragraph14">
                {quotation?.membership_name}
              </TextAtom>
            </div>

            <div className="d-flex justify-content-between gap-2">
              <TextAtom color="DarkText" fontSize="Headline16">
                Quotation Status
              </TextAtom>
              <TextAtom color="DarkText" fontSize="Paragraph14">
                {quotation?.status?.toUpperCase()}
              </TextAtom>
            </div>

            {quotationID &&
              !quotation?.is_approved &&
              quotation?.payment_link && (
                <div className="d-flex justify-content-between gap-2">
                  <TextAtom color="DarkText" fontSize="Headline16">
                    Payment Link
                  </TextAtom>
                  <Link
                    target="_blank"
                    href={quotation?.payment_link}
                    style={{
                      color: "Gold",
                      fontSize: "Headline18",
                    }}
                  >
                    Click Here To Open
                  </Link>
                </div>
              )}

            {quotationID &&
            quotation?.is_approved &&
            quotation?.status !== "cancelled" ? (
              <div>
                <TextAtom color="Gold" fontSize="Headline16">
                  This quotation is paid
                </TextAtom>
              </div>
            ) : null}
          </div>
          {quotation?.accomodation_quotations
            ? quotation?.accomodation_quotations?.map((data, index) => (
                <AccommodationQuotationView
                  key={`accommodation${data.name}${+index}`}
                  data={data}
                />
              ))
            : null}

          {quotation?.flight_quotations
            ? quotation?.flight_quotations.map((flight, index) => (
                <FlightQuotationView
                  key={`flight${flight.confirmation_number}${+index}`}
                  generalQuotation={quotation}
                  flight={flight}
                />
              ))
            : null}
          {quotation?.quotations
            ? quotation?.quotations.map((generalData, index) => (
                <GeneralQuotationView
                  key={`generalTypeOfQoutations${
                    generalData.quotation_type_name
                  }${+index}`}
                  generalQuotation={quotation}
                  generalData={generalData}
                />
              ))
            : null}

          {quotationID && (
            <div className="mt-3">
              <TextAtom color="DarkText" fontSize="Headline18">
                Quotation Total
              </TextAtom>
              <div className="d-flex justify-content-between gap-2 align-items-center">
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  Total
                </TextAtom>
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  {CurrencyFormatter.format(Number(quotation?.total))}
                </TextAtom>
              </div>
            </div>
          )}

          {quotation?.cancellation_request_status === null &&
          quotation?.is_approved === true &&
          quotation?.status !== "cancelled" ? (
            <button
              className={`align-items-center  ${styles.cancellationRequest}`}
              onClick={() =>
                handlerequestCancelation(String(confirmationID || quotationID))
              }
            >
              Request Cancellation
            </button>
          ) : null}

          {quotation?.cancellation_request_status !== null ? (
            <div className="flex-column">
              <div className="d-flex justify-content-between gap-2 ">
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  Cancellation Request Status
                </TextAtom>
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  {quotation?.cancellation_request_status?.toUpperCase()}
                </TextAtom>
              </div>
              {quotation?.is_refund_triggered ? (
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  Refund has been issued!
                </TextAtom>
              ) : null}

              {quotation?.refund_proof_for_client && (
                <div className="d-flex flex-wrap gap-2">
                  <MsgImage
                    messageImage={quotation?.refund_proof_for_client}
                    msgImageModal={() =>
                      setModalImg(quotation?.refund_proof_for_client || null)
                    }
                    handleSaveFile={handleSaveFile}
                  />
                </div>
              )}
            </div>
          ) : null}

          {quotationID &&
            !quotation?.payment_link &&
            isWalletDeducted &&
            quotation?.status === "pending" && (
              <button
                className={`${styles.cancellationRequest} w-100`}
                onClick={handleApproveWalletDeduction}
                disabled={isApproveWalletLoading}
              >
                Approve Wallet Deduction
              </button>
            )}
          <ModalWrapper
            size="large"
            isVisible={!!modalImg}
            setIsVisible={() => setModalImg(null)}
          >
            {modalImg && (
              <img src={modalImg} alt="image" className={styles.modalImg} />
            )}
          </ModalWrapper>
        </div>
      </div>
    </ErrorBoundary>
  );
}

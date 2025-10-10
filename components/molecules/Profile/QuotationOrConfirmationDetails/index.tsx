import styles from "./styles.module.css";
import dayjs from "dayjs";
import Link from "next/link";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import Text from "@/components/atoms/Text";
import AccommodationQuotationView from "../AccommodationQuotation";
import { Company } from "@/actions/Companies/types";
import FlightQuotationView from "../FlightQuotation/page";
import GeneralQuotationView from "../GeneralQuotation/page";
import RequestCancelationButton from "../PDF/RequestCancelationButton";
import ApproveWalletDeductionButton from "../ApproveWalletDeductionButton";
import ModalContainer from "@/components/atoms/ModalContainer";
import RefundProofForClient from "./RefundProofForClient";

export default function QuotationOrConfirmationDetails({
  data,
  isConfirmation,
  id,
}: {
  data: GeneralQuotationGetReq;
  isConfirmation?: boolean;
  id: number;
  company?: Company;
}) {
  const accommodationTotals: number = data
    ? data?.accomodation_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;
  const flightTotals: number = data
    ? data?.flight_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;
  const generalTotals: number = data
    ? data?.quotations?.reduce((acc, cur) => {
        return acc + Number(cur.total);
      }, 0)
    : 0;

  const isWalletDeducted =
    accommodationTotals === 0 && flightTotals === 0 && generalTotals === 0;

  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data?.currency ?? "GBP",
  });

  console.log(data);

  return (
    <div className={styles.main}>
      <div className={styles.rowBetween}>
        <Text variant="roboto18Semibold" className={styles.line40}>
          {isConfirmation ? "Confirmation" : "Quotation"}
        </Text>

        {/* <GeneratePdfButton
          data={data}
          company={company}
          isConfirmation={isConfirmation}
        /> */}
      </div>
      <div className={styles.viewContainer}>
        <div className={styles.confirmationTextContainer}>
          <Text
            color="white"
            variant="roboto18Semibold"
            className={styles.line40}
          >
            {isConfirmation ? "Confirmation" : "Quotation"} Details
          </Text>
        </div>

        <div className={styles.customerInfo}>
          <div className={styles.rowBetween}>
            <Text
              color="white"
              variant="roboto16Regular"
              className={styles.line40}
            >
              {data?.customer?.first_name} {data?.customer?.last_name}
            </Text>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto14Regular"
            >
              {dayjs(data?.created_on).format("DD/MM/YYYY")}
            </Text>
          </div>

          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Reference
            </Text>
            <Text
              color="white"
              className={styles.line40}
              variant="roboto14Regular"
            >
              {data?.quotation_id}
            </Text>
          </div>

          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              MemberShip
            </Text>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto14Regular"
            >
              {data?.membership_name}
            </Text>
          </div>

          <div className={styles.rowBetween}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Quotation Status
            </Text>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto14Regular"
            >
              {data?.status?.toUpperCase()}
            </Text>
          </div>

          {!isConfirmation && !data?.is_approved && data?.payment_link && (
            <div className={styles.rowBetween}>
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                Payment Link
              </Text>
              <Link
                target="_blank"
                className={styles.line40}
                href={data?.payment_link}
                style={{
                  color: "Gold",
                  fontSize: "Headline18",
                }}
              >
                Click Here To Open
              </Link>
            </div>
          )}

          {!isConfirmation &&
          data?.is_approved &&
          data?.status !== "cancelled" ? (
            <div>
              <Text
                className={styles.line40}
                color="goldRush2"
                variant="roboto16Regular"
              >
                This quotation is paid
              </Text>
            </div>
          ) : null}
        </div>

        {data?.accomodation_quotations
          ? data?.accomodation_quotations?.map((data, index) => (
              <AccommodationQuotationView
                key={`accommodation${data.name}${+index}`}
                data={data}
              />
            ))
          : null}

        {data?.flight_quotations
          ? data?.flight_quotations.map((flight, index) => (
              <FlightQuotationView
                key={`flight${flight.confirmation_number}${+index}`}
                generalQuotation={data}
                flight={flight}
              />
            ))
          : null}

        {data?.quotations
          ? data?.quotations.map((generalData, index) => (
              <GeneralQuotationView
                key={`generalTypeOfQoutations${
                  generalData.quotation_type_name
                }${+index}`}
                generalQuotation={data}
                generalData={generalData}
              />
            ))
          : null}

        {!isConfirmation && (
          <div className={styles.mt3}>
            <Text
              className={styles.line40}
              color="white"
              variant="roboto16Regular"
            >
              Quotation Total
            </Text>
            <div className={`${styles.rowBetween} ${styles.alignItemsCenter}`}>
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                Total
              </Text>
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                {CurrencyFormatter.format(Number(data?.total))}
              </Text>
            </div>
          </div>
        )}

        {data?.cancellation_request_status === null &&
        data?.is_approved === true &&
        data?.status !== "cancelled" ? (
          <RequestCancelationButton id={String(id)} />
        ) : null}

        {data?.cancellation_request_status !== null ? (
          <div className={styles.flexColumn}>
            <div className={styles.rowBetween}>
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                Cancellation Request Status
              </Text>
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                {data?.cancellation_request_status?.toUpperCase()}
              </Text>
            </div>
            {data?.is_refund_triggered ? (
              <Text
                className={styles.line40}
                color="white"
                variant="roboto16Regular"
              >
                Refund has been issued!
              </Text>
            ) : null}

            {data?.refund_proof_for_client && (
              <div className={styles.flexWrapGap}>
                <RefundProofForClient proof={data.refund_proof_for_client} />
              </div>
            )}
          </div>
        ) : null}

        {!isConfirmation &&
          !data?.payment_link &&
          isWalletDeducted &&
          data?.status === "pending" && (
            <ApproveWalletDeductionButton id={String(id)} />
          )}
      </div>
    </div>
  );
}

"use client";

import { pdf } from "@react-pdf/renderer";
import PdfDocument from "../PdfDocument";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import { Company } from "@/actions/Companies/types";
import { saveAs } from "file-saver";
import styles from "./styles.module.css";

export function GeneratePdfButton({
  data,
  isConfirmation,
  company,
}: {
  data: GeneralQuotationGetReq;
  isConfirmation?: boolean;
  company?: Company;
}) {
  const generatePDF = async (fileName: string) => {
    const FILE_NAME = [];

    FILE_NAME.push(`${data?.customer.first_name} ${data?.customer.last_name}`);

    if (data?.quotations) {
      // eslint-disable-next-line no-unused-expressions
      data?.quotations?.length > 0 && FILE_NAME.push("General");
    }
    if (data?.accomodation_quotations) {
      // eslint-disable-next-line no-unused-expressions
      data?.accomodation_quotations?.length > 0 &&
        FILE_NAME.push("Accommodation");
    }
    if (data?.flight_quotations) {
      // eslint-disable-next-line no-unused-expressions
      data?.flight_quotations?.length > 0 && FILE_NAME.push("Flight");
    }

    const blob = await pdf(
      <PdfDocument
        generalQuotation={data}
        total={total}
        companyLogo={(company?.logo as string) || ""}
        isConfirmation={isConfirmation}
      />
    ).toBlob();
    saveAs(blob, `${FILE_NAME.join(" ")} ${fileName} `);
  };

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

  const total = accommodationTotals + flightTotals + generalTotals;

  return (
    <button
      className={styles.generateButton}
      onClick={() => generatePDF(isConfirmation ? "Confirmation" : "Quotation")}
    >
      <Icon name="angleDownGold" />
      <Text color="goldRush2" variant="roboto14Regular">
        Download {isConfirmation ? "Confirmation" : "Quotation"}
      </Text>
    </button>
  );
}

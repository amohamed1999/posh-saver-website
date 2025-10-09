"use client";
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable jsx-a11y/anchor-is-valid */
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
  Link,
} from "@react-pdf/renderer";
import logo from "@/public/assets/images/gto-logo.png";

import dayjs from "dayjs";
import AccommodationDetailsPDF from "./DetailsTypePDF/AccommodationDetailsPDF";
import FlightDetailsPDF from "./DetailsTypePDF/FlightDetailsPDF";
import GeneralDetailsPDF from "./DetailsTypePDF/GeneralDetailsPDF";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import COLORS from "./COLORS";
// import SF_PRO_TEXT from '../../../public/Fonts/SF-Pro-Text-Regular.otf'
// import SF_PRO_TEXT_LIGHT from '../../../public/Fonts/SF-Pro-Text-Light.otf'
// import SF_PRO_TEXT_HEAVY from '../../../public/Fonts/SF-Pro-Text-Heavy.otf'
// import IBMPlexSansArabic from '../../../public/Fonts/IBMPlexSansArabic-Bold.ttf'
// import IBMPlexSansArabicLight from '../../../public/Fonts/IBMPlexSansArabic-Light.ttf'

export default function PdfDocument({
  generalQuotation,
  total,
  companyLogo,
  isConfirmation = false,
}: {
  generalQuotation?: GeneralQuotationGetReq;
  total?: number;
  companyLogo: string;
  isConfirmation?: boolean;
}) {
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
  });

  Font.register({
    family: "SF-Pro-Text",
    src: "/public/fonts/SF/SF-Pro-Text-Regular.otf",
  });
  Font.register({
    family: "SF-Pro-Text-Light",
    src: "/public/fonts/SF/SF-Pro-Text-Light.otf",
  });
  Font.register({
    family: "SF-Pro-Text-Heavy",
    src: "/public/fonts/SF/SF-Pro-Text-Heavy.otf",
  });

  const documentStyle = StyleSheet.create({
    Label100: {
      fontSize: "14px",
      textTransform: "capitalize",
      fontFamily: "SF-Pro-Text",
      fontWeight: 700,
    },
    Paragraph100Heavy: {
      fontFamily: "SF-Pro-Text-Heavy",
      fontSize: "14px",
    },
    Paragraph200Light: {
      fontFamily: "SF-Pro-Text-Light",
      fontSize: "12px",
      fontWeight: 400,
      color: COLORS.TextSecondaryBlack,
    },
    Paragraph200Heavy: {
      color: COLORS.TextSecondaryBlack,
      fontSize: "12px",
      textTransform: "capitalize",
      fontFamily: "SF-Pro-Text-Light",
      fontWeight: 400,
    },
    pageContainer: {
      backgroundColor: COLORS.Neutral0,
    },
    quotation_container: {
      display: "flex",
      flexDirection: "column",
      marginTop: "6px",
    },
    nonRefundableText: {
      fontSize: "12px",
      fontWeight: 700,
    },
    roomText: {
      fontSize: "12px",
      fontFamily: "SF-Pro-Text",
      fontWeight: "bold",
      textTransform: "capitalize",
    },
    navbar: {
      backgroundColor: COLORS.Neutral1000,
      display: "flex",
      justifyContent: "space-between",
      paddingHorizontal: "20",
      height: "90px",
      alignItems: "center",
      flexDirection: "row",
    },
    logoImg: {
      objectFit: "contain",
      height: "80%",
      marginVertical: "auto",
    },
    flightQuotation: {
      borderRadius: "10px",
      border: `1px solid ${COLORS.Neutral300}`,
      padding: "10px",
      marginTop: "10px",
    },
  });

  return (
    <Document>
      <Page size="A4" style={documentStyle.pageContainer}>
        <View style={documentStyle.navbar}>
          <Image style={documentStyle.logoImg} src={logo.src} />
          <Image
            style={documentStyle.logoImg}
            src={{
              uri: companyLogo,
              method: "GET",
              headers: {
                Pragma: "no-cache",
                "Cache-Control": "no-cache",
                crossOrigin: "anonymous",
              },
              body: "",
            }}
          />
        </View>
        <View>
          <View
            style={{
              width: "85%",
              marginHorizontal: "auto",
              border: `1px solid ${COLORS.Neutral300}`,
              borderRadius: "10px",
              marginTop: "15px",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Text
              style={{
                ...documentStyle.Paragraph100Heavy,
                padding: "15px",
                color: COLORS.TextPrimaryBlack,
                fontWeight: 400,
              }}
            >
              {!isConfirmation ? "Quotation Details" : "Confirmation Details"}
            </Text>
          </View>
          <View
            style={{
              ...documentStyle.quotation_container,
              width: "85%",
              marginHorizontal: "auto",
            }}
            wrap={false}
          >
            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",

                marginTop: "8px",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}>
                {generalQuotation?.customer?.first_name}{" "}
                {generalQuotation?.customer?.last_name}
              </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {dayjs(generalQuotation?.created_on).format("DD/MM/YYYY")}
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",

                marginTop: "8px",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}>Reference</Text>
              <Text style={documentStyle.Paragraph200Light}>
                {generalQuotation?.quotation_id}
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
                marginTop: "8px",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}>Membership </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {generalQuotation?.membership_name}
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
                marginTop: "8px",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}>
                Quotation Status{" "}
              </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {generalQuotation?.status}
              </Text>
            </View>
            {!generalQuotation?.is_approved &&
              !generalQuotation?.is_confirmed &&
              generalQuotation?.payment_link && (
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: "8px",
                  }}
                >
                  <Text style={documentStyle.Paragraph200Heavy}>
                    Payment Link{" "}
                  </Text>

                  <Link
                    src={generalQuotation?.payment_link}
                    style={{
                      ...documentStyle.Paragraph100Heavy,
                      textDecoration: "underline",
                      color: "#1581E2",
                      textTransform: "capitalize",
                    }}
                  >
                    Click here to open
                  </Link>
                </View>
              )}
          </View>

          {generalQuotation?.accomodation_quotations
            ? generalQuotation?.accomodation_quotations?.map((data, index) => (
                <AccommodationDetailsPDF
                  key={`accommodation${data.name}${+index}`}
                  data={data}
                  isConfirmation={isConfirmation}
                />
              ))
            : null}

          {generalQuotation?.flight_quotations
            ? generalQuotation?.flight_quotations.map((flight, index) => (
                <FlightDetailsPDF
                  key={`flight${flight.confirmation_number}${+index}`}
                  generalQuotation={generalQuotation}
                  flight={flight}
                  isConfirmation={isConfirmation}
                />
              ))
            : null}

          {generalQuotation?.quotations
            ? generalQuotation?.quotations.map((generalData, index) => (
                <GeneralDetailsPDF
                  key={`generalTypeOfQoutations${
                    generalData.quotation_type_name
                  }${+index}`}
                  generalQuotation={generalQuotation}
                  generalData={generalData}
                  isConfirmation={isConfirmation}
                />
              ))
            : null}

          {!isConfirmation && (
            <View
              wrap={false}
              style={{
                border: `1px solid ${COLORS.Neutral300}`,
                borderRadius: "10px",
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                marginTop: "8px",
                width: "85%",
                marginHorizontal: "auto",
              }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    ...documentStyle.Paragraph100Heavy,
                    fontSize: "12px",
                  }}
                >
                  Quotation Total{" "}
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "row",
                  marginTop: "8px",
                }}
              >
                <Text style={documentStyle.Paragraph200Light}>Total </Text>

                {total ? (
                  <Text
                    style={{
                      ...documentStyle.Paragraph100Heavy,
                      color: COLORS.Success900,
                      fontSize: "12px",
                    }}
                  >
                    {CurrencyFormatter.format(Number(total))}
                  </Text>
                ) : null}
              </View>
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}

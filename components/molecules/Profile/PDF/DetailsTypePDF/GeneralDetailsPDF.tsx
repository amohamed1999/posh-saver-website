/* eslint-disable jsx-a11y/anchor-is-valid */
import { Text, View, StyleSheet, Image } from "@react-pdf/renderer";
import dayjs from "dayjs";
import COLORS from "../COLORS";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import { GeneralTypeOfQuotations } from "@/actions/GeneralTypeOfQuotations/types";

export default function GeneralDetailsPDF({
  generalQuotation,
  generalData,
  isConfirmation = false,
}: {
  generalQuotation?: GeneralQuotationGetReq;
  generalData: GeneralTypeOfQuotations;
  isConfirmation?: boolean;
}) {
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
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
      // flexDirection: currentLanguage === 'ar' ? 'row-reverse' : 'row',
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
    <View>
      <View
        style={{
          ...documentStyle.flightQuotation,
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
              textDecoration: "underline",
              color: "#1581E2",
              textTransform: "capitalize",
            }}
          >
            {generalData?.quotation_type_name}
          </Text>
        </View>

        <View style={{ marginTop: "12px" }}>
          {generalData?.parameters
            ? generalData?.parameters?.map((param) => (
                <View
                  key={param?.name + param?.value}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  <Text
                    style={{
                      ...documentStyle.Paragraph200Heavy,
                      maxWidth: "50%",
                    }}
                  >
                    {param?.name}
                  </Text>
                  <Text
                    style={{
                      ...documentStyle.Paragraph200Heavy,
                      maxWidth: "50%",
                    }}
                  >
                    {param?.value}
                  </Text>
                </View>
              ))
            : null}
          <View
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "row",
              marginTop: "8px",
            }}
          >
            <Text
              style={{
                ...documentStyle.Paragraph100Heavy,
                color: generalData?.cancelation_before
                  ? COLORS.Success900
                  : COLORS.Danger700,
              }}
            >
              {generalData?.cancelation_before
                ? "Refundable"
                : "Non Refundable"}
            </Text>
            {generalData?.cancelation_before && (
              <Text style={documentStyle.Paragraph200Light}>
                {dayjs(generalData?.cancelation_before_date).format(
                  "DD/MM/YYYY"
                )}
              </Text>
            )}
          </View>

          <View
            style={{
              border: `1px solid ${COLORS.Neutral300}`,
              borderRadius: "10px",
              padding: "10px",
              marginTop: "12px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Text
              style={{
                ...documentStyle.Paragraph100Heavy,
                color: "#1581E2",
              }}
            >
              Attachments
            </Text>
            <View
              style={{
                marginTop: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                justifyContent: "center",
              }}
            >
              {generalData?.attachments?.map((attachment) => (
                <Image
                  key={attachment.id}
                  src={{
                    uri: attachment.image,
                    method: "GET",
                    headers: {
                      Pragma: "no-cache",
                      "Cache-Control": "no-cache",
                      crossOrigin: "anonymous",
                    },
                    body: "",
                  }}
                  style={{
                    maxHeight: 350,
                    aspectRatio: 1,
                    objectFit: "contain",
                    marginHorizontal: "auto",
                  }}
                />
              ))}
            </View>
          </View>

          {!isConfirmation && (
            <View wrap={false}>
              <View
                style={{
                  border: `1px solid ${COLORS.Neutral300}`,
                  borderRadius: "10px",
                  padding: "10px",
                  marginTop: "12px",
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    ...documentStyle.Paragraph100Heavy,
                    color: "#1581E2",
                  }}
                >
                  Price
                </Text>
              </View>
              <View>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  <Text style={documentStyle.Paragraph200Heavy}>Price</Text>
                  <Text style={documentStyle.Paragraph200Heavy}>
                    {CurrencyFormatter.format(Number(generalData?.price))}
                  </Text>
                </View>
                {generalData?.taxes_fee !== null &&
                  generalData?.taxes_fee !== undefined &&
                  generalData?.taxes_fee !== "0.00" && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Taxes Fee
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {CurrencyFormatter.format(
                          Number(generalData.taxes_fee)
                        )}
                      </Text>
                    </View>
                  )}
                {generalData?.discount_credit !== null &&
                  generalData?.discount_credit !== undefined &&
                  Number(generalData?.discount_credit) > 0 && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text
                        style={{
                          ...documentStyle.Paragraph200Heavy,
                          maxWidth: "50%",
                        }}
                      >
                        Credit (can be used on any future refundable hotel
                        bookings){" "}
                      </Text>
                      <Text style={documentStyle.Paragraph200Light}>
                        {Number(generalData?.discount_credit)} %{" "}
                        {`(${"equivalent to"} ${CurrencyFormatter.format(
                          (Number(generalData?.discount_credit) / 100) *
                            Number(generalData?.price)
                        )})`}
                      </Text>
                    </View>
                  )}
                {generalData.discount !== null &&
                  generalData.discount !== undefined &&
                  String(generalData.discount) !== "0.00" && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        discount
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {generalData.discount} %
                      </Text>
                    </View>
                  )}
                {Number(generalData.total_price_before_discount) &&
                  Boolean(
                    Number(generalData.discount) ||
                      Number(generalData.discount_credit)
                  ) && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Price Before Discount{" "}
                      </Text>
                      <Text style={documentStyle.Paragraph200Light}>
                        {CurrencyFormatter.format(
                          Number(generalData.total_price_before_discount)
                        )}
                      </Text>
                    </View>
                  )}

                {Number(generalData.total_discount_amount) !== 0 && (
                  <View
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexDirection: "row",
                      marginTop: "8px",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>
                      Total Discount Amount
                    </Text>
                    <Text style={documentStyle.Paragraph200Light}>
                      {CurrencyFormatter.format(
                        Number(generalData.total_discount_amount)
                      )}
                    </Text>
                  </View>
                )}
                {Number(generalData.amount_deducted_from_wallet) !== 0 && (
                  <View
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexDirection: "row",
                      marginTop: "8px",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>
                      Amount Deducted From Wallet
                    </Text>
                    <Text style={documentStyle.Paragraph200Light}>
                      {CurrencyFormatter.format(
                        Number(generalData.amount_deducted_from_wallet)
                      )}
                    </Text>
                  </View>
                )}
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  <Text style={documentStyle.Paragraph200Heavy}>Total</Text>
                  <Text
                    style={{
                      ...documentStyle.Paragraph200Light,
                      color: COLORS.Success900,
                      fontFamily: "SF-Pro-Text-Heavy",
                    }}
                  >
                    {CurrencyFormatter.format(Number(generalData.total))}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

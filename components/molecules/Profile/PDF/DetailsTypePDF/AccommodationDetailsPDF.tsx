/* eslint-disable jsx-a11y/anchor-is-valid */
import { Text, View, StyleSheet } from "@react-pdf/renderer";
import dayjs from "dayjs";
import { AccommodationQuotation } from "@/actions/AccommodationQuotation/types";
import COLORS from "../COLORS";

export default function AccommodationDetailsPDF({
  data,
  isConfirmation = false,
}: {
  data: AccommodationQuotation;
  isConfirmation?: boolean;
}) {
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data?.currency ?? "GBP",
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
    <View>
      <View
        key="quotation"
        style={{
          width: "85%",
          marginHorizontal: "auto",
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "12px",
          }}
        >
          <View wrap={false}>
            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
              }}
            >
              <Text
                style={{
                  ...documentStyle.Paragraph100Heavy,
                  textDecoration: "underline",
                  color: "#1581E2",
                  textTransform: "capitalize",
                  marginTop: "8px",
                  marginBottom: "4px",
                }}
              >
                {data?.name}
              </Text>
              <Text style={documentStyle.Paragraph200Heavy}> </Text>
            </View>

            <View
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
                marginTop: "8px",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}> City </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {data?.city_name}
                {data.country_name && ` , ${data.country_name}`}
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
                Check In Date{" "}
              </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {dayjs(data?.check_in_date).format("DD/MM/YYYY")}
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
                Check Out Date
              </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {dayjs(data?.check_out_date).format("DD/MM/YYYY")}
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
              <Text style={documentStyle.Paragraph200Heavy}> Rating </Text>
              <Text style={documentStyle.Paragraph200Light}>
                {data?.rating} Stars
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
              <Text style={documentStyle.Paragraph200Heavy}>Address</Text>
              <Text
                style={{
                  ...documentStyle.Paragraph200Light,
                  maxWidth: "55%",
                  textAlign: "right",
                }}
              >
                {data?.address}
              </Text>
            </View>

            {data.parameters &&
              data.parameters.length > 0 &&
              // eslint-disable-next-line no-unsafe-optional-chaining
              [...data?.parameters]
                .sort((a: any, b: any) => a.order - b.order)
                .map((item) => (
                  <View
                    key={item.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexDirection: "row",
                      marginTop: "8px",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>
                      {item.name}
                    </Text>
                    <Text
                      style={{
                        ...documentStyle.Paragraph200Light,
                        maxWidth: "55%",
                      }}
                    >
                      {item.value}
                    </Text>
                  </View>
                ))}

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
                  color: data?.cancelation_before
                    ? COLORS.Success900
                    : COLORS.Danger700,
                }}
              >
                {data?.cancelation_before ? "Refundable" : "Non Refundable"}
              </Text>
              {data?.cancelation_before && (
                <Text style={documentStyle.Paragraph200Light}>
                  {dayjs(data?.cancelation_before_date).format("DD/MM/YYYY")}
                </Text>
              )}
            </View>
          </View>

          <View
            style={{
              marginBottom: "12px",
              marginTop: "8px",
            }}
          >
            <View
              style={{
                backgroundColor: "#f0f7ff",
                padding: "10px",
                borderRadius: "10px",
                border: "1px solid #E1E6EF",
                color: "#1581E2",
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
                {data?.rooms?.length} Room
                {(data?.rooms?.length ?? 0) > 1 && "(s)"}
              </Text>
            </View>
            <View style={{ paddingLeft: "15px" }}>
              {data?.rooms?.map((room, idx) => {
                return (
                  <View
                    style={{ marginTop: idx > 0 ? 12 : 0 }}
                    key={`room${+idx}`}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        display: "flex",
                      }}
                    >
                      <Text
                        style={{
                          ...documentStyle.Paragraph200Heavy,
                          marginTop: "12px",
                        }}
                        key={room?.id}
                      >
                        {room?.type}
                      </Text>
                    </View>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        paddingLeft: "10px",
                      }}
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
                          Board Type
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {data?.board_type}
                        </Text>
                      </View>
                      <View
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          flexDirection: "row",
                          marginTop: "12px",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Adults
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {room?.adults}
                        </Text>
                      </View>
                      {room?.children !== undefined &&
                        room?.children !== null &&
                        room?.children !== "0" && (
                          <View
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              flexDirection: "row",
                              marginTop: "8px",
                            }}
                          >
                            <Text style={documentStyle.Paragraph200Heavy}>
                              Children
                            </Text>
                            <Text style={documentStyle.Paragraph200Light}>
                              {room?.children}
                            </Text>
                          </View>
                        )}
                      {room?.children_age !== undefined &&
                        room?.children_age !== null &&
                        room?.children_age !== "0" &&
                        room?.children_age !== "" && (
                          <View
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              flexDirection: "row",
                              marginTop: "8px",
                            }}
                          >
                            <Text style={documentStyle.Paragraph200Heavy}>
                              Age
                            </Text>
                            <Text style={documentStyle.Paragraph200Light}>
                              {room?.children_age}
                            </Text>
                          </View>
                        )}

                      {!isConfirmation && (
                        <View
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row",
                            marginTop: "8px",
                          }}
                        >
                          <Text style={documentStyle.Paragraph200Heavy}>
                            Room Price
                          </Text>
                          <Text style={documentStyle.Paragraph200Light}>
                            {CurrencyFormatter.format(Number(room?.price))}
                          </Text>
                        </View>
                      )}
                      {!isConfirmation &&
                        room?.discount !== undefined &&
                        room?.discount !== null &&
                        Number(room?.discount) > 0 && (
                          <View
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              flexDirection: "row",
                              marginTop: "8px",
                            }}
                          >
                            <Text style={documentStyle.Paragraph200Heavy}>
                              Room Discount
                            </Text>
                            <Text style={documentStyle.Paragraph200Light}>
                              {Number(room.discount)} %
                            </Text>
                          </View>
                        )}

                      {!isConfirmation &&
                        room?.discount_credit !== undefined &&
                        room?.discount_credit !== null &&
                        Number(room?.discount_credit) > 0 && (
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
                                ...documentStyle.Paragraph200Heavy,
                                maxWidth: "50%",
                              }}
                            >
                              Credit (can be used on any future refundable hotel
                              bookings)
                            </Text>
                            <Text style={documentStyle.Paragraph200Light}>
                              {Number(room.discount_credit)} %{" "}
                              {`(${"equivalent to"} ${CurrencyFormatter.format(
                                (Number(room.discount_credit) / 100) *
                                  Number(room.price)
                              )})`}
                            </Text>
                          </View>
                        )}

                      {!isConfirmation &&
                        room?.taxes_fee !== undefined &&
                        room?.taxes_fee !== null &&
                        room?.taxes_fee !== "0.00" && (
                          <View
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              flexDirection: "row",
                              marginTop: "8px",
                            }}
                          >
                            <Text style={documentStyle.Paragraph200Heavy}>
                              Taxes Fee
                            </Text>
                            <Text style={documentStyle.Paragraph200Light}>
                              {CurrencyFormatter.format(
                                Number(room?.taxes_fee)
                              )}
                            </Text>
                          </View>
                        )}
                    </View>
                  </View>
                );
              })}
              {!isConfirmation && (
                <View wrap={false}>
                  <View
                    style={{
                      marginTop: "12px",
                      border: `1px solid ${COLORS.Neutral300}`,
                      borderRadius: "10px",
                      padding: "10px",
                      marginLeft: "-15px",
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
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "column",
                    }}
                    wrap={false}
                  >
                    {data?.city_tax !== undefined &&
                      data?.city_tax !== null &&
                      String(data?.city_tax) !== "0.00" && (
                        <View
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row",
                            marginTop: "12px",
                          }}
                        >
                          <Text style={documentStyle.Paragraph200Heavy}>
                            City Tax
                          </Text>
                          <Text style={documentStyle.Paragraph200Light}>
                            Approx{" "}
                            {CurrencyFormatter.format(Number(data.city_tax))}
                          </Text>
                        </View>
                      )}
                    {data?.tourism_fee !== undefined &&
                      data?.tourism_fee !== null &&
                      String(data?.tourism_fee) !== "0.00" && (
                        <View
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row",
                            marginTop: "12px",
                          }}
                        >
                          <Text style={documentStyle.Paragraph200Heavy}>
                            Tourism Fee
                          </Text>
                          <Text style={documentStyle.Paragraph200Light}>
                            Approx{" "}
                            {CurrencyFormatter.format(Number(data.tourism_fee))}
                          </Text>
                        </View>
                      )}

                    {data?.damage_deposit !== undefined &&
                      data?.damage_deposit !== null &&
                      data?.damage_deposit > 0 && (
                        <View
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row",
                            marginTop: "12px",
                          }}
                        >
                          <Text
                            style={{
                              ...documentStyle.Paragraph200Heavy,
                              maxWidth: "50%",
                            }}
                          >
                            Damage Deposit
                          </Text>
                          <Text style={documentStyle.Paragraph200Light}>
                            Approx{" "}
                            {CurrencyFormatter.format(
                              Number(data.damage_deposit ?? 0)
                            )}
                          </Text>
                        </View>
                      )}
                    {Number(data?.total_price_before_discount) &&
                      Number(data?.discount_credit_total_amount) && (
                        <View
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row",
                            marginTop: "8px",
                          }}
                        >
                          <Text style={documentStyle.Paragraph200Heavy}>
                            Price Before Discount
                          </Text>
                          <Text style={documentStyle.Paragraph200Light}>
                            {CurrencyFormatter.format(
                              Number(data.total_price_before_discount)
                            )}
                          </Text>
                        </View>
                      )}

                    {Number(data.total_discount_amount) !== 0 && (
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
                            Number(data.total_discount_amount)
                          )}
                        </Text>
                      </View>
                    )}
                    {Number(data.amount_deducted_from_wallet) !== 0 && (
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
                            Number(data.amount_deducted_from_wallet)
                          )}
                        </Text>
                      </View>
                    )}

                    <View
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        flexDirection: "row",
                        marginTop: "8px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>Total</Text>
                      <Text
                        style={{
                          ...documentStyle.Paragraph100Heavy,
                          color: COLORS.Success900,
                          fontSize: "12px",
                        }}
                      >
                        {CurrencyFormatter.format(Number(data.total))}{" "}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>

            {isConfirmation && (
              <View
                style={{
                  border: `1px solid ${COLORS.Neutral300}`,
                  borderRadius: "10px",
                  padding: "10px",
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "8px",
                }}
              >
                <View>
                  <Text
                    style={{
                      ...documentStyle.Paragraph100Heavy,
                      fontSize: "16px",
                      marginBottom: "8px",
                    }}
                  >
                    Hotel Rules
                  </Text>
                </View>
                <View>
                  {data?.hotel_rules?.split(/\r\n|\n|\r/).map((ruleText) => (
                    <Text
                      key={ruleText}
                      style={{
                        ...documentStyle.Paragraph200Light,
                        fontSize: "12px",
                        marginBottom: "8px",
                      }}
                    >
                      {ruleText}
                    </Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

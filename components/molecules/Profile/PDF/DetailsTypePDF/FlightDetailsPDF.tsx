/* eslint-disable jsx-a11y/anchor-is-valid */
import { Text, View, StyleSheet } from "@react-pdf/renderer";
import dayjs from "dayjs";
import COLORS from "../COLORS";
import { FlightQuotation } from "@/actions/FlightQuotation/types";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";

export default function FlightDetailsPDF({
  flight,
  generalQuotation,
  isConfirmation = false,
}: {
  flight?: FlightQuotation;
  generalQuotation: GeneralQuotationGetReq;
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
      {flight?.parameters &&
        flight?.parameters?.length > 0 &&
        // eslint-disable-next-line no-unsafe-optional-chaining
        [...flight?.parameters]
          .sort((a: any, b: any) => a.order - b.order)
          .map((item) => (
            <View
              key={item.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
                marginTop: "8px",
                width: "85%",
                marginHorizontal: "auto",
              }}
            >
              <Text style={documentStyle.Paragraph200Heavy}>{item.name}</Text>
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
          width: "85%",
          marginHorizontal: "auto",
        }}
      >
        <View
          style={{
            width: "100%",
            marginHorizontal: "auto",
            border: `1px solid ${COLORS.Neutral300}`,
            borderRadius: "10px",
            marginTop: "15px",
            flexDirection: "row",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              ...documentStyle.Label100,
              padding: "15px",
              color: COLORS.TextPrimaryBlack,
            }}
          >
            Confirmation Number
          </Text>
          <Text
            style={{
              ...documentStyle.Paragraph200Light,
              padding: "15px",
              color: COLORS.TextPrimaryBlack,
            }}
          >
            {flight?.confirmation_number}
          </Text>
        </View>
        <View style={documentStyle.flightQuotation}>
          {/* First Passenger */}
          {flight?.passengers && flight?.passengers?.length > 0 && (
            <View wrap={false}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    ...documentStyle.Paragraph100Heavy,
                    color: COLORS.TextPrimaryBlack,
                    fontWeight: 400,
                  }}
                >
                  Passenger
                </Text>
              </View>
              <View
                style={{
                  marginTop: "12px",
                }}
              >
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={documentStyle.Paragraph200Heavy}>
                    {flight.passengers[0].client_name}
                  </Text>
                  <Text style={documentStyle.Paragraph200Heavy}>
                    {flight.passengers[0].is_child ? "Child" : "Adult"}
                  </Text>
                </View>{" "}
                {flight.passengers[0].no_of_adults !== null &&
                  flight.passengers[0].no_of_adults !== undefined &&
                  flight.passengers[0].no_of_adults > 0 && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Number Of Adults
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {flight.passengers[0].no_of_adults}
                      </Text>
                    </View>
                  )}
                {flight.passengers[0].no_of_teens !== null &&
                  flight.passengers[0].no_of_teens !== undefined &&
                  flight.passengers[0].no_of_teens > 0 && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Number Of Teens
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {flight.passengers[0].no_of_teens}
                      </Text>
                    </View>
                  )}
                {flight.passengers[0].no_of_children !== null &&
                  flight.passengers[0].no_of_children !== undefined &&
                  flight.passengers[0].no_of_children > 0 && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Number Of Childern
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {flight.passengers[0].no_of_children}
                      </Text>
                    </View>
                  )}
                {flight.passengers[0].no_of_infants !== null &&
                  flight.passengers[0].no_of_infants !== undefined &&
                  flight.passengers[0].no_of_infants > 0 && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Number Of Infants
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {flight.passengers[0].no_of_infants}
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
                  <Text style={documentStyle.Paragraph200Heavy}>Price</Text>
                  <Text style={documentStyle.Paragraph200Heavy}>
                    {CurrencyFormatter.format(
                      Number(flight?.passengers[0]?.price)
                    )}
                  </Text>
                </View>
                {flight.passengers[0].taxes_fee !== null &&
                  flight.passengers[0].taxes_fee !== undefined &&
                  String(flight.passengers[0].taxes_fee) !== "0.00" && (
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
                          Number(flight?.passengers[0]?.taxes_fee)
                        )}
                      </Text>
                    </View>
                  )}
                {flight.passengers[0].discount_credit !== null &&
                  flight.passengers[0].discount_credit !== undefined &&
                  flight.passengers[0].discount_credit > 0 && (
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
                        bookings)
                      </Text>
                      <Text style={documentStyle.Paragraph200Light}>
                        {Number(flight.passengers[0].discount_credit)} %{" "}
                        {`(${"equivalent to"} ${CurrencyFormatter.format(
                          (Number(flight.passengers[0].discount_credit) / 100) *
                            Number(flight.passengers[0].price)
                        )})`}
                      </Text>
                    </View>
                  )}
                {flight.passengers[0].discount !== null &&
                  flight.passengers[0].discount !== undefined &&
                  flight.passengers[0].discount !== "0.00" && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Heavy}>
                        Discount
                      </Text>
                      <Text style={documentStyle.Paragraph200Heavy}>
                        {flight.passengers[0].discount} %
                      </Text>
                    </View>
                  )}
              </View>
            </View>
          )}

          {/* End First Passenger */}

          {/* Second Passenger */}
          {flight?.passengers &&
            flight?.passengers?.length > 1 &&
            flight?.passengers?.slice(1).map((passenger, idx) => (
              <View
                wrap={false}
                style={documentStyle.flightQuotation}
                key={passenger.id}
              >
                <Text
                  style={{
                    ...documentStyle.Paragraph100Heavy,
                    color: COLORS.TextPrimaryBlack,
                    fontWeight: 400,
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  Passenger {idx + 2}
                </Text>
                <View style={{ marginTop: "12px" }}>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>
                      {passenger.client_name}
                    </Text>
                    <Text style={documentStyle.Paragraph200Heavy}>
                      {passenger.is_child ? "Child" : "Adult"}
                    </Text>
                  </View>{" "}
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginTop: "12px",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>Age </Text>
                    <Text style={documentStyle.Paragraph200Heavy}>
                      {passenger.age ? passenger.age : 0}
                    </Text>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginTop: "12px",
                    }}
                  >
                    <Text style={documentStyle.Paragraph200Heavy}>Price </Text>
                    <Text style={documentStyle.Paragraph200Heavy}>
                      {CurrencyFormatter.format(Number(passenger?.price))}
                    </Text>
                  </View>
                  {passenger.taxes_fee !== null &&
                    passenger.taxes_fee !== undefined &&
                    String(passenger.taxes_fee) !== "0.00" && (
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginTop: "12px",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Taxes Fee{" "}
                        </Text>
                        <Text style={documentStyle.Paragraph200Heavy}>
                          {CurrencyFormatter.format(
                            Number(passenger?.taxes_fee)
                          )}
                        </Text>
                      </View>
                    )}
                  {passenger.discount_credit !== null &&
                    passenger.discount_credit !== undefined &&
                    passenger.discount_credit > 0 && (
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginTop: "12px",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Credit
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {Number(passenger.discount_credit)} %{" "}
                          {`(${"equivalent to"} ${CurrencyFormatter.format(
                            (Number(passenger.discount_credit) / 100) *
                              Number(passenger.price)
                          )})`}
                        </Text>
                      </View>
                    )}
                  {passenger.discount !== null &&
                    passenger.discount !== undefined &&
                    passenger.discount !== "0.00" && (
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginTop: "12px",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Discount
                        </Text>
                        <Text style={documentStyle.Paragraph200Heavy}>
                          {passenger.discount} %
                        </Text>
                      </View>
                    )}
                </View>
              </View>
            ))}
        </View>

        <View style={documentStyle.flightQuotation}>
          {flight?.routes.map((data, index) => {
            const isOdd = index % 2 !== 0;
            const backgroundColor = isOdd ? COLORS.Neutral300 : "transparent";

            return (
              <View key={data.id}>
                <View
                  wrap={false}
                  style={{
                    backgroundColor,
                    borderRadius: "10px",
                    border: `1px solid ${COLORS.Neutral300}`,
                    marginTop: "12px",
                    padding: "10px",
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
                      {data.is_transit ? "Transit Route" : "Flight Details"}
                    </Text>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                    }}
                  >
                    <Text
                      style={{
                        ...documentStyle.Paragraph100Heavy,
                        color: COLORS.TextSecondaryBlack,
                        fontWeight: 200,
                        marginTop: "12px",
                        fontSize: "12px",
                      }}
                    >
                      {data.departure_city_name}({data.departure_airport}){" "}
                      {"To"} {data.arrival_city_name} ({data.arrival_airport})
                    </Text>
                  </View>

                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "3px",
                      }}
                    >
                      <View>
                        <View
                          style={{
                            display: "flex",
                            flexDirection: "row",
                          }}
                        >
                          <Text
                            style={{
                              ...documentStyle.Paragraph100Heavy,
                              color: COLORS.TextSecondaryBlack,
                              fontWeight: 200,
                              marginTop: "12px",
                              fontSize: "12px",
                            }}
                          >
                            {dayjs(data?.departure_datetime).format("HH:mm")}{" "}
                            {data?.departure_airport_code}
                            ______
                          </Text>
                        </View>
                        <Text
                          style={{
                            ...documentStyle.Paragraph200Heavy,
                            fontSize: "10px",
                          }}
                        >
                          {dayjs(data.departure_datetime).format("DD/MM/YYYY")}
                        </Text>
                        <Text
                          style={{
                            ...documentStyle.Paragraph200Heavy,
                            fontSize: "10px",
                          }}
                        >
                          Dep. Terminal: {data.departure_terminal}
                        </Text>
                      </View>

                      <View>
                        <View
                          style={{
                            display: "flex",
                            flexDirection: "row",
                          }}
                        >
                          <Text
                            style={{
                              ...documentStyle.Paragraph100Heavy,
                              color: COLORS.TextSecondaryBlack,
                              fontWeight: 200,
                              marginTop: "12px",
                              fontSize: "12px",
                            }}
                          >
                            {dayjs(data.arrival_datetime).format("HH:mm")}{" "}
                            {data.arrival_airport_code}
                          </Text>
                        </View>
                        <Text
                          style={{
                            ...documentStyle.Paragraph200Heavy,
                            fontSize: "10px",
                          }}
                        >
                          {dayjs(data.arrival_datetime).format("DD/MM/YYYY")}
                        </Text>
                        <Text
                          style={{
                            ...documentStyle.Paragraph200Heavy,
                            fontSize: "10px",
                          }}
                        >
                          Arr. Terminal: {data.arrival_terminal}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {data.is_transit && (
                    <View style={{ marginTop: "12px" }}>
                      <Text
                        style={{
                          ...documentStyle.Paragraph100Heavy,
                          color: COLORS.TextSecondaryBlack,
                          fontWeight: 200,
                          fontSize: "12px",
                        }}
                      >
                        Transit Duration{" "}
                      </Text>
                      <Text
                        style={{
                          ...documentStyle.Paragraph200Heavy,
                          color: "#1581E2",
                          fontSize: "10px",
                        }}
                      >
                        {" "}
                        {data.transit_duration_days} Days{" "}
                        {data.transit_duration_hours} Hours{" "}
                        {data.transit_duration_minutes} Min
                      </Text>
                    </View>
                  )}

                  <View
                    style={{
                      marginTop: "12px",
                    }}
                  >
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Flight Number
                        </Text>
                        <Text style={documentStyle.Paragraph200Heavy}>
                          {` ${":"} ${data.flight_number} ${""} `}
                          {`(${data.airline_code})`}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Heavy}>
                          Duration{" "}
                        </Text>
                        <Text style={documentStyle.Paragraph200Heavy}>
                          {` ${":"} ${data.duration} ${""} `}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Light}>
                          Cabin
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {` ${":"} ${data.cabin} ${""} `}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Light}>
                          Baggage
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {` ${":"} ${data.baggage_allowance} ${""} `}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                        }}
                      >
                        <Text style={documentStyle.Paragraph200Light}>
                          Operated By
                        </Text>
                        <Text style={documentStyle.Paragraph200Light}>
                          {` ${":"} ${data.airline} ${""} `}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View
                    style={{
                      marginTop: "16px",
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Text
                      style={{
                        ...documentStyle.Paragraph100Heavy,
                        color: data.cancelation_before
                          ? COLORS.Success900
                          : COLORS.Danger700,
                      }}
                    >
                      {data.cancelation_before
                        ? "Refundable"
                        : "Non Refundable"}
                    </Text>

                    {data.cancelation_before && (
                      <Text style={documentStyle.Paragraph200Light}>
                        {dayjs(data.cancelation_before_datetime).format(
                          "DD/MM/YYYY"
                        )}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
        {!isConfirmation && (
          <View style={documentStyle.flightQuotation}>
            <View wrap={false}>
              <View
                style={{
                  border: `1px solid ${COLORS.Neutral300}`,
                  borderRadius: "10px",
                  padding: "10px",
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
              {Number(flight?.total_price_before_discount) &&
                Number(flight?.discount_credit_total_amount) && (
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
                        ...documentStyle.Paragraph200Light,
                      }}
                    >
                      Price Before Discount
                    </Text>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "3px",
                      }}
                    >
                      <Text style={documentStyle.Paragraph200Light}>
                        {CurrencyFormatter.format(
                          Number(flight?.total_price_before_discount)
                        )}
                      </Text>
                    </View>
                  </View>
                )}

              {Number(flight?.total_discount_amount) !== 0 && (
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
                      Number(flight?.total_discount_amount)
                    )}
                  </Text>
                </View>
              )}
              {Number(flight?.amount_deducted_from_wallet) !== 0 && (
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
                      Number(flight?.amount_deducted_from_wallet)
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
                <Text
                  style={{
                    ...documentStyle.Paragraph200Heavy,
                  }}
                >
                  Total
                </Text>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "3px",
                  }}
                >
                  <Text
                    style={{
                      ...documentStyle.Paragraph200Light,
                      color: COLORS.Success900,
                      fontFamily: "SF-Pro-Text-Heavy",
                    }}
                  >
                    {CurrencyFormatter.format(Number(flight?.total))}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

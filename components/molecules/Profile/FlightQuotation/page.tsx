"use client";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import styles from "./styles.module.css";
import dayjs from "dayjs";
import { usePathname } from "next/navigation";
import Text from "@/components/atoms/Text";
import { FlightQuotation } from "@/actions/FlightQuotation/types";

const FlightQuotationView = ({
  flight,
  generalQuotation,
}: {
  flight?: FlightQuotation;
  generalQuotation: GeneralQuotationGetReq;
}) => {
  const current_path = usePathname();
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
  });

  const sortedParams = flight?.parameters?.length
    ? // eslint-disable-next-line no-unsafe-optional-chaining
      [...flight?.parameters].sort((a: any, b: any) => a.order - b.order)
    : [];

  return (
    <div>
      {sortedParams.map((item) => (
        <div className="d-flex justify-content-between gap-2" key={item.name}>
          <Text color="white" variant="roboto14Regular">
            {item.name}
          </Text>
          <Text color="white" variant="roboto14Regular">
            {item.value}
          </Text>
        </div>
      ))}
      <div className={styles.viewContainer}>
        <div className="d-flex justify-content-between gap-2">
          <Text color="white" variant="roboto16Regular">
            Confirmation Number
          </Text>
          <Text color="white" variant="roboto14Regular">
            {flight?.confirmation_number}{" "}
          </Text>
        </div>
        {flight?.passengers.map((data: any, index: number) => (
          <div className={styles.passengerContainer} key={index}>
            <Text color="white" variant="roboto16Regular">
              Passenger {index + 1}
            </Text>
            <div className={styles.passengerInfo}>
              <div className="d-flex justify-content-between gap-2">
                <Text color="white" variant="roboto14Regular">
                  {data.client_name}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  {data.is_child ? "Child" : "Adult"}
                </Text>
              </div>
              {data.no_of_adults !== null &&
                data.no_of_adults !== undefined &&
                data.no_of_adults > 0 && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Number Of Adults
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.no_of_adults}
                    </Text>
                  </div>
                )}
              {data.no_of_teens !== null &&
                data.no_of_teens !== undefined &&
                data.no_of_teens > 0 && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Number Of Teens
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.no_of_teens}
                    </Text>
                  </div>
                )}
              {data.no_of_children !== null &&
                data.no_of_children !== undefined &&
                data.no_of_children > 0 && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Number Of Childreen
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.no_of_children}
                    </Text>
                  </div>
                )}
              {data.no_of_infants !== null &&
                data.no_of_infants !== undefined &&
                data.no_of_infants > 0 && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Number Of Infants
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.no_of_infants}
                    </Text>
                  </div>
                )}

              <div className="d-flex justify-content-between gap-2">
                <Text color="white" variant="roboto14Regular">
                  Price
                </Text>
                <Text color="white" variant="roboto14Regular">
                  {data.price} EGP
                </Text>
              </div>
              {data.taxes_fee !== null &&
                data.taxes_fee !== undefined &&
                String(data.taxes_fee) !== "0.00" && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Taxes
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.taxes_fee} EGP
                    </Text>
                  </div>
                )}
              {data.discount_credit !== null &&
                data.discount_credit !== undefined &&
                data.discount_credit > 0 && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Credit
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.discount_credit} % (equivalent to EGP{" "}
                      {(Number(data.discount_credit) / 100) *
                        Number(data.price)}
                      )
                    </Text>
                  </div>
                )}

              {data.discount !== null &&
                data.discount !== undefined &&
                String(data.discount) !== "0.00" && (
                  <div className="d-flex justify-content-between gap-2">
                    <Text color="white" variant="roboto14Regular">
                      Discount
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {data.discount}%
                    </Text>
                  </div>
                )}
            </div>
          </div>
        ))}
        {flight?.routes.map((data: any, index: number) => (
          <>
            <div
              className={`${styles.routesContainer} ${index % 2 === 0 ? styles.flightBorder : ""}`}
              key={index}
            >
              <Text
                color="goldRush2"
                variant="roboto16Regular"
                // style="text-decoration-underline"
              >
                {data.is_transit ? "Transit Route" : "Flight Details"}
              </Text>
              <div className={styles.flightInfoGroupContainer}>
                <Text color="white" variant="roboto16Regular">
                  {data.departure_city_name} ({data.departure_airport}) To{" "}
                  {data.arrival_city_name} ({data.arrival_airport})
                </Text>
                <div className="d-flex gap-1">
                  <div className={styles.airportDetailsColumn}>
                    <div className="d-flex gap-1">
                      <Text color="white" variant="roboto16Regular">
                        {dayjs(data.departure_datetime).format("HH:mm")}{" "}
                        {data.departure_airport_code}
                      </Text>
                      <Text
                        variant="roboto16Regular"
                        color="white"
                        className={styles.underlineSeparator}
                      />
                    </div>
                    <Text color="white" variant="roboto14Regular">
                      {dayjs(data.departure_datetime).format("DD/MM/YY")}
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      Dep. Terminal: {data.departure_terminal}
                    </Text>
                  </div>
                  <div className={styles.airportDetailsColumn}>
                    <div>
                      <Text color="white" variant="roboto16Regular">
                        {dayjs(data.arrival_datetime).format("HH:mm")}{" "}
                        {data.arrival_airport_code}
                      </Text>
                    </div>
                    <div className={styles.datesContainer}>
                      <Text color="white" variant="roboto14Regular">
                        {dayjs(data.arrival_datetime).format("DD/MM/YY")}
                      </Text>
                    </div>
                    <div className={styles.datesContainer}>
                      <Text color="white" variant="roboto14Regular">
                        Arr. Terminal: {data.arrival_terminal}
                      </Text>
                    </div>
                  </div>
                </div>
                <Text color="white" variant="roboto14Regular">
                  Flight Number: {data.flight_number}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  Duration: {data.duration}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  Cabin: {data.cabin}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  Baggage: {data.baggage_allowance}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  Operated By: {data.airline}
                </Text>
              </div>
            </div>
            {current_path.includes("quotation") &&
              data.cancelation_before_datetime && (
                <div className="d-flex justify-content-between gap-2 my-2">
                  <Text color="goldRush2" variant="roboto14Regular">
                    Refundable
                  </Text>
                  <Text color="white" variant="roboto14Regular">
                    {new Date(
                      data.cancelation_before_datetime
                    ).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </Text>
                </div>
              )}
          </>
        ))}
        {current_path.includes("quotation") && (
          <>
            <div className={styles.confirmationTextContainer}>
              <Text color="goldRush2" variant="roboto18Semibold">
                Price
              </Text>
            </div>
            {!!Number(flight?.total_price_before_discount) &&
              !!Number(flight?.discount_credit_total_amount) && (
                <div className="d-flex justify-content-between gap-2 mt-2">
                  <Text color="white" variant="roboto14Regular">
                    Price Before Discount{" "}
                  </Text>
                  <Text color="white" variant="roboto14Regular">
                    {CurrencyFormatter.format(
                      Number(flight?.total_price_before_discount)
                    )}{" "}
                  </Text>
                </div>
              )}

            {Number(flight?.total_discount_amount) !== 0 && (
              <div className="d-flex justify-content-between ">
                <Text color="white" variant="roboto14Regular">
                  Total Discount Amount{" "}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  -{" "}
                  {CurrencyFormatter.format(
                    Number(flight?.total_discount_amount)
                  )}
                </Text>
              </div>
            )}

            {Number(flight?.amount_deducted_from_wallet) !== 0 && (
              <div className="d-flex justify-content-between ">
                <Text color="white" variant="roboto14Regular">
                  Amount Deducted From Wallet{" "}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  -{" "}
                  {CurrencyFormatter.format(
                    Number(flight?.amount_deducted_from_wallet)
                  )}
                </Text>
              </div>
            )}

            <div className="d-flex justify-content-between gap-2">
              <Text color="white" variant="roboto14Regular">
                Total
              </Text>
              <Text color="white" variant="roboto14Regular">
                {CurrencyFormatter.format(Number(flight?.total))}{" "}
              </Text>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FlightQuotationView;

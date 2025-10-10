"use client";
import dayjs from "dayjs";
import { usePathname } from "next/navigation";
import styles from "./styles.module.css";
import { AccommodationQuotation } from "@/actions/AccommodationQuotation/types";
import Text from "@/components/atoms/Text";

const AccommodationQuotationView = ({
  data,
}: {
  data: AccommodationQuotation;
}) => {
  const current_path = usePathname();
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data.currency ?? "GBP",
  });

  const sortedParams = data?.parameters?.length
    ? // eslint-disable-next-line no-unsafe-optional-chaining
      [...data?.parameters].sort((a: any, b: any) => a.order - b.order)
    : [];

  return (
    <div>
      <div className={styles.viewContainer}>
        <div className={styles.passengerContainer}>
          <Text color="white" variant="roboto16Regular">
            {data?.name}
          </Text>
          <div className={styles.passengerInfo}>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                City{" "}
              </Text>
              <Text color="white" variant="roboto14Regular">
                {data?.city_name} {data?.country_name}
              </Text>
            </div>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                Check-in Date
              </Text>
              <Text color="white" variant="roboto14Regular">
                {dayjs(data?.check_in_date).format("DD/MM/YY")}
              </Text>
            </div>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                Check-out Date
              </Text>
              <Text color="white" variant="roboto14Regular">
                {dayjs(data?.check_out_date).format("DD/MM/YY")}
              </Text>
            </div>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                Rating
              </Text>
              <Text color="white" variant="roboto14Regular">
                {data?.rating} Stars
              </Text>
            </div>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                Board Type
              </Text>
              <Text color="white" variant="roboto14Regular">
                {data?.board_type}
              </Text>
            </div>
            <div className={styles.rowBetween}>
              <Text color="white" variant="roboto14Regular">
                Address
              </Text>
              <Text color="white" variant="roboto14Regular">
                {data?.address}
              </Text>
            </div>
            {sortedParams.map((param: any, index: number) => (
              <div className={styles.rowBetween} key={index}>
                <Text color="white" variant="roboto14Regular">
                  {param.name}
                </Text>
                <Text color="white" variant="roboto14Regular">
                  {param.value}
                </Text>
              </div>
            ))}
          </div>
        </div>

        {data?.rooms?.map((room: any, idx: number) => (
          <div className={`${styles.routesContainer}`} key={idx}>
            <div className={styles.roomText_container}>
              <Text
                color="white"
                variant="roboto18Semibold"
                className={styles.text}
              >
                {data?.rooms?.length} Room
              </Text>
            </div>
            <Text
              color="white"
              variant="roboto14Regular"
              className={styles.text}
            >
              {room.type}
            </Text>
            <div className={styles.ps4}>
              <div className={styles.rowBetween}>
                <Text
                  color="white"
                  variant="roboto14Regular"
                  className={styles.text}
                >
                  Adults
                </Text>
                <Text
                  color="white"
                  variant="roboto14Regular"
                  className={styles.text}
                >
                  {room.adults}
                </Text>
              </div>
              {room?.children !== undefined &&
                room?.children !== null &&
                room?.children !== "0" && (
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Children
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {room.children}
                    </Text>
                  </div>
                )}
              {room?.children_age !== undefined &&
                room?.children_age !== null &&
                room?.children_age !== "0" &&
                room?.children_age !== "" && (
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Age
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {room.children_age}
                    </Text>
                  </div>
                )}

              {current_path.includes("quotation") && (
                <>
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Room Price
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {CurrencyFormatter.format(Number(room?.price))}
                    </Text>
                  </div>
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Room Discount
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {room.discount}%
                    </Text>
                  </div>
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Credit (can Be Used On any Future Refundable Hotel
                      Bookings)
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {room.discount_credit}%
                      {` (Equivalent To ${CurrencyFormatter.format(
                        (Number(room.discount_credit) / 100) *
                          Number(room.price)
                      )})`}
                    </Text>
                  </div>
                  <div className={styles.rowBetween}>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      Taxes
                    </Text>
                    <Text
                      color="white"
                      variant="roboto14Regular"
                      className={styles.text}
                    >
                      {CurrencyFormatter.format(Number(room?.taxes_fee))}
                    </Text>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}

        {current_path.includes("quotation") && (
          <>
            <div className={`${styles.roomText_container} mt-3`}>
              <Text
                color="white"
                variant="roboto18Semibold"
                className={styles.text}
              >
                Price
              </Text>
            </div>
            <div className={styles.ps4}>
              {data?.city_tax !== undefined &&
                data?.city_tax !== null &&
                String(data?.city_tax) !== "0.00" && (
                  <div className={styles.rowBetween}>
                    <Text color="white" variant="roboto14Regular">
                      City Tax (payable Directly At The Property)
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      Approx {CurrencyFormatter.format(Number(data?.city_tax))}
                    </Text>
                  </div>
                )}
              {data?.tourism_fee !== undefined &&
                data?.tourism_fee !== null &&
                String(data?.tourism_fee) !== "0.00" && (
                  <div className={styles.rowBetween}>
                    <Text color="white" variant="roboto14Regular">
                      Tourism Fee (payable Directly At The Property)
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      Approx{" "}
                      {CurrencyFormatter.format(Number(data?.tourism_fee))}
                    </Text>
                  </div>
                )}
              {data?.damage_deposit !== undefined &&
                data?.damage_deposit !== null &&
                data?.damage_deposit > 0 && (
                  <div className={styles.rowBetween}>
                    <Text color="white" variant="roboto14Regular">
                      Damage Deposit (payable Directly At The Property,
                      Refundable At Check-out)
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      Approx{" "}
                      {CurrencyFormatter.format(Number(data?.damage_deposit))}
                    </Text>
                  </div>
                )}
              {!!Number(data?.total_price_before_discount) &&
                !!Number(data?.discount_credit_total_amount) && (
                  <div className={styles.rowBetween}>
                    <Text color="white" variant="roboto14Regular">
                      Price Before Discount
                    </Text>
                    <Text color="white" variant="roboto14Regular">
                      {CurrencyFormatter.format(
                        Number(data?.total_price_before_discount)
                      )}
                    </Text>
                  </div>
                )}

              {Number(data.total_discount_amount) !== 0 && (
                <div className={styles.rowBetween}>
                  <Text color="white" variant="roboto14Regular">
                    Total Discount Amount{" "}
                  </Text>
                  <Text color="white" variant="roboto14Regular">
                    -{" "}
                    {CurrencyFormatter.format(
                      Number(data.total_discount_amount)
                    )}
                  </Text>
                </div>
              )}

              {Number(data.amount_deducted_from_wallet) !== 0 && (
                <div className={styles.rowBetween}>
                  <Text color="white" variant="roboto14Regular">
                    Amount Deducted From Wallet{" "}
                  </Text>
                  <Text color="white" variant="roboto14Regular">
                    -{" "}
                    {CurrencyFormatter.format(
                      Number(data.amount_deducted_from_wallet)
                    )}
                  </Text>
                </div>
              )}

              <div className={styles.rowBetween}>
                <Text
                  color="white"
                  variant="roboto14Regular"
                  className={styles.text}
                >
                  Total
                </Text>
                <Text color="white" variant="roboto14Regular">
                  {CurrencyFormatter.format(Number(data?.total))}
                </Text>
              </div>
            </div>
          </>
        )}

        {current_path.includes("confirmation") && (
          <div className={`${styles.roomText_container} ${styles.mt3}`}>
            <Text
              color="white"
              variant="roboto23Semibold"
              className={styles.text}
            >
              Hotel Rules
            </Text>
            <Text
              color="white"
              variant="roboto16Regular"
              className={styles.text}
            >
              {data.hotel_rules}
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccommodationQuotationView;

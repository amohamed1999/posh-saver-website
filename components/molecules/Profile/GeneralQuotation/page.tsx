"use client";
import styles from "./styles.module.css";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import { GeneralTypeOfQuotations } from "@/actions/GeneralTypeOfQuotations/types";
import Text from "@/components/atoms/Text";
import MsgImage from "../MsgImage";
import ModalContainer from "@/components/atoms/ModalContainer";

const GeneralQuotationView = ({
  generalQuotation,
  generalData,
}: {
  generalQuotation?: GeneralQuotationGetReq;
  generalData: GeneralTypeOfQuotations;
}) => {
  const current_path = usePathname();
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
  });
  const [modalImg, setModalImg] = useState<string | null>(null);

  const handleSaveFile = (fileTarget: string) => {
    if (fileTarget)
      saveAs(fileTarget, fileTarget?.split("/")?.at(-1)?.split(".")?.[0]);
  };

  return (
    <div>
      <div className={styles.viewContainer}>
        <div className={styles.passengerContainer}>
          <Text
            className={styles.line40}
            color="white"
            variant="roboto23Semibold"
          >
            {generalData?.quotation_type_name}
          </Text>
          <div className={styles.passengerInfo}>
            {generalData?.parameters.map((data: any) => (
              <div className={styles.rowBetween} key={data.id}>
                <Text
                  className={styles.line40}
                  color="white"
                  variant="roboto14Regular"
                >
                  {data.name}
                </Text>
                <Text
                  className={styles.line40}
                  color="white"
                  variant="roboto14Regular"
                >
                  {data.value}
                </Text>
              </div>
            ))}
            {generalData?.cancelation_before && (
              <div className={styles.rowBetween}>
                <Text
                  className={styles.line40}
                  color="white"
                  variant="roboto14Regular"
                >
                  {" "}
                  {generalData?.cancelation_before
                    ? "Refundable"
                    : "Non-Refundable"}{" "}
                </Text>
                <Text
                  className={styles.line40}
                  color="white"
                  variant="roboto14Regular"
                >
                  {dayjs(generalData?.cancelation_before_date).format(
                    "DD/MM/YYYY"
                  )}
                </Text>
              </div>
            )}
          </div>
          {current_path.includes("quotation") && (
            <>
              <div className={`${styles.roomText_container} ${styles.mt3}`}>
                <Text
                  className={styles.line40}
                  color="white"
                  variant="roboto18Semibold"
                >
                  Price
                </Text>
              </div>
              <div
                className={`${styles.ps2} ${styles.flexColumn} ${styles.mt2}`}
              >
                <div className={styles.rowBetween}>
                  <Text
                    className={styles.line40}
                    color="white"
                    variant="roboto14Regular"
                  >
                    Price
                  </Text>
                  <Text
                    className={styles.line40}
                    color="white"
                    variant="roboto14Regular"
                  >
                    {CurrencyFormatter.format(Number(generalData?.price))}
                  </Text>
                </div>
                {generalData?.taxes_fee !== null &&
                  generalData?.taxes_fee !== undefined &&
                  generalData?.taxes_fee !== "0.00" && (
                    <div className={styles.rowBetween}>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        Taxes
                      </Text>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        {CurrencyFormatter.format(
                          Number(generalData?.taxes_fee)
                        )}
                      </Text>
                    </div>
                  )}
                {generalData.discount !== null &&
                  generalData.discount !== undefined &&
                  String(generalData.discount) !== "0.00" && (
                    <div className={styles.rowBetween}>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        Discount
                      </Text>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        {generalData.discount} %
                      </Text>
                    </div>
                  )}
                {generalData?.discount_credit !== null &&
                  generalData?.discount_credit !== undefined &&
                  Number(generalData?.discount_credit) > 0 && (
                    <div className={styles.rowBetween}>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        Credit
                      </Text>
                      <Text
                        className={styles.line40}
                        color="white"
                        variant="roboto14Regular"
                      >
                        {Number(generalData?.discount_credit)} %{" "}
                        {`(equivalent_to ${CurrencyFormatter.format(
                          (Number(generalData?.discount_credit) / 100) *
                            Number(generalData?.price)
                        )})`}
                      </Text>
                    </div>
                  )}
                {!!Number(generalData.total_price_before_discount) &&
                  (!!Number(generalData.discount) ||
                    !!Number(generalData.discount_credit)) && (
                    <div className={styles.rowBetween}>
                      <Text color="white" variant="roboto14Regular">
                        Price Before Discount
                      </Text>
                      <Text color="white" variant="roboto14Regular">
                        {CurrencyFormatter.format(
                          Number(generalData?.total_price_before_discount)
                        )}
                      </Text>
                    </div>
                  )}

                {Number(generalData.total_discount_amount) !== 0 && (
                  <div className={styles.rowBetween}>
                    <Text
                      className={styles.line40}
                      color="white"
                      variant="roboto14Regular"
                    >
                      Total Discount Amount{" "}
                    </Text>
                    <Text
                      className={styles.line40}
                      color="white"
                      variant="roboto14Regular"
                    >
                      -{" "}
                      {CurrencyFormatter.format(
                        Number(generalData?.total_discount_amount)
                      )}
                    </Text>
                  </div>
                )}

                {Number(generalData.amount_deducted_from_wallet) !== 0 && (
                  <div className={styles.rowBetween}>
                    <Text
                      className={styles.line40}
                      color="white"
                      variant="roboto14Regular"
                    >
                      Amount Deducted From Wallet{" "}
                    </Text>
                    <Text
                      className={styles.line40}
                      color="white"
                      variant="roboto14Regular"
                    >
                      -{" "}
                      {CurrencyFormatter.format(
                        Number(generalData?.amount_deducted_from_wallet)
                      )}
                    </Text>
                  </div>
                )}

                <div className={styles.rowBetween}>
                  <Text
                    className={styles.line40}
                    color="white"
                    variant="roboto14Regular"
                  >
                    Total
                  </Text>
                  <Text
                    className={styles.line40}
                    color="white"
                    variant="roboto14Regular"
                  >
                    {CurrencyFormatter.format(Number(generalData?.total))}
                  </Text>
                </div>
              </div>
            </>
          )}
        </div>
        <div className={styles.mt2}>
          <Text
            className={styles.line40}
            variant="roboto14Regular"
            color="white"
          >
            Attachments
          </Text>
          <div className={styles.imageCollectionContainer}>
            {generalData.attachments?.map((image) => (
              <MsgImage
                popoverId={`general-quotation-image-modal-${generalData.id}`}
                key={`msgimg-${image}`}
                messageImage={image.image}
                msgImageModal={(img) => setModalImg(img)}
                handleSaveFile={handleSaveFile}
              />
            ))}

            <ModalContainer
              key={`general-quotation-image-modal-${generalData.id}`}
              id={`general-quotation-image-modal-${generalData.id}`}
              onClose={() => {
                
                setModalImg(null);
              }}
            >
              {modalImg && (
                <img src={modalImg} alt="image" className={styles.modalImg} />
              )}
            </ModalContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralQuotationView;

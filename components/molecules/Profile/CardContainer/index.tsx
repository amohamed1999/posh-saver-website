"use client";
import { renewCustomerCard } from "@/actions/Customers";
import CustomCridetCard from "../CustomCridetCard";
import styles from "./styles.module.css";
import { CardContainerProps } from "./types";
import dayjs from "dayjs";
import showToast from "@/utils/showToast";

export default function CardContainer({ userData }: CardContainerProps) {
  const handleRenewCard = async () => {
    // Implement renew card logic here
    const cardId = userData?.results?.[0]?.cards[0]?.id;
    try {
      renewCustomerCard({ card_id: cardId.toString() });
    } catch (err) {
      console.error(err);
      showToast({ toastType: "danger" });
    }
  };

  return (
    <div className={styles.cardContainer}>
      <CustomCridetCard
        bgImage={userData?.results?.[0]?.cards[0]?.membership?.template_image}
        letterType={userData?.results?.[0]?.cards[0]?.membership?.letters_type}
        textColor1={"rgb(255, 220, 96)"}
        textColor2={"rgb(255, 255, 255)"}
        shadowColor={"rgba(0, 0, 0, 0.769)"}
        shadowWidth={0}
        cardHolder={`${userData?.results?.[0]?.first_name} ${userData?.results?.[0]?.last_name}`}
        expiaryDate={dayjs(
          userData?.results?.[0]?.cards[0]?.expiry_date
        ).format("MM/YY")}
        firstFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
          0,
          4
        )}
        secondFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
          4,
          -8
        )}
        thirdFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
          -8,
          -4
        )}
        fourthFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(-4)}
      />
      {userData?.results?.[0]?.cards[0]?.expiry_date &&
        dayjs().isAfter(
          dayjs(userData?.results?.[0]?.cards[0]?.expiry_date)
        ) && (
          <button
            className={`${styles.renewBtn} Paragraph16`}
            onClick={handleRenewCard}
            // disabled={isRenewCardLoading}
          >
            Renew
          </button>
        )}
    </div>
  );
}

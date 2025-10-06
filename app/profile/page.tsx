import { getCustomers } from "@/actions/Customers/service";
import CustomCridetCard from "@/components/molecules/Profile/CustomCridetCard";
import styles from "./styles.module.css";
import dayjs from "dayjs";

export default async function Page() {
  const userData = await getCustomers({ page_size: 1 });

  const handleRenewCard = async () => {
    // Implement renew card logic here
    console.log("Renew card clicked");
  };

  return (
    <div>
      <div className={styles.cardContainer}>
        {/* <CustomCridetCard
          letterType={
            userData?.results?.[0]?.cards[0]?.membership?.letters_type
          }
          bgColor={userData?.results?.[0]?.cards[0]?.membership?.template_color}
          bgImage={userData?.results?.[0]?.cards[0]?.membership?.template_image}
          textColor1={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_1
          }
          textColor2={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_2
          }
          shadowColor={
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_color
          }
          shadowWidth={Number(
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_width
          )}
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
          fourthFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            -4
          )}
        /> */}
        {/* {userData?.results?.[0]?.cards[0]?.expiry_date &&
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
          )} */}
      </div>
    </div>
  );
}

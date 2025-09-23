import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { whenToRedeemData } from "@/constants/dummyData/homeData";

function When_To_Redeem() {
  return (
    <div className={style.container}>
      <div className={style.parent}>
        <Text color="goldRush2" variant="roboto25Semibold">
          {whenToRedeemData?.title}
        </Text>
        <Text
          color="blackPearl5"
          variant="roboto15Regular"
          className={style.text}
        >
          {whenToRedeemData?.contentOne}
        </Text>
        <Text
          color="blackPearl5"
          variant="roboto15Regular"
          className={style.text}
        >
          {whenToRedeemData?.contentTwo}
        </Text>
      </div>
    </div>
  );
}

export default When_To_Redeem;

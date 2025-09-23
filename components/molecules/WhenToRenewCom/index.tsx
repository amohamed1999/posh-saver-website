import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { WhenToRenew } from "@/constants/dummyData/homeData";
function WhenToRenewCom() {
  return (
    <div className={style.parent}>
      <div className={style.container}>
        <Text
          color="goldRush2"
          variant="roboto20SemiboldAlt"
          className={style.centerTitle}
        >
          {WhenToRenew?.title}
        </Text>
        <Text
          variant="roboto14Regular"
          color="blackPearl5"
          className={style.textParagraph}
        >
          <span className={style.strong}>
            1- Upon Reaching Your Maximum Spending Limit
          </span>{" "}
          {WhenToRenew?.descriptionsOne}
        </Text>
        <Text
          variant="roboto14Regular"
          color="blackPearl5"
          className={style.textParagraph}
        >
          <span className={style.strong}>2- Upon Expiry After One Year</span>{" "}
          {WhenToRenew?.descriptionsTwo}
        </Text>
        <div className={style.head}>
          <Text
            color="goldRush2"
            variant="roboto20SemiboldAlt"
            className={style.centerTitle}
          >
            {WhenToRenew?.titleTwo}
          </Text>
          <Text
            variant="roboto14Regular"
            color="blackPearl5"
            className={style.textParagraph}
          >
            {WhenToRenew?.content}
          </Text>
        </div>
      </div>
    </div>
  );
}

export default WhenToRenewCom;

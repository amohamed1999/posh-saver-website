import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { WhenToRenewData } from "@/constants/dummyData/homeData";
function WhenToRenew() {
  return (
    <div className={style.parent}>
      <div className={style.container}>
        <Text
          color="goldRush2"
          variant="roboto20SemiboldAlt"
          className={style.centerTitle}
        >
          {WhenToRenewData?.title}
        </Text>
        <Text
          variant="roboto14Regular"
          color="blackPearl5"
          className={style.textParagraph}
        >
          <span className={style.strong}>
            1- Upon Reaching Your Maximum Spending Limit
          </span>{" "}
          {WhenToRenewData?.descriptionsOne}
        </Text>
        <Text
          variant="roboto14Regular"
          color="blackPearl5"
          className={style.textParagraph}
        >
          <span className={style.strong}>2- Upon Expiry After One Year</span>{" "}
          {WhenToRenewData?.descriptionsTwo}
        </Text>
        <div className={style.head}>
          <Text
            color="goldRush2"
            variant="roboto20SemiboldAlt"
            className={style.centerTitle}
          >
            {WhenToRenewData?.titleTwo}
          </Text>
          <Text
            variant="roboto14Regular"
            color="blackPearl5"
            className={style.textParagraph}
          >
            {WhenToRenewData?.content}
          </Text>
        </div>
      </div>
    </div>
  );
}

export default WhenToRenew;

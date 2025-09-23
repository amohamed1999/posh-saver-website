import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { redemptionExampleData } from "@/constants/dummyData/homeData";

function Redemption_Example() {
  return (
    <div className={style.container}>
      <div className={style.parent}>
        <div className={style.content}>
          <Text
            color="goldRush2"
            variant="roboto23Semibold"
            className={style.self}
          >
            {redemptionExampleData?.title}
          </Text>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.descriptions}
          </Text>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.descriptions2}
          </Text>
        </div>

        <div className={`${style.content} ${style.space}`}>
          <div className={style.head}>
            <Text color="blackPearl5" variant="roboto14Semibold">
              {redemptionExampleData?.head}
            </Text>
            <Text color="blackPearl5" variant="roboto14Regular">
              {redemptionExampleData?.content1}
            </Text>
          </div>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.content2}
          </Text>
          <Text
            color="blackPearl5"
            variant="roboto14Regular"
            className={style.indent}
          >
            {redemptionExampleData?.content3}
          </Text>
          <Text
            color="blackPearl5"
            variant="roboto14Regular"
            className={style.indent}
          >
            {redemptionExampleData?.content4}
          </Text>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.content5}
          </Text>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.content6}
          </Text>
          <Text color="blackPearl5" variant="roboto14Regular">
            {redemptionExampleData?.content7}
          </Text>
        </div>
      </div>
    </div>
  );
}

export default Redemption_Example;

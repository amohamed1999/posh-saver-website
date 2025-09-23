import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { earningExampleData } from "@/constants/dummyData/homeData";

function RedemptionExample() {
  return (
    <div className={style.container}>
      <div className={style.parent}>
        <div className={style.content}>
          <Text
            color="goldRush2"
            variant="roboto23Semibold"
            className={style.title}
          >
            {earningExampleData?.title}
          </Text>
          <Text
            color="blackPearl5"
            variant="roboto14Regular"
            className={style.contentText}
          >
            {earningExampleData?.description}
          </Text>

          <div className={style.head}>
            <Text color="blackPearl5" variant="roboto14Semibold">
              {earningExampleData?.head}
            </Text>
          </div>
          {earningExampleData?.content?.map((item, index) => (
            <Text
              key={index}
              color="blackPearl5"
              variant="roboto14Regular"
              className={style.contentText}
            >
              {item}
            </Text>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RedemptionExample;

import style from "./howToRenew.module.css";
import Text from "@/components/atoms/Text";
import { HowToRenewData } from "@/constants/dummyData/homeData";

function HowToRenew() {
  return (
    <div className={style.parent}>
      <h2 className={style.head}>
        <Text color="goldRush2" varinet="roboto23Semibold">
          {HowToRenewData?.title}
        </Text>
      </h2>
      <div className={style.desc}>
      <Text color="blackPearl5" varinet="roboto14Regular">
        {HowToRenewData?.desc}
      </Text>
      </div>

      <div className={style.cards}>
        {HowToRenewData?.content?.map((item) => {
          return (
            <div className={style.card} key={item.id}>
              <h3 className={style.header}>
                <Text varinet="roboto20Semibold" color="blackPearl5">
                  {item.head}
                </Text>
              </h3>
              <div className={style.content}>
                <Text varinet="roboto14Regular" color="mediumGray">
                  {item.descriptoins1}
                </Text>
                <Text varinet="roboto14Regular" color="mediumGray">
                  {item.descriptoins2}
                </Text>
                <Text varinet="roboto14Regular" color="mediumGray">
                  {item.descriptoins3}
                </Text>
                <Text varinet="roboto14Regular" color="mediumGray">
                  {item.descriptoins4}
                </Text>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HowToRenew;

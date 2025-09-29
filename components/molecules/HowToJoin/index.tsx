import { howJoinData } from "@/constants/dummyData/homeData";
import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";

function HowToJoin() {
  return (
    <div className={style.howToJoin}>
      <div className={style.container}>
        <Text variant="roboto25Semibold" color="goldRush2">
          {howJoinData?.title}
        </Text>

        <div className={style.description}>
          <Text color="blackPearl5" variant="roboto15Regular">
            {howJoinData?.description}
          </Text>
        </div>

        <div className={style.steps}>
          <div className={style.step}>
            <div className={style.iconContainer}>
              <div className={style.arrow} />
              <Icon name="howToBecome1" size={130} className={style.icon} />
            </div>
            <div className={style.descc}>
              <Text
                variant="robotoslab16Regular"
                color="blackPearl5"
                className={style.text}
              >
                {howJoinData?.contentOne}
              </Text>
            </div>
          </div>

          <div className={style.step}>
            <div className={style.iconContainer}>
              <div className={style.arrow} />
              <Icon name="howToBecome2" size={130} className={style.icon} />
            </div>
            <div className={style.descc}>
              <Text
                variant="robotoslab16Regular"
                color="blackPearl5"
                className={style.text}
              >
                {howJoinData?.contentTwo}
              </Text>
            </div>
          </div>

          <div className={style.step}>
            <div className={style.iconContainer}>
              <Icon name="howToBecome3" size={130} className={style.icon} />
            </div>
            <div className={style.descc}>
              <Text
                variant="robotoslab16Regular"
                color="blackPearl5"
                className={style.text}
              >
                {howJoinData?.contentThree}
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowToJoin;

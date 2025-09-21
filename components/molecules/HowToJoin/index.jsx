import { howJoinData } from "@/constants/dummyData/homeData";
import style from "./howJoin.module.css";
import Text from "@/components/atoms/Text";
function HowToJoin() {
  return (
   <div className={style.howToJoin}>
     <div className={style.container}>
      <Text variant="roboto25Semibold" color="goldRush2">
        {howJoinData?.title}
      </Text>

      <div className={style.description}>
        <Text color="blackPearl5">
          {howJoinData?.description}
        </Text>
      </div>

      <div className={style.parent}>
        <div className={style.step}>
          <span className={style.label}>
            <Text color="blackPearl5">Step 1</Text>
          </span>
          <div className={style.circle}>x</div>
        </div>

        <div className={style.arrow} />

        <div className={style.step}>
          <span className={style.label}>
            <Text color="blackPearl5">Step 2</Text>
          </span>
          <div className={style.circle}>x</div>
        </div>

        <div className={style.arrow} />

        <div className={style.step}>
          <span className={style.label}>
            <Text color="blackPearl5" >Step 3</Text>
          </span>
          <div className={style.circle}>x</div>
        </div>
      </div>

      <div className={style.parentContent}>
      <Text variant="roboto16Regular" color="blackPearl5" className={style.width}>{howJoinData?.contentOne}</Text>
      <Text variant="roboto16Regular" color="blackPearl5" className={style.width}>{howJoinData?.contentTwo}</Text>
      <Text variant="roboto16Regular" color="blackPearl5" className={style.width}>{howJoinData?.contentThree}</Text>
      </div>
    </div>
   </div>
  );
}

export default HowToJoin;
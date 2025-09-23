import style from "./style.module.css";
import Text from "@/components/atoms/Text";
import { ReceiptsNotAcceptedData } from "@/constants/dummyData/homeData";

function ReceiptsNotAccepted() {
  return (
    <div className={style.container}>
      <div className={style.parent}>
        <div className={style.content}>
          <Text
            color="goldRush2"
            variant="roboto23Semibold"
            className={style.title}
          >
            {ReceiptsNotAcceptedData?.title}
          </Text>
          {ReceiptsNotAcceptedData?.content?.map((item, index) => (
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

export default ReceiptsNotAccepted;

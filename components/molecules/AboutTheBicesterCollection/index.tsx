import style from "./style.module.css"
import Text from "@/components/atoms/Text";
import { VillagesContent } from "@/constants/dummyData/AboutTheBicesterCollection";
import { VillData } from "@/constants/dummyData/AboutTheBicesterCollection";
import Link from "next/link";

function AboutTheBicesterCollectin() {
  return (
    <div className={style.container}>
      <div className={style.parent}>
        <div className={style.header}>
          <Text color="goldRush2" variant="roboto20Semibold">
            {VillagesContent?.header}
          </Text>
        </div>

        <div className={style.content}>
          <Text color="mediumGray" variant="roboto14Semibold">
            {VillagesContent?.headerTwo}
          </Text>
          <Text
            color="mediumGray"
            variant="roboto14Regular"
            className={style.text}
          >
            {VillagesContent?.descraption}
          </Text>

          <Text
            color="mediumGray"
            variant="roboto14Regular"
            className={style.text}
          >
            {VillagesContent?.descrapionTwo}
            <Link href="https://www.thebicestercollection.com/ru/destinations">
            
              <Text
                variant="roboto14Regular"
                color="goldRush2"
                className={style.effect}
              >
               
                {VillagesContent?.link}
              </Text>
            </Link>
          </Text>

          <Text
            color="mediumGray"
            variant="roboto14Semibold"
            className={`${style.underline} ${style.space}`}
          >
            {VillagesContent?.about}
          </Text>

          {VillData?.map((village, index) => (
            <div key={index}>
              <Text
                color="mediumGray"
                variant="roboto14Semibold"
                className={`${style.space} ${style.block}`}
              >
                {village.title}
              </Text>

              <Text
                color="mediumGray"
                variant="roboto14Regular"
                className={style.text}
              >
                {village.description?.map((part, i) =>
                  part.type === "link" && part.url ? (
                    <Link key={i} href={part.url} rel="noopener noreferrer">
                      <Text
                        variant="roboto14Regular"
                        color="goldRush2"
                        className={style.effect}
                      >
                        {part.value}
                      </Text>
                    </Link>
                  ) : (
                    <Text color="mediumGray" variant="roboto14Regular" key={i}>
                      {part.value}
                    </Text>
                  )
                )}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AboutTheBicesterCollectin
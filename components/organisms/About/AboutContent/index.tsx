import { aboutContent } from "@/constants/dummyData/homeData";
import style from "./styles.module.css";
import imageAbout from "@/public/assets/images/WhatsApp-Image.jpeg";
import Text from "@/components/atoms/Text";

function AboutContent() {
  return (
    <div className={style.container}>
      <div
        className={style.imageWoman}
        style={{ backgroundImage: `url(${imageAbout.src})` }}
      />
      <div className={style.aboutContent}>
        {aboutContent?.map((item) => {
          return (
            <Text
              variant="roboto14Regular"
              color="Beige"
              key={item.id}
              className={style.paragraph}
            >
              {item.content}
            </Text>
          );
        })}
      </div>
    </div>
  );
}

export default AboutContent;

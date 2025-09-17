import { aboutContent } from "@/constants/dummyData/homeData"
import style from "./aboutContent.module.css"
import imageAbout from "@/public/assets/images/WhatsApp-Image.jpeg"
import ImageAtom from "@/components/atoms/ImageAtom"
import Text from "@/components/atoms/Text"
function AboutContent() {
  return (
     <div className={style.imgwrapper}>
    <div className={style.show}>
        <ImageAtom className={style.imageWoman} src={imageAbout} alt="WhatsApp" width={700} />
    </div>
   <div className={style.aboutContent}>
     {aboutContent?.map((item)=>{
        return(
            <Text
            variant="roboto14Regular"
            color="Beige"
            key={item.id}
            className={style.paragraph}
            >
            {item.content}
            </Text>
        )
    })}
   </div>
    </div>
  )
}

export default AboutContent
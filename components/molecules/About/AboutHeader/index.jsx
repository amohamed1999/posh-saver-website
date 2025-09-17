import Text from "../../../atoms/Text"
import ImageAtom from "../../../atoms/ImageAtom"
import about from "../../../../public/assets/icons/about.svg"
import style from "./aboutHeader.module.css"
function AboutHeader() {
  return (
   <div className={style.about}>
        <Text
        color="goldRush3"
        variant="roboto42Regular"
        className={style.title}
        >
         About
        </Text>
       <ImageAtom className={style.imgAbout} src={about} alt="aboutIcon"/>
    </div>
  )
}

export default AboutHeader
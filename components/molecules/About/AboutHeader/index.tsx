import Text from "../../../atoms/Text";
import about from "../../../../public/assets/icons/about.svg";
import style from "./styles.module.css";
import texture from "../../../../public/assets/images/texture-metal-cota-copy.jpg";
import Image from "next/image";

function AboutHeader() {
  return (
    <div
      className={style.about}
      style={{ backgroundImage: `url(${texture.src})` }}
    >
      <Text color="goldRush3" variant="roboto42Regular" className={style.title}>
        About
      </Text>
      <Image
        className={style.imgAbout}
        src={about}
        alt="aboutIcon"
        width={2266}
        height={150}
        objectFit="contain"
      />
    </div>
  );
}

export default AboutHeader;

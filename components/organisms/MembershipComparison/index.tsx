import Text from "@/components/atoms/Text";
import Image from "next/image";
import style from "./style.module.css";

function MembershipComparisonOrganism() {
  return (
    <div className={style.container}>
      <div className={style.text}>
        <Text variant="helvetica30Regular" color="goldRush2">
          Membership Comparison
        </Text>
      </div>
      <div className={style.image}>
        <Image
          src="/assets/images/Membership-scaled.png"
          alt="Banner"
          fill
          style={{ objectFit: "contain" }}
        />
      </div>
    </div>
  );
}

export default MembershipComparisonOrganism;

import { Fragment } from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import { IbrandProps } from "../types";

function Brnads({ title, brand }: IbrandProps) {
  return (
    <div className={styles.container}>
      <Text variant="roboto20Semibold" color="black4">
        {title}
      </Text>
      <div className={styles.contentTable}>
        {brand.map((el, index) => (
          <div key={index}>
            <Text variant="opensans14Regular" color="black4">
              {el.map((e) => (
                <Fragment key={e}>
                  <span>{e}</span> <br />
                </Fragment>
              ))}
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Brnads;

import Video from "@/components/molecules/WhereToEarnCredit/VideoComponent";
import React from "react";
import styles from "./styles.module.css";
import Content from "@/components/molecules/WhereToEarnCredit/Content";
import Brands from "@/components/molecules/WhereToEarnCredit/Brands";
import { brands } from "@/constants/dummyData/WhereToEarnCredit";
function Page() {
  return (
    <div className={styles.container}>
      <Video />
      <Content />
      <div className={styles.Brandcontainer}>
        {brands?.map((e, index) => (
          <Brands key={index + 1} title={e.title} brand={e.brand} />
        ))}
      </div>
    </div>
  );
}

export default Page;

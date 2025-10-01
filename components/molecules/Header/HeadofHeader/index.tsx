import styles from "./styles.module.css";
import ModalContainer from "@/components/atoms/ModalContainer";
import React from "react";
import { headofHeader } from "../types";
import Text from "@/components/atoms/Text";
import Image from "next/image";
import FormInfo from "../../FormInfo";
import LoginModal from "../../LoginModal";

function HeadofHeader() {
  const HeadofHeader: headofHeader[] = [
    {
      id: "Login",
      label: "Log in",
      href: "/membership-types",
      icon: "/assets/icons/Login.svg",
      show: true,
      myComponent: (
        <LoginModal id="Login" isVisible={true} setIsVisible={() => {}} />
      ),
    },
    {
      id: "FormInfo",
      label: "Join Now",
      href: "/membership-types",
      icon: "/assets/icons/join-now-icon.svg",
      show: true,
      myComponent: <FormInfo id="FormInfo" />,
    },
  ];
  return (
    <>
      <div className={styles.head}>
        {HeadofHeader.map((navItem) =>
          navItem.show ? (
            <div key={navItem.id}>
              <button
                popoverTarget={navItem.id}
                popoverTargetAction="show"
                className={styles.navigationItem}
              >
                <Image
                  src={navItem.icon}
                  alt={navItem.label}
                  width={16}
                  height={16}
                  className={styles.navigationSvg}
                />
                <Text
                  variant="opensans14Regular"
                  color="black4"
                  className={styles.navigationText}
                >
                  {navItem.label}
                </Text>
              </button>
              <ModalContainer
                id={navItem.id}
                showCloseButton={false}
                className={styles.modelContainer}
              >
                <div className={styles.modal}>{navItem.myComponent}</div>
              </ModalContainer>
            </div>
          ) : (
            <button key={navItem.id} className={styles.navigationItem}>
              <Image
                src={navItem.icon}
                alt={navItem.label}
                width={16}
                height={16}
                className={styles.navigationSvg}
              />
              <Text
                variant="opensans14Regular"
                color="black4"
                className={styles.navigationText}
              >
                {navItem.label}
              </Text>
            </button>
          )
        )}
      </div>
    </>
  );
}

export default HeadofHeader;

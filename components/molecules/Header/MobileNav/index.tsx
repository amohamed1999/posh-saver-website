import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
import ModalContainer from "@/components/atoms/ModalContainer";
import { defaultNavigationItems } from "..";
import NavLink from "@/components/atoms/NavLink";
import { Collapse } from "antd";
import { Fragment } from "react";

export default function MobileNav() {
  return (
    <div className={styles.mobileNavContainer}>
      <button
        popoverTarget="mobileMenu"
        popoverTargetAction="show"
        className={styles.mobileMenuOpenBtn}
      >
        <Text
          variant="opensans12Regular"
          color="goldRush2"
          className={styles.mobileMenuBtnText}
        >
          <Icon name="menu" size={12} /> Menu
        </Text>
      </button>
      <ModalContainer id="mobileMenu">
        <div className={styles.navLinksContainer}>
          {defaultNavigationItems.map((navItem) => (
            <Fragment key={navItem.id}>
              {navItem.items ? (
                <Collapse
                  ghost
                  expandIcon={(props) => {
                    return props.isActive ? <span>-</span> : <span>+</span>;
                  }}
                  expandIconPosition="end"
                  items={[
                    {
                      key: navItem.id,
                      label: navItem.label,
                      children: (
                        <div className={styles.navLinksContainer}>
                          {navItem.items?.map((item: any) => item?.label)}
                        </div>
                      ),
                    },
                  ]}
                />
              ) : (
                <NavLink
                  href={navItem.href}
                  label={navItem.label}
                  className={styles.navLink}
                  textClassName={styles.navLinkText}
                  popoverTarget={"mobileMenu"}
                  popoverTargetAction="hide"
                />
              )}
            </Fragment>
          ))}
        </div>
      </ModalContainer>
    </div>
  );
}

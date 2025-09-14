import Text from "@/components/atoms/Text";
import styles from "./styles.module.css";
import Icon from "@/components/atoms/Icon";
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
      <div id="mobileMenu" popover="auto" className={styles.mobileMenu}>
        <div className={styles.mobileMenuContent}>
          <button
            popoverTarget="mobileMenu"
            popoverTargetAction="hide"
            className={styles.mobileMenuCloseBtn}
          >
            <Icon name="close" size={30} />
          </button>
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
                    href={navItem.href || "#"}
                    label={navItem.label}
                    className={styles.navLink}
                    textClassName={styles.navLinkText}
                  />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

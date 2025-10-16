import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";

function Content() {
  return (
    <div
      data-id="c71f9a5"
      data-element_type="widget"
      data-settings='{"htmega_fe":"no"}'
      data-widget_type="text-editor.default"
      className={styles.container}
    >
      <Text variant="opensans14Regular" color="black4">
        <strong>Shopping Worldwide with Posh Saver</strong>
        <br />
        You’re free to shop anywhere in the world — simply ensure the brands you
        choose fall within the categories covered by your membership tier. For
        full details, please refer to the Membership Comparison Table.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        Important Note on Brand Categories
        <br />
        The brand examples provided are illustrative only. They represent
        broader categories, and you may shop at similar brands within each
        category — even if the specific brand name isn’t listed.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        <span style={{ textDecoration: "underline" }}>
          <strong>Example:</strong>
        </span>
      </Text>
      <Text variant="opensans14Regular" color="black4">
        The Luxury Brands category includes names like Chanel, Dior, and Prada.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        The High Street Brands category includes Zara, Mango, and Desigual.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        If you discover a brand you love while shopping in any city, simply
        compare it to the examples shown and determine which category it best
        aligns with.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        <span style={{ textDecoration: "underline" }}>
          <strong>For instance:</strong>
        </span>
      </Text>
      <Text variant="opensans14Regular" color="black4">
        Gucci would fall under the Luxury Brands category.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        Bershka would be considered a High Street Brand.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        <span style={{ textDecoration: "underline" }}>
          <strong>This means:</strong>
        </span>
      </Text>
      <Text variant="opensans14Regular" color="black4">
        Blue, Silver, Gold, Platinum, and Black members can shop at Bershka,
        since High Street is covered by all tiers.
      </Text>
      <Text variant="opensans14Regular" color="black4">
        Gucci is covered only by Gold, Platinum, and Black memberships.
      </Text>{" "}
    </div>
  );
}

export default Content;

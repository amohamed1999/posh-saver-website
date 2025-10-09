import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import styles from "./styles.module.css";
import dayjs from "dayjs";
import Link from "next/link";
import { getCustomers } from "@/actions/Customers";

export default async function MyWallet() {
  const userData = await getCustomers({ page_size: 1 });

  return (
    <div className={styles.WalletBG}>
      {/* Wallet Balance */}
      <div className={styles.walletBalanceContainer}>
        <Text variant="roboto25Semibold" color="white">
          Wallet Balance
        </Text>

        <table className={styles.balanceTable}>
          <tr>
            <th>Status</th>
            <th>
              <div className={styles.greenText}>
                <div className={styles.greenCircle} />
                Active
              </div>
            </th>
            <th>
              <div className={styles.redText}>
                <div className={styles.redCircle} />
                Inactive
              </div>
            </th>
          </tr>
          {Object.keys(
            userData?.results?.[0]?.wallet_currencies_active ?? {}
          ).map((currency) => (
            <tr key={currency}>
              <td>{currency.toUpperCase()}</td>
              <td>
                {userData?.results?.[0]?.wallet_currencies_active?.[currency] ??
                  0}
              </td>

              <td>
                {userData?.results?.[0]?.wallet_currencies_inactive?.[
                  currency
                ] ?? 0}
              </td>
            </tr>
          ))}
        </table>
      </div>
      {/* Active Balance */}
      <details name="activeBalance" className={styles.collapseContainer}>
        <summary className={`${styles.rowContainer} ${styles.cursorPointer}`}>
          <div className={styles.dataContainer}>
            <Text variant="roboto25Semibold" color="white">
              Active balance
            </Text>
          </div>
          <div className={styles.editIconContainer}>
            <Icon name="angleDownGold" size={24} />
          </div>
        </summary>
        <div className={styles.activeBalance_TableContainer}>
          <table>
            <tr>
              <th>
                <div className={styles.tableHeader}>
                  <div className={styles.greenCircle} />
                  Wallet Amount
                </div>
              </th>
              <th>Type</th>
            </tr>
            {Object.keys(userData?.results?.[0]?.wallet_types_active ?? {}).map(
              (data) => (
                <tr key={data}>
                  <td>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "GBP",
                    }).format(
                      userData?.results?.[0]?.wallet_types_active?.[data] ?? 0
                    )}
                  </td>
                  <td>
                    {data
                      ?.split("_")
                      ?.map(
                        (item) =>
                          item[0]?.toUpperCase() + item.slice(1, item.length)
                      )
                      ?.join(" ")}
                  </td>
                </tr>
              )
            )}
          </table>
        </div>
      </details>

      {/* Inactive Balance */}
      <details name="inActiveBalance" className={styles.collapseContainer}>
        <summary className={`${styles.rowContainer} ${styles.cursorPointer}`}>
          <div className={styles.dataContainer}>
            <Text variant="roboto25Semibold" color="white">
              Inactive balance
            </Text>
          </div>
          <div className={styles.editIconContainer}>
            <Icon name="angleDownGold" size={24} />
          </div>
        </summary>
        <div
          className={`${styles.activeBalance_TableContainer} ${styles.inActiveBalance}`}
        >
          <table>
            <tr>
              <th>
                <div className={styles.tableHeader}>
                  <div className={styles.redCircle} />
                  Wallet Amount
                </div>
              </th>
              <th>Type</th>
            </tr>
            {Object.keys(
              userData?.results?.[0]?.wallet_types_inactive ?? {}
            ).map((value) => (
              <tr key={value}>
                <td>
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "GBP",
                  }).format(
                    userData?.results?.[0]?.wallet_types_inactive?.[value] ?? 0
                  )}
                </td>
                <td>
                  {value
                    ?.split("_")
                    ?.map(
                      (item) =>
                        item[0]?.toUpperCase() + item.slice(1, item.length)
                    )
                    ?.join(" ")}
                </td>
              </tr>
            ))}
          </table>
        </div>
      </details>

      {/* Transactions */}

      <div className={styles.transactionsContainer}>
        <Text variant="roboto25Semibold" color="white">
          Transactions
        </Text>

        <table>
          <tr>
            <th>Quotation ID</th>
            <th>Date</th>
            <th>Service</th>
            <th>Type</th>
            <th>Amount Used</th>
            <th>Amount Remaining</th>
            <th>Status</th>
          </tr>
          {userData?.results?.[0].wallet_history?.map((history, index) => (
            <tr key={String(history.general_quotation_id) + String(index)}>
              <td>
                <Link
                  className="Gold"
                  href={`quotations/${history.general_quotation_numeric_id}`}
                >
                  {history.general_quotation_id}
                </Link>
              </td>
              <td>
                {history.date ? dayjs(history.date).format("DD/MM/YYYY") : "-"}
              </td>
              <td> {history.service} </td>
              <td>
                {" "}
                {history.amount_type_name
                  ?.split("_")
                  ?.map(
                    (item: string) =>
                      item[0]?.toUpperCase() + item.slice(1, item.length)
                  )
                  ?.join(" ")}{" "}
              </td>
              <td>
                {history.amount_used} {history.curency}{" "}
              </td>
              <td>
                {history.amount_remaining} {history.curency}{" "}
              </td>
              <td>
                <div
                  className={
                    history.is_active ? styles.greenText : styles.redText
                  }
                >
                  <div
                    className={
                      history.is_active ? styles.greenCircle : styles.redCircle
                    }
                  />

                  {history.is_active ? "Active" : "Inactive"}
                </div>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
}

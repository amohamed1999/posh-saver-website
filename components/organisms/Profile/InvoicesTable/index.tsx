import Link from "next/link";
import styles from "./styles.module.css";
import dayjs from "dayjs";
import Text from "@/components/atoms/Text";
import Pagination from "@/components/molecules/General/Pagination";
import { Invoice } from "@/actions/Invoices/types";
import { PaginatedResponse } from "@/actions/general";
import UploadInvoiceModal from "@/components/atoms/UploadInvoiceModal";
import { getCurrencies } from "@/actions/Currency";
import { Currencies } from "@/actions/Currency/types";

interface InvoicesTableProps {
  invoices: PaginatedResponse<Invoice>;
  page: number;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "var(--color-grasshopper)";
    case "rejected":
      return "var(--color-red)";
    case "pending":
      return "var(--color-gold-rush-2)";
    default:
      return "var(--color-white)";
  }
};

export default async function InvoicesTable({
  invoices,
  page,
}: InvoicesTableProps) {
  const currencies = await getCurrencies();
  const currenciesArray = Object.keys(currencies) as (keyof Currencies)[];

  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <Text color="white" variant="roboto23Semibold">
          Invoices History
        </Text>
        <button className={styles.uploadBtn} popoverTarget="uploadInvoice">
          <Text variant="roboto16Regular" color="black2">
            Upload Invoice
          </Text>
        </button>
      </div>

      <UploadInvoiceModal currencies={currenciesArray} />
      {invoices?.results.length ? (
        <div className={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices?.results.map((invoice) => (
                <tr key={invoice.id}>
                  <td>
                    <Link href={`/profile/invoices/${invoice.id}`}>
                      {invoice.amount} {invoice.currency?.toUpperCase()}
                    </Link>
                  </td>
                  <td>{dayjs(invoice.created_at).format("DD/MM/YYYY")}</td>
                  <td>
                    <span
                      className={styles.statusBadge}
                      style={{ color: getStatusColor(invoice.status) }}
                    >
                      {invoice.status.charAt(0).toUpperCase() +
                        invoice.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Text color="white" variant="roboto16Regular">
          No Data Found
        </Text>
      )}
      {invoices?.results.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={invoices?.pages_number ?? 0}
          hrefTemplate={(page) => `/profile/invoices/?page=${page}`}
        />
      )}
    </div>
  );
}

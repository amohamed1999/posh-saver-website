import Link from "next/link";
import styles from "./styles.module.css";
import dayjs from "dayjs";
import Text from "@/components/atoms/Text";
import Pagination from "../../General/Pagination";
import { GeneralQuotationGetReq } from "@/actions/Quotation/types";
import { PaginatedResponse } from "@/actions/general";

async function QuotationOrConfirmationTable({
  quotations,
  isConfirmation,
  page,
}: {
  isConfirmation?: boolean;
  quotations: PaginatedResponse<GeneralQuotationGetReq>;
  page: number;
}) {
  return (
    <div className={styles.main}>
      <Text color="white" variant="roboto23Semibold">
        {isConfirmation ? "Confirmations" : "Quotations"}
      </Text>
      {quotations?.results.length ? (
        <div className={styles.tableContainer}>
          <table>
            <tr>
              <th>{isConfirmation ? "Confirmation" : "Quotation"} ID</th>
              <th>Date</th>
              <th>Service</th>
            </tr>
            {quotations?.results.map((data, index) => {
              const quotationTypes = [
                data.accomodation_quotations.length > 0
                  ? "Accommodation"
                  : undefined,
                data.flight_quotations.length > 0 ? "Flight" : undefined,
                data.quotations.length > 0 ? "General" : undefined,
              ].filter((filter) => typeof filter !== "undefined");
              return (
                <tr key={index}>
                  <td>
                    <Link
                      href={`$?`}
                      // href={`${currentPath}?${searchParams.toString()}&${isConfirmation ? "c" : "q"}id=${data.id}`}
                    >
                      {data.quotation_id}
                    </Link>
                  </td>
                  <td>{dayjs(data.created_on).format("DD/MM/YYYY")}</td>
                  <td>{String(quotationTypes)}</td>
                </tr>
              );
            })}
          </table>
        </div>
      ) : (
        <Text color="black" variant="roboto16Regular">
          No Data Found
        </Text>
      )}
      {quotations?.results.length && (
        <Pagination
          currentPage={page}
          totalPages={quotations?.pages_number ?? 0}
          hrefTemplate={(page) =>
            `/profile/${isConfirmation ? "confirmations" : "quotations"}/?page=${page}`
          }
        />
      )}
    </div>
  );
}

export default QuotationOrConfirmationTable;

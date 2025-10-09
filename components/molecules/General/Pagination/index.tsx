import Link from "next/link";
import styles from "./styles.module.css"; // Adjust styles path

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  hrefTemplate: (page: number) => string; // Function to generate the href
}

export default function Pagination({
  currentPage,
  totalPages,
  hrefTemplate,
}: PaginationProps) {
  const maxVisiblePages = 5;
  const halfMaxPages = Math.floor(maxVisiblePages / 2);

  const startPage =
    currentPage <= halfMaxPages
      ? 1
      : Math.min(
          Math.max(currentPage - halfMaxPages, 1),
          totalPages - maxVisiblePages + 1
        );

  const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);

  return (
    <div className={styles.tableFooterBtnsContainer}>
      {Array.from({ length: totalPages }, (_, index) => {
        const pageNumber = index + 1;

        if (pageNumber >= startPage && pageNumber <= endPage) {
          return (
            <Link
              key={pageNumber}
              className={`${styles.tableFooterBtn} ${
                currentPage === pageNumber ? styles.tableFooterBtnActive : ""
              }`}
              href={hrefTemplate(pageNumber)} // Dynamic href
            >
              <span className="Paragraph200Light">{pageNumber}</span>
            </Link>
          );
        }

        if (
          (pageNumber === startPage - 1 && pageNumber !== 1) ||
          (pageNumber === endPage + 1 && pageNumber !== totalPages)
        ) {
          return (
            <span key={pageNumber} className="Paragraph200Light">
              ...
            </span>
          );
        }

        if (pageNumber === 1 || pageNumber === totalPages) {
          return (
            <Link
              key={pageNumber}
              className={`${styles.tableFooterBtn} ${
                currentPage === pageNumber ? styles.tableFooterBtnActive : ""
              }`}
              href={hrefTemplate(pageNumber)} // Dynamic href
            >
              <span className="Paragraph200Light">{pageNumber}</span>
            </Link>
          );
        }

        return null;
      })}
    </div>
  );
}

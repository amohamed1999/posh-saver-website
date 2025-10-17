import { PaginatedResponse } from "@/actions/general";
import { getInvoices } from "@/actions/Invoices";
import { Invoice } from "@/actions/Invoices/types";
import InvoicesTable from "@/components/organisms/Profile/InvoicesTable";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; status?: string; search?: string }>;
}) {
  const params = await searchParams;
  const page = params?.page;
  const status = params?.status as
    | "pending"
    | "approved"
    | "rejected"
    | undefined;
  const search = params?.search;

  const invoices = await getInvoices({
    page: Number(page ?? 1),
    status,
    search,
  });

  // Handle error response
  if ("success" in invoices && !invoices.success) {
    return (
      <div>
        <p style={{ color: "white" }}>
          Failed to load invoices. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <InvoicesTable
      invoices={invoices as unknown as PaginatedResponse<Invoice>}
      page={Number(page ?? 1)}
    />
  );
}

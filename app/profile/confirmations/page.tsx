import { getCustomers } from "@/actions/Customers";
import { getGeneralQuotations } from "@/actions/Quotation";
import QuotationOrConfirmationTable from "@/components/molecules/Profile/QuotationOrConfirmationTable";

export default async function Confirmations({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const page = (await searchParams)?.page;

  const userData = await getCustomers({ page_size: 1 });

  const quotations = await getGeneralQuotations({
    is_confirmed: true,
    page_size: 5,
    page,
    customer_id: String(userData?.results[0].id) || "",
  });

  return (
    <QuotationOrConfirmationTable
      quotations={quotations}
      isConfirmation
      page={Number(page ?? 1)}
    />
  );
}

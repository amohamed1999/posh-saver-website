import { getCustomers } from "@/actions/Customers";
import { getGeneralQuotations } from "@/actions/Quotation";
import QuotationOrConfirmationTable from "@/components/organisms/Profile/QuotationOrConfirmationTable";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const page = (await searchParams)?.page;

  const userData = await getCustomers({ page_size: 1 });

  const quotations = await getGeneralQuotations({
    is_confirmed: false,
    is_visible_in_website: true,
    page_size: 5,
    page,
    customer_id: String(userData?.results[0].id) || "",
  });

  return (
    <QuotationOrConfirmationTable
      quotations={quotations}
      page={Number(page ?? 1)}
    />
  );
}

import { getCompany } from "@/actions/Companies";
import { Company } from "@/actions/Companies/types";
import { getGeneralQuotation } from "@/actions/Quotation";
import QuotationOrConfirmationDetails from "@/components/organisms/Profile/QuotationOrConfirmationDetails";

type Params = Promise<{ quotationID: string }>;

export default async function Page({ params }: { params: Params }) {
  const { quotationID } = await params;
  const confirmation = await getGeneralQuotation(quotationID);
  let company: Company | undefined;
  try {
    company = await getCompany(confirmation.customer.company.toString());
  } catch {}

  return (
    <QuotationOrConfirmationDetails
      data={confirmation}
      company={company}
      id={Number(quotationID)}
    />
  );
}

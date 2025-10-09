import { getCompany } from "@/actions/Companies";
import { Company } from "@/actions/Companies/types";
import { getGeneralQuotation } from "@/actions/Quotation";
import QuotationOrConfirmationDetails from "@/components/molecules/Profile/QuotationOrConfirmationDetails";

export default async function Page({
  params,
}: {
  params: { confirmationID: string };
}) {
  const confirmation = await getGeneralQuotation(params.confirmationID);
  let company: Company | undefined;
  try {
    company = await getCompany(confirmation.customer.company.toString());
  } catch {}

  return (
    <QuotationOrConfirmationDetails
      data={confirmation}
      company={company}
      isConfirmation
      id={Number(params.confirmationID)}
    />
  );
}

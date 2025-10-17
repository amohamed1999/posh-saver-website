import { getInvoiceById } from "@/actions/Invoices";
import InvoiceDetails from "@/components/organisms/Profile/InvoiceDetails";
import { Invoice } from "@/actions/Invoices/types";

type Params = Promise<{ invoiceId: string }>;

export default async function Page({ params }: { params: Params }) {
  const { invoiceId } = await params;
  const invoice = await getInvoiceById(invoiceId);

  // Handle error response
  if ("success" in invoice && !invoice.success) {
    return (
      <div style={{ color: "white", padding: "20px" }}>
        <p>Failed to load invoice details. Please try again later.</p>
      </div>
    );
  }

  return <InvoiceDetails data={invoice as Invoice} />;
}

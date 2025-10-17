import { Currencies } from "@/actions/Currency/types";

export interface UploadInvoiceFormValues {
  amount: string;
  currency: keyof Currencies;
  invoice_attachments: File[];
}

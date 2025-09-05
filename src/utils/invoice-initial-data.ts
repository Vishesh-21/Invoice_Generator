import { InvoiceData } from "@/types/invoice-types";

export const initialInvoiceData: InvoiceData = {
  invoiceNumber: `INV-${new Date().getTime()}`,
  invoiceDate: new Date().toISOString().split("T")[0],
  fromName: "",
  fromEmail: "",
  clientName: "",
  clientEmail: "",
  items: [
    {
      id: "1",
      description: "",
      quantity: 1,
      rate: 0,
      amount: 0,
    },
  ],
  taxRate: 10,
  subtotal: 0,
  taxAmount: 0,
  total: 0,
};

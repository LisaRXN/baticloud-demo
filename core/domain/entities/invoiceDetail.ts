export interface InvoiceLineItem {
  id: string;
  invoiceId: string;
  lineNumber: number;
  productId: string;
  title: string;
  description: string;
  unitOfMeasure: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  taxRate?: number;
  taxType: "STANDARD" | "REDUCED" | "SUPER_REDUCED" | "EXEMPT";
  taxAmount?: number;
}

export interface InvoiceDetail {
  id: string;
  jobId: string;
  jobTitle: string;
  jobNumber: number;
  customerName: string;
  invoiceNumber: number;
  issueDate: string;
  dueDate: string;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  invoiceAddressStreet: string;
  invoiceAddressCity: string;
  invoiceAddressPostalCode: string;
  invoiceAddressCountry: string;
  subtotalAmount: number;
  taxAmount: number;
  totalAmount: number;
  remainingBalance: number,
  latePaymentPenaltyRate: number;
  earlyPaymentDiscountRate: number;
  createdAt: string;
  updatedAt: string;
  lineItems: InvoiceLineItem[];
}

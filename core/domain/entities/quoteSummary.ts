export interface QuoteSummary {
  id: string;
  customerId: string;
  customerName: string;
  quoteNumber: number;
  title: string;
  status: string;
  quoteDate: string;
  validUntil: string;
  totalAmount: number;
  convertedToJobId: string;
  createdAt: string;
}

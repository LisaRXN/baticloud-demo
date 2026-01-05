export interface LineItem {
  id: string;
  lineItemType: string;
  title: string;
  productId?: string; // UUID
  description: string; // ≥ 1 character
  quantity: number; // ≥ 0.001
  unitPrice: number;
  sortOrder?: number; // int32
  taxRate?: number;
  taxType: "STANDARD" | "REDUCED" | "SUPER_REDUCED" | "EXEMPT";
  taxAmount?: number;
}
export interface QuoteUpdateRequest {
  title: string;
  description: string;
  quoteDate: string; // format ISO: "2025-10-28"
  validUntil: string; // format ISO: "2025-11-30"
  status: string; // ex: "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED"
  notes: string;
  internalNotes: string;
  lineItems: LineItem[];
}

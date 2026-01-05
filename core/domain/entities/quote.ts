export interface LineItem {
  id?: string;
  lineItemType: string;
  title: string;
  productId?: string; // UUID
  description: string; 
  unitOfMeasure: string;
  quantity: number; // ≥ 0.001
  unitPrice: number;
  sortOrder?: number; 
  taxRate?: number;
  taxType: "STANDARD" | "REDUCED" | "SUPER_REDUCED" | "EXEMPT";
  taxAmount?: number;
}

export interface Quote {
  customerId: string; // UUID
  customerAddressId?: string; // UUID
  title: string;
  description?: string;
  quoteDate?: string; 
  validUntil?: string; 
  status: "sent" | "draft" | "approved" | "rejected";
  notes?: string;
  internalNotes?: string;
  subtotalAmount?: number;
  taxAmount?: number;
  totalAmount?: number;
  depositPercentage?: number;
  remainingBalance?: number;
  latePaymentPenaltyRate?: number;
  earlyPaymentDiscountRate?: number;
  lineItems?: LineItem[];
}

export interface TaxBreakdownEntry {
  taxRate: number; // taux de TVA (ex : 21)
  taxType: "STANDARD" | "REDUCED" | "SUPER_REDUCED" | "EXEMPT"; // type de TVA (ex : "standard", "reduit")
  subtotal: number; // montant HT correspondant à ce taux
  taxAmount: number; // montant de TVA calculé
}

export interface QuoteDetail {
  id: string;
  customerId: string;
  customerName: string;
  quoteNumber: number;
  title: string;
  description: string;
  status: "sent" | "draft" | "approved" | "rejected";
  quoteAddressStreet: string;
  quoteAddressCity: string;
  quoteAddressPostalCode: string;
  quoteAddressCountry: string;
  quoteDate: string;
  validUntil: string;
  subtotalAmount: number;
  taxAmount: number;
  totalAmount: number;
  depositPercentage?: number;
  paymentTerms?:
    | "DAYS_30"
    | "DAYS_30_END_OF_MONTH"
    | "ON_RECEIPT"
    | "CASH"
    | "CUSTOM";
  taxBreakdown?: TaxBreakdownEntry[];
  notes?: string;
  internalNotes?: string;
  convertedToJobId: string | null;
  createdAt: string;
  updatedAt: string;
  lineItems: LineItem[];
}

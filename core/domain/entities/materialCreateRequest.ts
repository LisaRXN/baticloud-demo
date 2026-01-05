export interface MaterialCreateRequest {
    productId?: string;
    title: string;
    description: string;
    quantity: number;
    unitOfMeasure?: string;
    unitCost?: number;
    unitPrice: number;
    usageDate?: string;
    usedByUserId?: string;
    sortOrder?: number;
    notes?: string;
  }
  
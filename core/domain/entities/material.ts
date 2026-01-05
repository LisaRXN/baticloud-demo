export interface Material {
    id: string;
    jobId: string;
    productId: string;
    productName: string;
    title: string;
    description: string;
    quantity: number;
    unitOfMeasure: string;
    unitCost?: number;
    unitPrice: number;
    totalCost: number;
    totalPrice: number;
    profitMargin: number;
    markupPercentage: number;
    usageDate: string; 
    usedByUserId: string;
    usedByUserName: string;
    sortOrder: number;
    notes: string;
    createdAt: string; 
    createdBy: string;
    createdByName: string;
    updatedAt: string; 
    updatedBy: string;
    updatedByName: string;
}
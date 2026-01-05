export interface Invoice {
    id: string;
    jobId: string;
    jobTitle: string;
    jobNumber: number;
    customerName: string;
    invoiceNumber: number;
    issueDate: string;      
    dueDate: string;        
    status: string;
    totalAmount: number;
    createdAt: string;     
  }
  
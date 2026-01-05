export interface Document {
    id: string;
    companyId: string;
    entityType: string;
    entityId: string;
    fileName: string;
    s3Key: string;
    fileSize: number;
    contentType: string;
    uploadedAt: string;   
    uploadedBy: string;
    updatedAt: string;    
    deleted: boolean;
  }
  
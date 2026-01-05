export interface Company {
    id: string;
    name: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string; 
    city: string;
    state: string;
    postalCode: string;
    country: string;
    taxId: string;
    tvaNumber: string;
    siret: string;
    website?: string;
    legalForm?: string;
    legalMentions?: string;
    isActive: boolean;
    createdAt: string;     
    updatedAt: string;     
    logoS3Key: string | null;
    logoFilename: string | null;
    logoContentType: string | null;
    logoFileSize: number | null;
    logoUploadedAt: string | null;
  }
  
import { Assignment } from "./assigment";
import { CustomerSummary } from "./customerSummary";

export interface JobAddress {
  id: string;
  addressType: string;
  addressLine1: string;
  addressLine2?: string; 
  city: string;
  state?: string; 
  postalCode: string;
  country: string;
  isDefault: boolean;
  createdAt: string; 
  updatedAt: string;
}

    
  export interface JobDetail {
    id: string;
    jobNumber: number;
    title: string;
    description: string;
    status: string; // DRAFT | SCHEDULED | IN_PROGRESS | COMPLETED
    customer: CustomerSummary;
    assignedUsers: Assignment[];
    startDate: string;
    endDate: string;
    startTime: string;
    endTime: string;
    scheduleLater: boolean;
    jobAddress: JobAddress;
    jobAddressStreet: string;
    jobAddressCity: string;
    jobAddressPostalCode: string;
    jobAddressCountry: string;
    notes: string;
    internalNotes: string;
    createdAt: string;
    createdByName: string;
  }
  
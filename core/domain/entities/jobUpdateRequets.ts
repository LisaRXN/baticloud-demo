export interface JobUpdateRequets {
  title: string;
  description: string;
  customerId: string;         
  status: "DRAFT" | "SCHEDULED" | "SEND" | "COMPLETED" | "CANCELLED"; 
  startDate: string;           
  endDate: string;             
  startTime: string;
  endTime: string;
  scheduleLater: boolean;
  jobAddressId: string;        
  jobAddressStreet: string;
  jobAddressCity: string;
  jobAddressPostalCode: string;
  jobAddressCountry: string;
  notes: string;
  internalNotes: string;
}

export interface Job {
  title: string;
  description?: string;
  customerId: string;
  assignedUserCount?: string[];
  startDate: string; 
  endDate?: string; 
  startTime?: string; 
  endTime?: string; 
  scheduleLater?: boolean;
  jobAddressId: string;
  jobAddressStreet: string;
  jobAddressCity: string;
  jobAddressPostalCode: string;
  jobAddressCountry: string;
  assignedUserIds?: string[];
  notes?: string;
  internalNotes?: string;
}

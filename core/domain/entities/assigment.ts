export interface Assignment {
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    assignedAt: string;    
    assignedByName?: string;
  }

export interface AssignmentList {
  userIds?: string[];
}
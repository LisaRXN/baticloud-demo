export interface Worklog {
    id: string;
    jobId: string;
    userId: string;
    userFirstName: string;
    userLastName: string;
    userEmail: string;
    workDate: string;       // YYYY-MM-DD
    hoursLogged: number;
    description: string;
    createdAt: string;      // ISO timestamp
    updatedAt: string;      // ISO timestamp
  }
  
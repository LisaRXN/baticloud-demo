import { JobDetail } from "@/core/domain/entities/jobDetail";
import { Assignment } from "@/core/domain/entities/assigment";
import { CustomerSummary } from "@/core/domain/entities/customerSummary";
import { usersMock } from "@/data/users.mock";
import { customersMock } from "@/data/customers.mock";

const now = new Date();

export const jobsMock: JobDetail[] = Array.from({ length: 10 }).map((_, i) => {

  const user = usersMock[i % usersMock.length];
  const customerDetail = customersMock[i % customersMock.length];

  const assignedUsers: Assignment[] = [
    {
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      assignedAt: now.toISOString(),
      assignedByName: "Admin",
    },
  ];

  const customer: CustomerSummary = {
    id: customerDetail.id || `customer-${i + 1}`,
    name: customerDetail.name || `Customer ${i + 1}`,
    primaryAddress: customerDetail.addresses[0].addressLine1 || `${100 + i} Main St`,
    email: customerDetail.email || `customer${i + 1}@example.com`,
    phone: customerDetail.phone || `+12345678${i + 1}`,
    createdAt: now.toISOString(),
  };

  return {
    id: `job-${i + 1}`,
    jobNumber: 1000 + i,
    title: `Job Title ${i + 1}`,
    description: `Description for job ${i + 1}`,
    status: ["DRAFT", "SCHEDULED", "IN_PROGRESS", "COMPLETED"][i % 4],
    customer,
    assignedUsers,
    startDate: now.toISOString().split("T")[0],
    endDate: now.toISOString().split("T")[0],
    startTime: "09:00",
    endTime: "17:00",
    scheduleLater: false,
    jobAddress: {
      id: customerDetail.addresses[0].id || `address-${i + 1}`,
      addressType: customerDetail.addresses[0].addressType || "WORK",
      addressLine1: customerDetail.addresses[0].addressLine1 || `${100 + i} Main St`,
      city: customerDetail.addresses[0].city || "Cityville",
      postalCode: customerDetail.addresses[0].postalCode || `1234${i}`,
      country: customerDetail.addresses[0].country || "Countryland",
      isDefault: true,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    jobAddressStreet: `${100 + i} Main St`,
    jobAddressCity: customerDetail.addresses[0].addressLine1 || "Cityville",
    jobAddressPostalCode: customerDetail.addresses[0].postalCode || `1234${i}`,
    jobAddressCountry: customerDetail.addresses[0].country  || "Countryland",
    notes: `Notes for job ${i + 1}`,
    internalNotes: `Internal notes for job ${i + 1}`,
    createdAt: now.toISOString(),
    createdByName: "Admin",
  };
});


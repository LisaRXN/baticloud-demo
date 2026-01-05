import { CustomerSummary } from "../domain/entities/customerSummary";

export class CustomerService {

  getLastCustomerCount = (customers: CustomerSummary[]) => {
    const date = Date.now();

    return customers.filter((c) => {
        const creationDate = new Date(c.createdAt).getTime();
        return (date - creationDate)/1000 < 86400
    }).length;
  };
}

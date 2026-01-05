import { CustomerSummary } from "../entities/customerSummary";

export class ClientService {

    sortClients( customer: CustomerSummary[], sortingValue: string){
        if (sortingValue === "recent") {
            return customer.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        } else if (sortingValue === "order") {
            return customer.sort((a, b) => a.name.localeCompare(b.name));
        }
        return customer;
    }

}

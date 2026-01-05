import { Customer } from "@/core/domain/entities/customer";
import { CustomerSummary } from "@/core/domain/entities/customerSummary";
import {
  CustomerSortField,
  CustomersRepository,
  GetCustomersParams,
  GetTokenType,
  ResponseCustomers,
  SortDirection,
} from "@/core/ports/customers.repository";
import { customersMock } from "@/data/customers.mock";

export class InMemoryCustomersRepository implements CustomersRepository {
  private customers: Customer[];

  constructor(initialCustomers: Customer[] = customersMock) {
    this.customers = [...initialCustomers];
  }

  /* ----------------------------------
   Helpers
  ---------------------------------- */

  private toSummary(customer: Customer): CustomerSummary {
    const primaryAddress =
      customer.addresses.find((a) => a.isDefault) ?? customer.addresses[0];

    const addressString = primaryAddress
      ? [
          primaryAddress.addressLine1,
          primaryAddress.addressLine2,
          primaryAddress.postalCode,
          primaryAddress.city,
          primaryAddress.country,
        ]
          .filter(Boolean)
          .join(", ")
      : "";

    return {
      id: customer.id ?? "",
      name: customer.name,
      primaryAddress: addressString,
      email: customer.email ?? "",
      phone: customer.phone ?? "",
      createdAt:
        customer.createdAt instanceof Date
          ? customer.createdAt.toISOString()
          : customer.createdAt ?? "",
    };
  }

  private sortCustomers(
    list: Customer[],
    sortBy: CustomerSortField,
    sortDir: SortDirection
  ): Customer[] {
    return [...list].sort((a, b) => {
      let aValue: string;
      let bValue: string;

      switch (sortBy) {
        case CustomerSortField.NAME:
          aValue = `${a.name}`.toLowerCase();
          bValue = `${b.name}`.toLowerCase();
          break;

        case CustomerSortField.EMAIL:
          aValue = a.email.toLowerCase();
          bValue = b.email.toLowerCase();
          break;

        case CustomerSortField.CREATED_AT:
        default:
          aValue =
            a.createdAt instanceof Date
              ? a.createdAt.toISOString()
              : a.createdAt ?? "";
          bValue =
            b.createdAt instanceof Date
              ? b.createdAt.toISOString()
              : b.createdAt ?? "";
      }

      if (aValue === bValue) return 0;

      const result = aValue > bValue ? 1 : -1;
      return sortDir === SortDirection.ASC ? result : -result;
    });
  }

  private paginate(
    list: Customer[],
    cursor: string | null | undefined,
    limit: number
  ) {
    let startIndex = 0;

    if (cursor) {
      const index = list.findIndex((c) => c.id === cursor);
      startIndex = index >= 0 ? index + 1 : 0;
    }

    const slice = list.slice(startIndex, startIndex + limit);
    const nextCursor =
      slice.length === limit ? slice[slice.length - 1].id : null;

    return {
      slice,
      nextCursor,
      hasNext: nextCursor !== null,
    };
  }

  /* ----------------------------------
   Queries
  ---------------------------------- */

  async getCustomers(params: GetCustomersParams): Promise<ResponseCustomers> {
    const {
      getToken,
      cursor = null,
      limit = 20,
      sortBy = CustomerSortField.CREATED_AT,
      sortDir = SortDirection.DESC,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const sorted = this.sortCustomers(this.customers, sortBy, sortDir);
    const { slice, nextCursor, hasNext } = this.paginate(sorted, cursor, limit);

    const data = slice.map(this.toSummary);

    return {
      data,
      nextCursor,
      hasNext,
      size: data.length,
    };
  }

  async searchCustomers(
    params: GetCustomersParams
  ): Promise<ResponseCustomers> {
    const {
      getToken,
      search = "",
      cursor = null,
      limit = 20,
      sortBy = CustomerSortField.CREATED_AT,
      sortDir = SortDirection.DESC,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const filtered = this.customers.filter((c) =>
      `${c.name} ${c.email}`.toLowerCase().includes(search.toLowerCase())
    );

    const sorted = this.sortCustomers(filtered, sortBy, sortDir);
    const { slice, nextCursor, hasNext } = this.paginate(sorted, cursor, limit);

    const data = slice.map(this.toSummary);

    return {
      data,
      nextCursor,
      hasNext,
      size: data.length,
    };
  }

  async getCustomerById(
    getToken: GetTokenType,
    id: string
  ): Promise<Customer | null> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return this.customers.find((c) => c.id === id) ?? null;
  }

  /* ----------------------------------
   Mutations
  ---------------------------------- */

  async createCustomer(
    getToken: GetTokenType,
    data: Partial<Customer>
  ): Promise<Customer> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const customer = Customer.fromJSON({
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    });

    this.customers.unshift(customer);
    return customer;
  }

  async updateCustomer(
    getToken: GetTokenType,
    data: Partial<Customer>
  ): Promise<Customer | null> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const index = this.customers.findIndex((c) => c.id === data.id);
    if (index === -1) return null;

    const incomingContacts = data.contacts ?? [];
    const newOrUpdated = incomingContacts.filter((c) => !c.markForDeletion);

    const updated = Customer.fromJSON({
      ...this.customers[index],
      ...data,
      contacts: [...newOrUpdated],
    });

    this.customers[index] = updated;
    return updated;
  }

  async deleteCustomer(getToken: GetTokenType, id: string): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const initialLength = this.customers.length;
    this.customers = this.customers.filter((c) => c.id !== id);
    return this.customers.length < initialLength;
  }
}

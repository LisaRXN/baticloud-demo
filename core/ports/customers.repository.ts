import { Customer } from "../domain/entities/customer";
import { CustomerSummary } from "../domain/entities/customerSummary";

export interface ResponseCustomers {
  data: CustomerSummary[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export type GetTokenType = () => Promise<string | null>;

export enum CustomerSortField {
  NAME = "NAME",
  EMAIL = "EMAIL",
  CREATED_AT = "CREATED_AT"
}

export enum SortDirection {
  ASC = "ASC",
  DESC = "DESC"
}

export interface GetCustomersParams {
  getToken: GetTokenType;
  cursor?: string | null;
  limit?: number;
  sortBy?: CustomerSortField;
  sortDir?: SortDirection;
  search?: string;
}

export interface CustomersRepository {
  
  getCustomers(params: GetCustomersParams): Promise<ResponseCustomers>;

  searchCustomers(params: GetCustomersParams): Promise<ResponseCustomers>;
  
  getCustomerById(getToken: GetTokenType, id: string): Promise<Customer | null>;

  createCustomer(getToken: GetTokenType, data: Partial<Customer>): Promise<Customer | null>;

  updateCustomer(getToken: GetTokenType, data: Partial<Customer>): Promise<Customer | null>

  deleteCustomer(getToken: GetTokenType, id: string): Promise<boolean>;

}

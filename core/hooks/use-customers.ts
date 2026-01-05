import { useQuery } from "@tanstack/react-query";
import { GetTokenType } from "../ports/customers.repository";
import { getCustomerByIdFn } from "../infrastructure/gateways/customer.gateway";

export function useCustomer(getToken:GetTokenType, customerId?: string) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => getCustomerByIdFn(getToken, customerId!),
    enabled: !!customerId,
  });
}

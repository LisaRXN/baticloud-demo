import { useQuery } from "@tanstack/react-query";
import { GetTokenType } from "../ports/customers.repository";
import { getDocumentsFn } from "../infrastructure/gateways/document.gateway";

export function useDocuments(
  getToken: GetTokenType,
  entityType: string,
  entityId: string
) {
  return useQuery({
    queryKey: ["documents", entityId],
    queryFn: () => getDocumentsFn({ getToken, entityType, entityId }),
    enabled: !!entityId,
  });
}

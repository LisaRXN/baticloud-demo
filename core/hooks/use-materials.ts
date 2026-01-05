import { useQuery } from "@tanstack/react-query";
import { GetTokenType } from "../ports/customers.repository";
import { getMaterialsFn } from "../infrastructure/gateways/material.gateway";

export function useMaterial(getToken: GetTokenType, jobId: string) {
  return useQuery({
    queryKey: ["materials", jobId],
    queryFn: () => getMaterialsFn({ getToken, jobId }),
    enabled: !!jobId,
  });
}

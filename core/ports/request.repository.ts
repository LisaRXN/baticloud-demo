import { Request } from "@/core/domain/entities/request";

export interface RequestRepository {
  getNewRequests(): Promise<Request[]>;
}

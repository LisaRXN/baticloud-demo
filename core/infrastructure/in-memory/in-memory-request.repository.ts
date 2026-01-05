import { Request } from "../../domain/entities/request";
import { RequestRepository } from "../../ports/request.repository";

export class InMemoryRequestRepository implements RequestRepository {
  
  private requests: Request[];

  constructor() {
    this.requests = [
      new Request(0, "Réparation chaudière", new Date("2025-08-08"), "John Doe"),
      new Request(1, "Jardinage", new Date("2025-08-09"), "Jane Doe"),
    ];
  }

  async getNewRequests(): Promise<Request[]> {
    return this.requests;
  }
}

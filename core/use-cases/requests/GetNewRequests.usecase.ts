import { Request } from "@/core/domain/entities/request";
import { RequestRepository } from "@/core/ports/request.repository";
import { RequestStatusConfig } from "@/ui/config/request-status.config";

type RequestWithStatusConfig = ReturnType<Request["toPlain"]> & {
  bgColor: string;
  textColor: string;
  name: string;
};

export class GetNewRequests {
  constructor(private repository: RequestRepository) {}

  async execute(): Promise<RequestWithStatusConfig[]> {
    const requests = await this.repository.getNewRequests();
    return requests.map((r) => {
      const plain = r.toPlain();
      const bgColor = RequestStatusConfig[plain.statusId].bg;
      const textColor = RequestStatusConfig[plain.statusId].color;
      const name = RequestStatusConfig[plain.statusId].name;
      return { ...plain, bgColor, textColor, name };
    });
  }
}

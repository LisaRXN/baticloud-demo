import { shortFormat } from '../../utils/dateFormat';
export type RequestStatusId = 0 | 1 | 2 | 3;

export class Request {
  constructor(
    public readonly statusId: RequestStatusId,
    public readonly service: string,
    public readonly date: Date,
    public readonly client: string,
  ) {}

  toPlain() {
    return {
      status: this.statusId,
      service: this.service,
      date: shortFormat(this.date), 
      client: this.client,
      statusId: this.statusId
    };
  }
}

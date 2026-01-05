"use client";

import { RequestStatusId } from "@/core/domain/entities/request";

interface RequestRowProps {
  request: {
    statusId: RequestStatusId;
    service: string;
    date: string;
    client: string;
    bgColor: string;
    textColor: string;
    name: string;
  };
}

const RequestRow = ({ request }: RequestRowProps) => {
  return (
    <tr>
      <td className="pt-3 text-sm font-semibold">{request.client}</td>
      <td className="pt-3 text-sm font-semibold">{request.service}</td>
      <td className="pt-3 text-sm font-semibold">{request.date}</td>
      <td className="pt-3 text-sm font-semibold">
        <span className={`${request.bgColor} ${request.textColor} p-1 rounded-md`}>
          {request.name}
        </span>
      </td>
    </tr>
  );
};
export default RequestRow;

import { longFormat } from "../../../../core/utils/dateFormat";
import Link from "next/link";
import { CustomerSummary } from "@/core/domain/entities/customerSummary";

interface NewClientCardProps {
  customer: CustomerSummary;
}

const NewCustomerCard = ({ customer }: NewClientCardProps) => {
  return (
    <Link
      href={`/customers/${customer.id}`}
      className="w-full md:w-[290px] h-[75px] p-4 border border-zinc-300 rounded-xl flex items-center gap-4"
    >
      <div className="w-[60px] h-[60px] rounded-full p-2 bg-linear-to-r from-[#BEA1FD] to-[#EAC6E0] flex items-center justify-center">
        <i className="fa-solid fa-user text-white text-xl" />
      </div>
      <div className="flex-1 flex flex-col gap-1 items-start justify-center">
        <span className="text-[14px] font-bold font-jakarta">
          {customer.name}
        </span>
        <span className="text-mygrey font-normal text-sm">
          {longFormat(customer.createdAt.toString())}
        </span>
      </div>
    </Link>
  );
};

export default NewCustomerCard;

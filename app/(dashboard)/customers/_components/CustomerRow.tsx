"use client";

import { CustomerSummary } from "@/core/domain/entities/customerSummary";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { shortFormat } from "@/core/utils/dateFormat";
import Link from "next/link";
import { Dispatch, useRef } from "react";

interface CustomerRowProps {
  index: number;
  customer: CustomerSummary;
  setDropdownId: Dispatch<React.SetStateAction<string>>;
  setCustomerId: Dispatch<React.SetStateAction<string>>;
  dropdownId: string;
  handleOpenModal: () => void;
}

const CustomerRow = ({
  index,
  customer,
  dropdownId,
  setDropdownId,
  handleOpenModal,
  setCustomerId
}: CustomerRowProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useClickOutside(dropdownRef, () => setDropdownId(""));

  return (
    <tr
      className={`${
        index % 2 === 0 ? "bg-zinc-100" : ""
      } border-b border-zinc-300 hover:bg-zinc-200 transition-colors duration-200 my-auto`}
    >
      <td className="px-2 py-3 text-sm font-semibold ">
        <Link
          href={`/customers/${customer.id}`}
          className="w-full h-full cursor-pointer flex items-center justify-start gap-4"
        >
          <div
            className={`w-[30px] h-[30px] rounded-full p-2 ${
              index % 2 === 0 ? "bg-white" : "bg-zinc-100"
            } flex items-center justify-center`}
          >
            <i className="fa-solid fa-user text-sm" />
          </div>
          {customer.name}
        </Link>
      </td>
      <td className="hidden px-2  lg:table-cell py-3 text-sm font-semibold">
        {shortFormat(customer.createdAt.toString())}
      </td>
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold text-mygrey">
        {customer.primaryAddress?.slice(0, 15) + "..."}
      </td>
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold text-myblue1 underline">
        {customer.email}
      </td>
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold text-mygrey">
        {customer.phone}
      </td>
      <td className="relative px-2  py-3 font-semibold text-center cursor-pointer">
        {/* Dropdown menu for actions */}
        {dropdownId === customer.id && (
          <div
            ref={dropdownRef}
            className="z-20 absolute -top-1/2 right-14 bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-sm"
          >
            <Link
              href={`/customers/${customer.id}`}
              className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-pencil " />
              <p>Modifier les informations</p>
            </Link>
            <button
              type="button"
              onClick={()=> {
                handleOpenModal();
                setCustomerId(customer.id)
              }}
              className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-trash " />
              <p>Supprimer le client</p>
            </button>
          </div>
        )}
        <i
          onClick={() => setDropdownId(customer.id)}
          className="fa-solid fa-ellipsis-vertical "
        />
      </td>
    </tr>
  );
};

export default CustomerRow;

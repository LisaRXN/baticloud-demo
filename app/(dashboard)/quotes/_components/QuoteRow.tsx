import { useTokenProvider } from "@/components/providers/token-provider";
import JobStatus from "@/components/status/JobStatus";
import { QuoteSummary } from "@/core/domain/entities/quoteSummary";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { deleteQuoteFn } from "@/core/infrastructure/gateways/quote.gateway";
import { shortFormat } from "@/core/utils/dateFormat";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Dispatch, useRef } from "react";
import { toast } from "sonner";

interface QuoteRowProps {
  index: number;
  quote: QuoteSummary;
  setDropdownId: Dispatch<React.SetStateAction<string>>;
  setSelectedIds: Dispatch<React.SetStateAction<string[]>>;
  dropdownId: string;
}

const QuoteRow = ({
  index,
  quote,
  dropdownId,
  setDropdownId,
  setSelectedIds,
}: QuoteRowProps) => {
  const { getToken } = useTokenProvider();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  useClickOutside(dropdownRef, () => setDropdownId(""));

  const handleDelete = async () => {
    setDropdownId("");
    try {
      await deleteQuoteFn(getToken, quote.id);
      toast.success("Le devis a été supprimé !");
      queryClient.invalidateQueries({ queryKey: ["quotes"], exact: false });
    } catch {
      toast.error("Le devis n'a pas pu être supprimé");
    }
  };

  const handleChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectedIds((prev) => [...prev, value]);
    } else {
      setSelectedIds((prev) => prev.filter((s) => s != value));
    }
  };

  return (
    <tr
      className={`${
        index % 2 === 0 ? "bg-zinc-50" : ""
      } border-b border-zinc-300 hover:bg-zinc-200 transition-colors duration-200 my-auto`}
    >
      <td className="px-2  lg:table-cell  py-3 text-sm font-semibold text-center w-[5%] ">
        <input
          onChange={(e) => handleChecked(e)}
          id="quote"
          type="checkbox"
          name="quote"
          value={quote.id}
        ></input>
      </td>
      <td className="p-3 text-sm font-semibold w-full">
        <Link
          href={`/quotes/${quote.id}`}
          className="w-full h-full cursor-pointer flex items-center justify-start gap-4"
        >
          <div
            className={`w-[30px] h-[30px] rounded-full p-2 ${
              index % 2 === 0 ? "bg-white" : "bg-zinc-100"
            } flex items-center justify-center`}
          >
            <i className="fa-solid fa-user text-sm" />
          </div>
          {quote.customerName}
        </Link>
      </td>
      <td className="hidden p-3 lg:table-cell  text-sm font-semibold ">
        {quote.title}
      </td>
      {quote.createdAt ? (
        <td className="hidden p-3 lg:table-cell text-sm font-semibold">
          {shortFormat(quote.createdAt.toString())}
        </td>
      ) : (
        <td></td>
      )}
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold">
        <JobStatus status={quote.status} />
      </td>
      <td className="relative lg:table-cell p-3 font-semibold text-center cursor-pointer">
        {/* Dropdown menu for actions */}
        {dropdownId === quote.id && (
          <div
            ref={dropdownRef}
            className="z-20 absolute -top-1/2 right-14 bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-sm"
          >
            <Link
              href={`/quotes/${quote.id}`}
              className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-pencil " />
              <p>Modifier le devis</p>
            </Link>
            <button
              type="button"
              onClick={() => handleDelete()}
              className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-trash " />
              <p>Supprimer le devis</p>
            </button>
          </div>
        )}
        <i
          onClick={() => setDropdownId(quote.id)}
          className="fa-solid fa-ellipsis-vertical "
        />
      </td>
    </tr>
  );
};

export default QuoteRow;

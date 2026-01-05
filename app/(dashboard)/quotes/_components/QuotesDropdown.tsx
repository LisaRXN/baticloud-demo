import { RefObject } from "react";

interface QuotesDropdownProps {
  position?: string;
  ref: RefObject<HTMLDivElement | null>;
  handleExport: () => void;
  handleDelete: () => void;
}
const QuotesDropdown = ({
  position = "-top-1/2 right-14",
  ref,
  handleExport,
  handleDelete,
}: QuotesDropdownProps) => {
  return (
    <div
      ref={ref}
      className={` z-50 absolute bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-md ${position}`}
    >
      <button
        type="button"
        onClick={() => handleExport()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-file-csv " />
        <p>Exporter en CSV</p>
      </button>
      <button
        type="button"
        onClick={() => handleDelete()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-trash " />
        <p>Supprimer les devis</p>
      </button>
    </div>
  );
};

export default QuotesDropdown;

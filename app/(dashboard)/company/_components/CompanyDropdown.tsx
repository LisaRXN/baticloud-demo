import { Company } from "@/core/domain/entities/company";
import { RefObject } from "react";

interface CompanyDropdownProps {
  company: Company;
  position?: string;
  ref: RefObject<HTMLDivElement | null>;
}
const CompanyDropdown = ({
  company,
  position = "-top-1/2 right-14",
  ref,
}: CompanyDropdownProps) => {

  const handleDelete = async () => {
    console.log(company);
  };

  return (
    <div
      ref={ref}
      className={` z-50 absolute bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-md ${position}`}
    >
      <button
        type="button"
        onClick={() => handleDelete()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-pause " />
        <p>Désactiver le compte</p>
      </button>
    </div>
  );
};

export default CompanyDropdown;

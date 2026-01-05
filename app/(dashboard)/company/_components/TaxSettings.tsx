import { Company } from "@/core/domain/entities/company";
import { useEffect, useRef, useState } from "react";
import EditTaxCompanyModal from "./EditTaxCompanyModal";

interface TaxSettingsProps {
  company: Company;
}

const TaxSettings = ({ company }: TaxSettingsProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editedTax, setEditedTax] = useState<boolean>(false);

  const handleCloseModal = () => {
    setEditedTax(false);
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (editedTax !== null) {
      dialogRef.current?.showModal();
    }
  }, [editedTax]);

  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      <div className="flex items-start justify-between ">
        <h2 className="text-lg font-semibold font-jakarta mb-5">
          Paramètres fiscaux
        </h2>
        <button
          type="button"
          onClick={() => setEditedTax(true)}
          className="flex items-center justify-center gap-1  p-1.5 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
        >
          <i className="fa-solid fa-pen" />
          <p className="font-semibold">Editer</p>
        </button>
      </div>

      <div className="flex flex-col items-start justify-start gap-4 lg:gap-2 mt-2 lg:mt-0">
        <div
          className={`group relative flex items-center justify-between w-full p-2`}
        >
          <div
            className={`flex flex-col lg:flex-row items-start justify-start gap-2 w-full text-sm`}
          >
            <div className="flex flex-col items-start justify-start gap-2 w-full text-sm">
              <div className="flex items-center justify-start gap-2">
                <p>Numéro de Siret :</p>
                <p />
                <p>{company.siret || "N/A"}</p>
              </div>
              <div className="flex items-center justify-start gap-2">
                <p>Numéro de TVA :</p>
                <p />
                <p>{company.tvaNumber || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>
        {editedTax && (
          <EditTaxCompanyModal
            dialogRef={dialogRef}
            company={company}
            handleCloseModal={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default TaxSettings;

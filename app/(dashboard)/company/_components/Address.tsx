import { useEffect, useRef, useState } from "react";
import { Company } from "@/core/domain/entities/company";
import EditAddressCompanyModal from "./EditAddressCompanyModal";

interface AddressProps {
  company: Company;
}

const Address = ({ company }: AddressProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editedAddress, setEditedAddress] = useState<boolean>(false);

  const handleCloseModal = () => {
    setEditedAddress(false);
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (editedAddress !== null) {
      dialogRef.current?.showModal();
    }
  }, [editedAddress]);

  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      <div className="flex items-start justify-between ">
        <h2 className="text-lg font-semibold font-jakarta mb-5">Adresse</h2>

        <button
          type="button"
          onClick={() => setEditedAddress(true)}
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
            <p className="">
              <span className="">
                <i className={`fa-solid fa-location-dot mr-1`} />
              </span>
              <span> {company.addressLine1}</span>
              <span>
                {" "}
                {" - "}
                {company.city}
              </span>
              <span>
                {" "}
                {" - "}
                {company.state}{" "}
              </span>
              <span>
                {" "}
                {" - "}
                {company.postalCode}
              </span>
              <span>
                {" "}
                {" - "}
                {company.country}
              </span>
            </p>
          </div>
        </div>
        {editedAddress && (
          <EditAddressCompanyModal
            dialogRef={dialogRef}
            company={company}
            handleCloseModal={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default Address;

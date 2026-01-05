import { useEffect, useRef, useState } from "react";
import { Company } from "@/core/domain/entities/company";
import EditContactCompanyModal from "./EditContactCompanyModal";

interface ContactProps {
  company: Company;
}

const Contact = ({ company }: ContactProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editedContact, setEditedContact] = useState<boolean>(false);

  const handleCloseModal = () => {
    setEditedContact(false);
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (editedContact !== null) {
      dialogRef.current?.showModal();
    }
  }, [editedContact]);

  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      <div className="flex items-start justify-between ">
        <h2 className="text-lg font-semibold font-jakarta mb-5">
          Information de contact
        </h2>
        <button
          type="button"
          onClick={() => setEditedContact(true)}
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
              <p className="font-semibold">{company.name}</p>
              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-phone" />
                <p>{company.phone || "N/A"}</p>
              </div>

              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-envelope" />
                <p>{company.email || "N/A"}</p>
              </div>

              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-globe" />
                <p>{company.website || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>
        {editedContact && (
          <EditContactCompanyModal
            dialogRef={dialogRef}
            company={company}
            handleCloseModal={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default Contact;

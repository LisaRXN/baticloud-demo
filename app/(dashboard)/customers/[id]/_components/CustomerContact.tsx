import PenButton from "@/components/button/PenButton";
import TrashButton from "@/components/button/TrashButton";
import ContactForm from "@/components/form/contact-form";
import { useTokenProvider } from "@/components/providers/token-provider";
import { Contact, Customer } from "@/core/domain/entities/customer";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import EditContactModal from "./EditContactModal";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface CustomerContactProps {
  customer: Customer;
}

const CustomerContact = ({ customer }: CustomerContactProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editedContact, setEditedContact] = useState<Contact | null>(null);

  const handleDelete = async (index: number) => {
    const contacts = customer.contacts.map((a, i) => {
      return i === index ? { ...a, markForDeletion: true } : a;
    });
    try {
      await updateCustomerFn(getToken, { ...customer, contacts });
      toast.success("Le contact a été supprimé !");
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  };

  const handleCloseModal = () => {
    setEditedContact(null);
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (editedContact !== null) {
      dialogRef.current?.showModal();
    }
  }, [editedContact]);

  return (
    <div className="w-full lg:w-1/3 rounded-xl p-5 border border-zinc-300 pb-8">
      <div className="flex items-start justify-between ">
        <h2 className="text-lg font-semibold font-jakarta mb-5">Contacts</h2>
        <button
          type="button"
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center justify-center gap-1  p-1.5 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
        >
          <i className="fa-solid fa-plus" />
          <p className="font-semibold">Ajouter un contact</p>
        </button>
      </div>
      <div className="flex flex-col items-start justify-start gap-6 w-full">
        {customer.contacts.map((contact, index) => (
          <div
            key={contact.lastName}
            className="flex items-center justify-between w-full"
          >
            <div className="flex flex-col items-start justify-start gap-2 w-full text-sm">
              <p className="font-semibold">
                {contact.firstName} {contact.lastName}
              </p>
              <p className="text-zinc-500">{contact.title}</p>
              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-phone" /> 
                <p>{contact.phone || "N/A"}</p>
              </div>
              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-mobile-screen" />{" "}
                <p>{contact.mobile || "N/A"}</p>
              </div>
              <div className="flex items-center justify-start gap-2">
                <i className="fa-solid fa-envelope" /> 
                <p>{contact.email || "N/A"}</p>
              </div>
              {contact.notes && <div className="flex items-start justify-start gap-2 text-sm">
                <i className="fa-solid fa-info mt-1" /> 
                <p>{contact.notes}</p>
              </div>}
              {/* <hr className="w-4/5 m-auto border-none h-[1px] bg-zinc-300 my-2"/> */}
            </div>
            <div className="flex items-center gap-1">
              <PenButton onClick={() => setEditedContact(contact)} />
              <TrashButton onClick={() => handleDelete(index)} />
            </div>
          </div>
        ))}
        {isFormOpen && (
          <ContactForm
            customer={customer}
            className="w-full"
            setIsFormOpen={setIsFormOpen}
          />
        )}
        {/* Si index 0 editedContact falsy */}
        {editedContact !== null && (
          <EditContactModal
            dialogRef={dialogRef}
            contact={editedContact}
            handleCloseModal={handleCloseModal}
            customer={customer}
          />
        )}
      </div>
    </div>
  );
};

export default CustomerContact;

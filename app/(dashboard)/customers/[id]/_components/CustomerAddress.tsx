import { Address, Customer } from "@/core/domain/entities/customer";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import AddressForm from "@/components/form/address-form";
import { useEffect, useRef, useState } from "react";
import { useTokenProvider } from "@/components/providers/token-provider";
import TrashButton from "@/components/button/TrashButton";
import PenButton from "@/components/button/PenButton";
import EditAddressModal from "./EditAddressModal";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface CustomerAddressProps {
  customer: Customer;
}

const CustomerAddress = ({ customer }: CustomerAddressProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editedAddress, setEditedAddress] = useState<Address | null>(null);

  const handleCloseModal = () => {
    setEditedAddress(null);
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (editedAddress !== null) {
      dialogRef.current?.showModal();
    }
  }, [editedAddress]);

  const handleDelete = async (index: number) => {
    const addresses = customer.addresses.map((a, i) => {
      return i === index ? { ...a, markForDeletion: true } : a;
    });
    try {
      await updateCustomerFn(getToken, { ...customer, addresses });
      toast.success("L'adresse a été supprimée !");
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  };


  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      <div className="flex items-start justify-between ">
        <h2 className="text-lg font-semibold font-jakarta mb-5">Adresses</h2>
        <button
          type="button"
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center justify-center gap-1  p-1.5 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
        >
          <i className="fa-solid fa-plus" />
          <p className="font-semibold">Ajouter une adresse</p>
        </button>
      </div>
      <div className="flex flex-col items-start justify-start gap-4 lg:gap-2 mt-2 lg:mt-0">
        {customer.addresses.length === 0 && (
          <p className="text-zinc-500 text-sm">Aucune adresse renseignée</p>
        )}

        {customer.addresses.map((address, index) => (
          <div
            key={index}
            className={`group relative flex items-center justify-between w-full p-2 ${
              address.isDefault ? " bg-mypurple2/3 rounded-lg p-1" : ""
            }`}
          >
            {address.isDefault && (
              <span className="absolute group-hover:opacity-100 opacity-0 transition-opacity duration-200 -top-4 left-1 text-xs font-light text-mypurple mr-1">
                Adresse par défaut
              </span>
            )}
            <div
              className={`flex flex-col lg:flex-row items-start justify-start gap-2 w-full text-sm`}
            >
              <p className="">
                <span className="">
                  <i
                    className={`fa-solid fa-location-dot mr-1 ${
                      address.isDefault ? "text-mypurple" : ""
                    }`}
                  />
                </span>
                {address.addressType && (
                  <span className="font-semibold">
                    {address.addressType} :
                  </span>
                )}
                <span>{" "}{address.addressLine1}</span>
                <span>{" "}{address.city}</span>
                <span>{" "}{address.state} </span>
                <span>{" "}{address.postalCode}</span>
                <span>{" "}{address.country}</span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              <PenButton onClick={() => setEditedAddress(address)} />
              <TrashButton onClick={() => handleDelete(index)} />
            </div>
          </div>
        ))}
        {isFormOpen && (
          <AddressForm
            customer={customer}
            className="w-full"
            setIsFormOpen={setIsFormOpen}
          />
        )}

        {/* Si index 0 editedAddress falsy */}
        {editedAddress !== null && (
          <EditAddressModal
            dialogRef={dialogRef}
            address={editedAddress}
            handleCloseModal={handleCloseModal}
            customer={customer}
          />
        )}
      </div>
    </div>
  );
};

export default CustomerAddress;

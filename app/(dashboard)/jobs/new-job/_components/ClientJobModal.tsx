import CustomerLabel from "@/app/(dashboard)/customers/_components/CustomerLabel";
import { useTokenProvider } from "@/components/providers/token-provider";
import Spinner from "@/components/Spinner";
import { Address } from "@/core/domain/entities/customer";
import { getCustomerByIdFn } from "@/core/infrastructure/gateways/customer.gateway";
import { JobFormValues } from "@/schemas/job.schema";
import { useQuery } from "@tanstack/react-query";
import { RefObject, useState } from "react";
import { UseFormSetValue } from "react-hook-form";

interface ClientJobModalProps {
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
  setValue: UseFormSetValue<JobFormValues>;
  customerId: string;
  addressId: string;
}

const ClientJobModal = ({
  dialogRef,
  handleCloseModal,
  setValue,
  customerId,
  addressId,
}: ClientJobModalProps) => {
  const { getToken } = useTokenProvider();
  const [selectedAddressId, setSelectedAddressId] = useState<
    string | undefined | null
  >(addressId);

  const {
    data: customer,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => getCustomerByIdFn(getToken, customerId),
  });

  const handleValues = (address: Address) => {
    if (address.id != addressId) {
      setValue("jobAddressId", address.id ?? "", { shouldValidate: true });
      setValue("jobAddressStreet", address.addressLine1 ?? "", {
        shouldDirty: true,
      });
      setValue("jobAddressCity", address.city ?? "", { shouldDirty: true });
      setValue("jobAddressPostalCode", address.postalCode ?? "", {
        shouldDirty: true,
      });
    }
  };

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }
  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md md:min-w-[500px]"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          type="button"
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2 cursor-pointer hover:text-zinc-600 hover:font-bold hover:bg-zinc-100 rounded-lg"
        >
          ✕
        </button>
        <div className="p-5 flex flex-col gap-4 w-full">
          {customer && <CustomerLabel name={customer.name} />}
          <div className="p-5 border border-zinc-300 rounded-xl flex flex-col gap-3">
            <p className="text-lg font-semibold">
              Adresse de l{"'"}intervention
            </p>
            {customer?.addresses.map((a, index) => (
              <div
                key={`address-${index}`}
                className="flex items-center gap-2 hover:bg-zinc-100 p-2 rounded-md"
              >
                <input
                  name="address"
                  value={a.id ?? ""}
                  id={`address-${index}`}
                  aria-describedby="address"
                  type="radio"
                  className="w-4 h-4 border border-gray-300 rounded accent-mypurple"
                  checked={selectedAddressId === a.id}
                  onChange={() => {
                    setSelectedAddressId(a.id);
                    handleValues(a);
                  }}
                />
                <label
                  htmlFor={`address-${index}`}
                  className="text-sm cursor-pointer"
                >
                  {a.addressLine1} {a.postalCode} {a.city}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ClientJobModal;

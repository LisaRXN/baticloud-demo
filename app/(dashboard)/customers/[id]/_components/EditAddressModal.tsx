import { useTokenProvider } from "@/components/providers/token-provider";
import { useQueryClient } from "@tanstack/react-query";
import { RefObject, useState } from "react";
import FormInput from "../../new-customer/_components/FormInput";
import FormCheckbox from "../../new-customer/_components/FormCheckbox";
import { Address, Customer } from "@/core/domain/entities/customer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddressFormValues, AddressSchema } from "@/schemas/address.schema";
import { toast } from "sonner";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface EditAddressModalProps {
  customer: Customer;
  address: Address;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditAddressModal = ({
  customer,
  address,
  dialogRef,
  handleCloseModal,
}: EditAddressModalProps) => {
  const { getToken } = useTokenProvider();
  const [isError, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const queryClient = useQueryClient();

  //Déclaration du form
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(AddressSchema),
    mode: "onSubmit",
    defaultValues: {
      id: address.id ?? "",
      addressType: address.addressType ?? "",
      addressLine1: address.addressLine1 ?? "",
      addressLine2: address.addressLine2 ?? "",
      city: address.city ?? "",
      postalCode: address.postalCode ?? "",
      country: address.country ?? "",
      isDefault: address.isDefault ?? false,
    },
  });

  const onSubmit = async (data: AddressFormValues) => {
    console.log("Customer Form send with", data);
    setIsLoading(true)
    const addresses = customer.addresses.map((a) =>
      a.id === address.id ? data : a
    );

    if (data.isDefault) {
      addresses.forEach((a) => {
        a.isDefault = a.id === address.id;
      });
    } 

    try {
      await updateCustomerFn(getToken, { ...customer, addresses });
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
      dialogRef.current?.close();
      toast.success("L'adresse a été modifiée !");
    } catch (err) {
      console.error(
        setError("Une erreur est survenue"),
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    } finally {
      setIsLoading(false)
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2"
        >
          ✕
        </button>
        <div className="p-5">
          <h3 className="font-bold text-lg mb-4">Editer l{"'"}adresse</h3>
          {/* <p className="py-4">
            Press ESC key or click the button below to close
          </p> */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`flex flex-col gap-2`}
          >
            <input type="hidden" {...register("id")}></input>
            <div className="flex flex-col gap-2">
              <FormInput
                registration={register("addressType")}
                placeholder="Type"
                className="flex-1 text-sm"
                required
                error={errors.addressLine1}
                editValue={watch("addressType")}
              />
              <FormInput
                registration={register("addressLine1")}
                placeholder="Adresse"
                className="flex-1 text-sm"
                required
                error={errors.addressLine1}
                editValue={watch("addressLine1")}
              />
              <FormInput
                registration={register("addressLine2")}
                placeholder="Complément d'adresse"
                className="text-sm"
                error={errors.addressLine2}
                editValue={watch("addressLine2")}
              />
              <FormInput
                registration={register("city")}
                placeholder="Ville"
                className="text-sm"
                required
                error={errors.city}
                editValue={watch("city")}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <FormInput
                registration={register("postalCode")}
                placeholder="Code Postal"
                className="text-sm"
                error={errors.postalCode}
                editValue={watch("postalCode")}
              />
              <FormInput
                registration={register("country")}
                placeholder="Pays"
                className="text-sm"
                required
                error={errors.country}
                editValue={watch("country")}
              />
            </div>
            <div className="flex flex-col gap-3 py-2">
              <FormCheckbox
                registration={register(`isDefault`)}
                label="Définir cette adresse comme adresse par défaut"
                className="flex items-center justify-start gap-2"
                checked={watch("isDefault")}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="self-start bg-gradient-to-r from-mypurple to-mypurple2 text-white text-sm font-bold p-2 rounded-lg hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
              >
                <i className=" fa-solid fa-cloud-arrow-up text-sm mr-2"></i>
                Enregistrer
              </button>
            </div>
          </form>
          {isError && (
            <p className="text-rose-500 text-sm mt-4">
              Une erreur est survenue
            </p>
          )}
          
        </div>
      </div>
    </dialog>
  );
};

export default EditAddressModal;

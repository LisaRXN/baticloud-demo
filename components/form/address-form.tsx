import FormInput from "@/app/(dashboard)/customers/new-customer/_components/FormInput";
import { Customer } from "@/core/domain/entities/customer";
import { AddressFormValues, AddressSchema } from "@/schemas/address.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTokenProvider } from "../providers/token-provider";
import FormCheckbox from "@/app/(dashboard)/customers/new-customer/_components/FormCheckbox";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface AddressFormProps {
  customer: Customer;
  className: string;
  isFormOpen?: boolean;
  setIsFormOpen?: Dispatch<SetStateAction<boolean>>;
}

const AddressForm = ({
  customer,
  className,
  setIsFormOpen,
}: AddressFormProps) => {
  const queryClient = useQueryClient();
  const { getToken } = useTokenProvider();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AddressSchema),
    mode: "onSubmit",
  });

  const onSubmit = async (data: AddressFormValues) => {
    console.log("Customer Form send with", data);
    const addresses = [...customer.addresses, data];

    if (data.isDefault) {
      addresses.forEach((a) =>
        a != data ? (a.isDefault = false) : (a.isDefault = true)
      );
    }

    try {
      await updateCustomerFn(getToken, { ...customer, addresses });
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
      toast.success("L'adresse a été ajoutée !");
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    } finally {
      if (setIsFormOpen) {
        setIsFormOpen(false);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col gap-2 ${className}`}
    >

      <div className="flex gap-2">
        <FormInput
          registration={register("addressType")}
          placeholder="Type"
          className="flex-1 text-sm"
          required
          error={errors.addressLine1}
        />
        <FormInput
          registration={register("addressLine1")}
          placeholder="Adresse"
          className="flex-1 text-sm"
          required
          error={errors.addressLine1}
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <FormInput
          registration={register("addressLine2")}
          placeholder="Complément d'adresse"
          className="text-sm"
          error={errors.addressLine2}
        />
        <FormInput
          registration={register("postalCode")}
          placeholder="Code Postal"
          className="text-sm"
          error={errors.postalCode}
        />
        <FormInput
          registration={register("city")}
          placeholder="Ville"
          className="text-sm"
          required
          error={errors.city}
        />
        <FormInput
          registration={register("country")}
          placeholder="Pays"
          className="text-sm"
          required
          error={errors.country}
        />
      </div>
      <div className="flex flex-col gap-3 py-2">
        <FormCheckbox
          registration={register(`isDefault`)}
          label="Définir cette adresse comme adresse par défaut"
          className="flex items-center justify-start gap-2"
        />
        <button
          type="submit"
          className="self-start bg-gradient-to-r from-mypurple to-mypurple2 text-white text-sm font-bold p-2 rounded-lg hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
        >
          <i className=" fa-solid fa-cloud-arrow-up text-sm mr-2"></i>
          Enregistrer
        </button>
      </div>
    </form>
  );
};

export default AddressForm;

import { useTokenProvider } from "@/components/providers/token-provider";
import { useQueryClient } from "@tanstack/react-query";
import { RefObject, useState } from "react";
import FormInput from "../../new-customer/_components/FormInput";
import FormCheckbox from "../../new-customer/_components/FormCheckbox";
import { Customer } from "@/core/domain/entities/customer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import FormTextArea from "@/components/form/FormTextArea";
import { CustomerFormValues, CustomerSchema } from "@/schemas/customer.schema";
import FormSelect from "../../new-customer/_components/FormSelect";
import IconColorButton from "@/components/button/IconColorButton";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface EditCustomerModalProps {
  customer: Customer;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditCustomertModal = ({
  customer,
  dialogRef,
  handleCloseModal,
}: EditCustomerModalProps) => {
  const { getToken } = useTokenProvider();
  const [isError, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const queryClient = useQueryClient();

  //Déclaration du form
  const {
    register,
    handleSubmit,
    formState: { isDirty, errors },
    watch,
  } = useForm({
    resolver: zodResolver(CustomerSchema),
    mode: "onSubmit",
    defaultValues: {
      id: customer.id ?? "",
      name: customer.name ?? "",
      email: customer.email ?? "",
      phone: customer.phone ?? "",
      fax: customer.fax ?? "",
      mobile: customer.mobile ?? "",
      website: customer.website ?? "",
      taxId: customer.taxId ?? "",
      paymentTerms: customer.paymentTerms ?? "",
      creditLimit: customer.creditLimit ?? "",
      customerType: customer.customerType ?? "",
      industry: customer.industry ?? "",
      notes: customer.notes ?? "",
      isActive: customer.isActive ?? true,
      updatedAt: customer.updatedAt ?? Date.now().toString(),
      createdAt: customer.createdAt ?? "",
    },
  });

  const onSubmit = async (data: CustomerFormValues) => {
    console.log("Customer Form send with", data);
    if(!isDirty){return}
    setIsLoading(true);

    const updated = {
      ...customer,
      ...data,
      addresses: customer.addresses,
      contacts: customer.contacts,
    };

    try {
      await updateCustomerFn(getToken, { ...customer, ...updated });
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
      dialogRef.current?.close();
      toast.success("Le client a été modifié !");
    } catch (err) {
      console.error(
        setError("Une erreur est survenue"),
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md md:w-[500px]"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2"
        >
          ✕
        </button>
        <div className="p-5">
          <h3 className="font-bold text-lg mb-4">
            Editer les informations client
          </h3>
          {/* <p className="py-4">
            Press ESC key or click the button below to close
          </p> */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`flex flex-col gap-2`}
          >
            <input type="hidden" {...register("id")}></input>
            <input type="hidden" {...register("createdAt")}></input>

            <div className="flex flex-col gap-2">
              <FormSelect
                registration={register("customerType")}
                error={errors.customerType}
                options={[
                  { value: "individual", label: "Individuel" },
                  { value: "business", label: "Entreprise" },
                ]}
                className="min-w-[120px] text-sm placeholder:text-sm"
                isFloating={true}
              />
              <FormInput
                registration={register("name")}
                placeholder="Prénom"
                className="flex-1 text-sm"
                required
                error={errors.name}
                editValue={watch("name")}
              />
              <FormInput
                registration={register("website")}
                placeholder="Site Web"
                className="flex-1 text-sm"
                error={errors.website}
                editValue={watch("website")}
              />
              <FormInput
                registration={register("email")}
                placeholder="Email"
                className="text-sm"
                error={errors.email}
                editValue={watch("email")}
              />
              <FormInput
                registration={register("fax")}
                placeholder="Fax"
                className="text-sm"
                error={errors.fax}
                editValue={watch("fax")}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <FormInput
                registration={register("phone")}
                placeholder="Téléphone fixe"
                className="text-sm"
                error={errors.phone}
                editValue={watch("phone")}
              />
              <FormInput
                registration={register("mobile")}
                placeholder="Téléphone mobile"
                className="text-sm"
                error={errors.mobile}
                editValue={watch("mobile")}
              />
              <FormInput
                registration={register("taxId")}
                placeholder="numéro de TVA"
                className="text-sm"
                error={errors.taxId}
                editValue={watch("taxId")}
              />
              <FormInput
                registration={register("customerNumber")}
                placeholder="numéro de client"
                className="text-sm"
                error={errors.customerNumber}
                editValue={watch("customerNumber")}
              />
              <FormInput
                registration={register("paymentTerms", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                type="number"
                error={errors.paymentTerms}
                placeholder="Conditions de paiement"
                className="text-sm placeholder:text-sm"
                editValue={watch("paymentTerms")}
              />
              <FormInput
                registration={register("creditLimit", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                type="number"
                error={errors.creditLimit}
                placeholder="Limite de crédit"
                className="text-sm placeholder:text-sm"
                editValue={watch("creditLimit")}
              />
            </div>
            <FormInput
              registration={register("industry")}
              error={errors.industry}
              placeholder="Type d'activité"
              className="flex-1 text-sm placeholder:text-sm"
              editValue={watch("industry")}
            />
            <FormTextArea
              registration={register("notes")}
              placeholder="Notes complémentaires"
              rows={3}
              className="text-sm"
              error={errors.notes}
              editValue={watch("notes")}
            />
            <div className="flex flex-col gap-3 py-2">
              <FormCheckbox
                registration={register(`isActive`)}
                label="Définir ce contact comme actif"
                className="flex items-center justify-start gap-2"
                checked={watch("isActive")}
              />
              <div className="flex items-start justify-between gap-2 w-full mt-4">
                <IconColorButton
                  type="button"
                  name="Annuler"
                  className=""
                  onClick={() => handleCloseModal(dialogRef)}
                  disabled={isLoading}
                />
                <IconColorButton
                  type="submit"
                  name="Enregistrer"
                  variant="default"
                  icon="fa-download"
                  className=""
                  disabled={isLoading}
                />
              </div>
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

export default EditCustomertModal;

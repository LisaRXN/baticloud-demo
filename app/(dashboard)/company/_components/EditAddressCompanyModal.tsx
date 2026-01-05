import { useTokenProvider } from "@/components/providers/token-provider";
import { useQueryClient } from "@tanstack/react-query";
import { RefObject, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Company } from "@/core/domain/entities/company";
import { updateCompanyFn } from "@/core/infrastructure/gateways/company.gateway";
import FormInput from "../../customers/new-customer/_components/FormInput";
import {
  CompanyAddressFormValues,
  CompanyAddressSchema,
} from "@/schemas/company.schema";
import IconColorButton from "@/components/button/IconColorButton";

interface EditAddressProps {
  company: Company;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditAddressCompanyModal = ({
  company,
  dialogRef,
  handleCloseModal,
}: EditAddressProps) => {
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
    resolver: zodResolver(CompanyAddressSchema),
    mode: "onSubmit",
    defaultValues: {
      addressLine1: company.addressLine1 ?? "",
      addressLine2: company.addressLine2 ?? "",
      city: company.city ?? "",
      postalCode: company.postalCode ?? "",
      country: company.country ?? "",
    },
  });

  const onSubmit = async (data: CompanyAddressFormValues) => {
    console.log("Company Form send with", data);
    setIsLoading(true);

    const payload = {
      ...company,
      addressLine1: watch("addressLine1"),
      addressLine2: watch("addressLine2"),
      city: watch("city"),
      postalCode: watch("postalCode"),
      country: watch("country"),
    };
    try {
      await updateCompanyFn(getToken, payload);
      queryClient.invalidateQueries({ queryKey: ["company"] });
      dialogRef.current?.close();
      toast.success("L'adresse a été modifiée !");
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
      className="modal p-2 m-auto rounded-md"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2 cursor-pointer"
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
            <div className="flex flex-col gap-2">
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
              <div className="flex w-full items-center justify-between">
                <IconColorButton name="Annuler" type="button" onClick={()=>handleCloseModal(dialogRef)}/>
                <IconColorButton name="Enregistrer" type="submit" variant="default"  icon="fa-cloud-arrow-up" disabled={isLoading}/>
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

export default EditAddressCompanyModal;

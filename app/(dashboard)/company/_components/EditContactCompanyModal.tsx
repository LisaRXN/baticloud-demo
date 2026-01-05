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
  CompanyContactFormValues,
  CompanyContactSchema,
} from "@/schemas/company.schema";
import IconColorButton from "@/components/button/IconColorButton";

interface EditContacCompanyModalProps {
  company: Company;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditContactCompanyModal = ({
  company,
  dialogRef,
  handleCloseModal,
}: EditContacCompanyModalProps) => {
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
    resolver: zodResolver(CompanyContactSchema),
    mode: "onSubmit",
    defaultValues: {
      name: company.name ?? "",
      email: company.email ?? "",
      phone: company.phone ?? "",
      website: company.website ?? "",
    },
  });

  const onSubmit = async (data: CompanyContactFormValues) => {
    console.log("Company Form send with", data);
    setIsLoading(true);

    const payload = {
      ...company,
      name: watch("name"),
      email: watch("email"),
      phone: watch("phone"),
      website: watch("website"),
    };
    try {
      await updateCompanyFn(getToken, payload);
      queryClient.invalidateQueries({ queryKey: ["company"] });
      dialogRef.current?.close();
      toast.success("Les informations de contact ont été modifiés !");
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
          <h3 className="font-bold text-lg mb-4">Editer les informations de contact</h3>
          {/* <p className="py-4">
            Press ESC key or click the button below to close
          </p> */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`flex flex-col gap-2`}
          >
            <div className="flex flex-col gap-2">
              <FormInput
                registration={register("name")}
                placeholder="Nom de l'entreprise"
                className="flex-1 text-sm"
                required
                error={errors.name}
                editValue={watch("name")}
              />
              <FormInput
                registration={register("email")}
                placeholder="Email"
                className="text-sm"
                error={errors.email}
                editValue={watch("email")}
              />
              <FormInput
                registration={register("phone")}
                placeholder="Téléphone"
                className="text-sm"
                required
                error={errors.phone}
                editValue={watch("phone")}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <FormInput
                registration={register("website")}
                placeholder="Site web"
                className="text-sm"
                error={errors.website}
                editValue={watch("website")}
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

export default EditContactCompanyModal;

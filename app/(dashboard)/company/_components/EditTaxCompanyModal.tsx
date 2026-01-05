import IconColorButton from "@/components/button/IconColorButton";
import FormInput from "../../customers/new-customer/_components/FormInput";
import { updateCompanyFn } from "@/core/infrastructure/gateways/company.gateway";
import { CompanyTaxFormValues, CompanyTaxSchema } from "@/schemas/company.schema";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTokenProvider } from "@/components/providers/token-provider";
import { RefObject, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Company } from "@/core/domain/entities/company";

interface EditTaxCompanyModalProps {
  company: Company;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditTaxCompanyModal = ({
  company,
  dialogRef,
  handleCloseModal,
}: EditTaxCompanyModalProps) => {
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
    resolver: zodResolver(CompanyTaxSchema),
    mode: "onSubmit",
    defaultValues: {
      siret: company.siret ?? "",
      tvaNumber: company.tvaNumber ?? "",
    },
  });

  const onSubmit = async (data: CompanyTaxFormValues) => {
    console.log("Company Form send with", data);
    setIsLoading(true);

    const payload = {
      ...company,
      siret: watch("siret"),
      tvaNumber: watch("tvaNumber"),
    };
    console.log(payload);
    try {
      await updateCompanyFn(getToken, payload);
      queryClient.invalidateQueries({ queryKey: ["company"] });
      dialogRef.current?.close();
      toast.success("Les paramètrs fiscaux ont été modifiés !");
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
          <h3 className="font-bold text-lg mb-4">
            Editer les paramètre fiscaux
          </h3>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`flex flex-col gap-2`}
          >
            <div className="flex flex-col gap-2">
              <FormInput
                registration={register("siret")}
                placeholder="Numéro de Siret"
                className="flex-1 text-sm"
                error={errors.siret}
                editValue={watch("siret")}
              />
              <FormInput
                registration={register("tvaNumber")}
                placeholder="Numéro de TVA"
                className="text-sm"
                error={errors.tvaNumber}
                editValue={watch("tvaNumber")}
              />
            </div>
            <div className="flex flex-col gap-3 py-2">
              <div className="flex w-full items-center justify-between">
                <IconColorButton
                  name="Annuler"
                  type="button"
                  onClick={() => handleCloseModal(dialogRef)}
                />
                <IconColorButton
                  name="Enregistrer"
                  type="submit"
                  variant="default"
                  icon="fa-cloud-arrow-up"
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

export default EditTaxCompanyModal;

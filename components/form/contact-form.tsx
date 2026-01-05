import FormInput from "@/app/(dashboard)/customers/new-customer/_components/FormInput";
import { Customer } from "@/core/domain/entities/customer";
import { ContactFormValues, ContactSchema } from "@/schemas/contact.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTokenProvider } from "../providers/token-provider";
import IconColorButton from "../button/IconColorButton";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface ContactFormProps {
  customer: Customer;
  className: string;
  isFormOpen?: boolean;
  setIsFormOpen?: Dispatch<SetStateAction<boolean>>;
}

const ContactForm = ({
  customer,
  className,
  setIsFormOpen,
}: ContactFormProps) => {
  const queryClient = useQueryClient();
  const { getToken } = useTokenProvider();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ContactSchema),
    mode: "onSubmit",
  });

  const handleClose = () => {
    if (setIsFormOpen) setIsFormOpen(false);
  };

  const onSubmit = async (data: ContactFormValues) => {
    const contacts = [...customer.contacts, data];
    try {
      await updateCustomerFn(getToken, { ...customer, contacts });
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
      toast.success("Le contact a été ajouté !");
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    } finally {
      handleClose();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col gap-2 ${className}`}
    >
      <div className="flex gap-2">
        <FormInput
          registration={register(`firstName`)}
          error={errors.firstName}
          placeholder="Prénom"
          required
          className="flex-1 text-sm placeholder:text-sm"
        />
        <FormInput
          registration={register(`lastName`)}
          error={errors.lastName}
          placeholder="Nom"
          required
          className="flex-1 text-sm placeholder:text-sm"
        />
      </div>
      <FormInput
        registration={register(`title`)}
        error={errors.title}
        placeholder="Fonction"
        className="text-sm placeholder:text-sm"
      />
      <FormInput
        registration={register(`email`)}
        error={errors.email}
        placeholder="Email"
        className="text-sm placeholder:text-sm"
      />
      <div className="flex gap-2">
        <FormInput
          registration={register(`phone`)}
          error={errors.phone}
          placeholder="Téléphone fixe"
          className="flex-1 text-sm placeholder:text-sm"
        />
        <FormInput
          registration={register(`mobile`)}
          error={errors.mobile}
          placeholder="Téléphone portable"
          className="flex-1 text-sm placeholder:text-sm"
        />
      </div>

      <FormInput
        registration={register(`notes`)}
        error={errors.notes}
        placeholder="Informations complémentaires"
        className="text-sm placeholder:text-sm"
      />

      <div className="flex items-start justify-between gap-2 w-full mt-4">
        <IconColorButton
          type="button"
          name="Annuler"
          className=""
          onClick={() => handleClose()}
        />
        <IconColorButton
          type="submit"
          name="Enregistrer"
          variant="default"
          icon="fa-download"
          className=""
        />
      </div>
    </form>
  );
};

export default ContactForm;

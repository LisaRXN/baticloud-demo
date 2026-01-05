import { useTokenProvider } from "@/components/providers/token-provider";
import { useQueryClient } from "@tanstack/react-query";
import { RefObject, useState } from "react";
import FormInput from "../../new-customer/_components/FormInput";
import FormCheckbox from "../../new-customer/_components/FormCheckbox";
import { Contact, Customer } from "@/core/domain/entities/customer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ContactFormValues, ContactSchema } from "@/schemas/contact.schema";
import FormTextArea from "@/components/form/FormTextArea";
import IconColorButton from "@/components/button/IconColorButton";
import { updateCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";

interface EditContactModalProps {
  customer: Customer;
  contact: Contact;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditContactModal = ({
  customer,
  contact,
  dialogRef,
  handleCloseModal,
}: EditContactModalProps) => {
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
    resolver: zodResolver(ContactSchema),
    mode: "onSubmit",
    defaultValues: {
      id: contact.id ?? "",
      firstName: contact.firstName ?? "",
      lastName: contact.lastName ?? "",
      title: contact.title ?? "",
      email: contact.email ?? "",
      phone: contact.phone ?? "",
      mobile: contact.mobile ?? "",
      isPrimary: contact.isPrimary ?? false,
      notes: contact.notes ?? "",
      updatedAt: contact.updatedAt ?? Date.now().toString(),
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    console.log("Customer Form send with", data);
    if (!isDirty) {
      return;
    }
    setIsLoading(true);
    const contacts = customer.contacts.map((a) =>
      a.id === contact.id ? data : a
    );

    if (data.isPrimary) {
      contacts.forEach((a) => {
        a.isPrimary = a.id === contact.id;
      });
    }

    try {
      await updateCustomerFn(getToken, { ...customer, contacts });
      queryClient.invalidateQueries({ queryKey: ["customer", customer.id] });
      dialogRef.current?.close();
      toast.success("Le contact a été modifié !");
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
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2"
        >
          ✕
        </button>
        <div className="p-5">
          <h3 className="font-bold text-lg mb-4">Editer le contact</h3>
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
                registration={register("firstName")}
                placeholder="Prénom"
                className="flex-1 text-sm"
                required
                error={errors.firstName}
                editValue={watch("firstName")}
              />
              <FormInput
                registration={register("lastName")}
                placeholder="Nom"
                className="flex-1 text-sm"
                required
                error={errors.lastName}
                editValue={watch("lastName")}
              />
              <FormInput
                registration={register("title")}
                placeholder="Fonction"
                className="text-sm"
                error={errors.title}
                editValue={watch("title")}
              />
              <FormInput
                registration={register("email")}
                placeholder="Email"
                className="text-sm"
                required
                error={errors.email}
                editValue={watch("email")}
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
                required
                error={errors.mobile}
                editValue={watch("mobile")}
              />
            </div>
            <FormTextArea
              registration={register("notes")}
              placeholder="notes"
              rows={3}
              className="text-sm"
              error={errors.notes}
              editValue={watch("notes")}
            />
            <div className="flex flex-col gap-3 py-2">
              <FormCheckbox
                registration={register(`isPrimary`)}
                label="Définir ce contact comme contact principal"
                className="flex items-center justify-start gap-2"
                checked={watch("isPrimary")}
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

export default EditContactModal;

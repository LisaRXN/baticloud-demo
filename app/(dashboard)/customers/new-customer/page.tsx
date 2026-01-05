"use client";

import { CustomerFormValues, CustomerSchema } from "@/schemas/customer.schema";
import CustomerFormTitle from "./_components/CustomerFormTitle";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import FormInput from "./_components/FormInput";
import FormSelect from "./_components/FormSelect";
import { Address, Contact } from "@/core/domain/entities/customer";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import { useTokenProvider } from "@/components/providers/token-provider";
import FormCheckbox from "./_components/FormCheckbox";
import { useQueryClient } from "@tanstack/react-query";
import { createCustomerFn } from "@/core/infrastructure/gateways/customer.gateway";
import { AddressService } from "@/core/services/address.service";

const NewCustomerPage = () => {
  const { getToken } = useTokenProvider();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const addressService = useMemo(() => new AddressService(), []);
  const queryClient = useQueryClient();

  const emptyAddress: Address = {
    id: null,
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    isDefault: false,
    createdAt: null,
    updatedAt: null,
  };

  const emptyContact: Contact = {
    id: null,
    firstName: "",
    lastName: "",
    title: "",
    email: "",
    phone: "",
    mobile: "",
    isPrimary: false,
    notes: "",
    createdAt: null,
    updatedAt: null,
  };

  //Déclaration du form principal
  const {
    register,
    setValue,
    watch,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CustomerSchema),
    defaultValues: {
      addresses: [emptyAddress],
      contacts: [],
    },
    mode: "onSubmit",
  });

  //Déclaration des champs des adresses
  const {
    fields: addressFields,
    append: appendAddress,
    remove: removeAddress,
  } = useFieldArray({
    control,
    name: "addresses",
  });

  //Déclaration des champs des contacts
  const {
    fields: contactFields,
    append: appendContact,
    remove: removeContact,
  } = useFieldArray({
    control,
    name: "contacts",
  });

  const addresses = watch("addresses");

  const onSubmit = (data: CustomerFormValues) => {
    console.log("Customer Form send with", data);
    try {
      createCustomerFn(getToken, data);
      setIsLoading(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      router.push("/customers");
    }
  };

  //Ne garder qu'une adresse par défault
  const toggleIsDefaultAddress = (index: number) => {
    addressService.toggleIsDefaultAddress(index, addresses, setValue);
  };

  //Ne proposer qu'une adresse principale en option
  const handleOptionsAddressTypes = (
    addresses: Address[] | undefined,
    index: number
  ) => {
    return addressService.handleOptionsAddressTypes(addresses, index);
  };

  //Définir la première adresse comme principal et isDefault
  useEffect(() => {
    addressService.handleDefaultAddress(addresses, setValue);
  }, [addresses, setValue, addressService]);

  if (isLoading) {
    return <Spinner text="Client est en cours de création..." />;
  }

  if (error) {
    <div>{error}</div>;
  }
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-5 flex flex-col gap-4 items-start justify-start min-h-screen bg-mybackground"
    >
      <div className="flex justify-between w-full">
        <h1 className="self-start text-[22px] font-semibold font-jakarta mb-2">
          Nouveau client
        </h1>
        <button
          type="submit"
          className="self-end bg-gradient-to-r from-mypurple to-mypurple2 text-white text-sm font-bold p-2 rounded-lg hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
        >
          <i className="fa-solid fa-cloud-arrow-up mr-2"></i>
          Enregistrer
        </button>
      </div>

      <div className="w-full grid lg:grid-cols-2 rounded-xl  border border-zinc-300 bg-white divide-y  lg:divide-y-0 lg:divide-x divide-zinc-300">
        <div className="flex flex-col gap-2 p-5">
          <CustomerFormTitle title="Informations client" icon="fa-user" />
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-start gap-2 ">
              <FormSelect
                registration={register("customerType")}
                error={errors.customerType}
                options={[
                  { value: "individual", label: "Individuel" },
                  { value: "business", label: "Entreprise" },
                ]}
                placeholder="Type"
                isFloating={true}
                className="min-w-[120px] text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("name")}
                error={errors.name}
                placeholder="Nom"
                required
                className="flex-1 text-sm placeholder:text-sm"
              />
            </div>
            <FormInput
              registration={register("website")}
              error={errors.website}
              placeholder="Site web : https://..."
              className="flex-1 text-sm placeholder:text-sm"
            />
            {/* Information de contact  */}
            <h2 className="font-semibold text-[16px] mt-2">
              Information de contact
            </h2>
            <div className="flex items-start justify-start gap-2">
              <FormInput
                registration={register("email")}
                type="email"
                error={errors.email}
                placeholder="Email"
                className="flex-1 text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("fax")}
                type="tel"
                error={errors.fax}
                placeholder="Fax"
                className="flex-1 text-sm placeholder:text-sm"
              />
            </div>
            <div className="flex items-start justify-start gap-2">
              <FormInput
                registration={register("mobile")}
                error={errors.mobile}
                placeholder="Téléphone mobile"
                className="flex-1 text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("phone")}
                type="tel"
                error={errors.phone}
                placeholder="Téléphone fixe"
                className="flex-1 text-sm placeholder:text-sm"
              />
            </div>
            {/* Information de facturation  */}
            <h2 className="font-semibold text-[16px] mt-2">
              Information de facturation
            </h2>
            <FormInput
              registration={register("siret")}
              error={errors.siret}
              placeholder="Numéro de Siret"
              className="text-sm placeholder:text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <FormInput
                registration={register("taxId")}
                error={errors.taxId}
                placeholder="Numéro de TVA"
                className="text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("customerNumber")}
                error={errors.customerNumber}
                placeholder="Numéro de client"
                className="text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("paymentTerms", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                type="number"
                error={errors.paymentTerms}
                placeholder="Conditions de paiement"
                className="text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("creditLimit", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                type="number"
                error={errors.creditLimit}
                placeholder="Limite de crédit"
                className="text-sm placeholder:text-sm"
              />
            </div>
            {/* Détails de l’activité */}
            <h2 className="font-semibold text-[16px] mt-2">
              Détails de l’activité
            </h2>
            <FormInput
              registration={register("industry")}
              error={errors.industry}
              placeholder="Type d'activité"
              className="flex-1 text-sm placeholder:text-sm"
            />
            <FormInput
              registration={register("notes")}
              error={errors.notes}
              placeholder="Détails supplémentaires"
              className="flex-1 text-sm placeholder:text-sm"
            />
          </div>
        </div>
        <div className="p-5 flex flex-col gap-2">
          <CustomerFormTitle
            title="Adresses et contacts associés"
            icon="fa-home"
          />
          <div className="flex flex-col gap-5 w-full mb-1">
            {addressFields.map((field, index) => (
              <div key={field.id} className="space-y-2">
                <div className="flex items-center justify-between mt-2">
                  <h2 className="font-semibold text-[16px]">
                    Adresse n°{index + 1}
                  </h2>
                  {addressFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAddress(index)}
                      className="self-start flex items-center justify-center gap-1  p-1.5 text-pink-500 text-xs border border-zinc-300 rounded-lg hover:bg-pink-500 hover:border-pink-500 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  )}
                </div>

                <div className="flex items-start gap-2 w-full">
                  <FormSelect
                    registration={register(`addresses.${index}.addressType`)}
                    error={errors.addresses?.[index]?.addressType}
                    options={handleOptionsAddressTypes(addresses, index)}
                    className="min-w-[120px] text-sm placeholder:text-sm"
                    isFloating={true}
                  />
                  <FormInput
                    registration={register(`addresses.${index}.addressLine1`)}
                    error={errors.addresses?.[index]?.addressLine1}
                    placeholder="Nom de la rue"
                    required
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                </div>
                <FormInput
                  registration={register(`addresses.${index}.addressLine2`)}
                  error={errors.addresses?.[index]?.addressLine2}
                  placeholder="Complément d'adresse"
                  className="w-full text-sm placeholder:text-sm"
                />
                <div className="grid grid-cols-2 items-start gap-2 w-full">
                  <FormInput
                    registration={register(`addresses.${index}.city`)}
                    error={errors.addresses?.[index]?.city}
                    placeholder="Ville"
                    required
                    className="text-sm placeholder:text-sm"
                  />
                  <FormInput
                    registration={register(`addresses.${index}.postalCode`)}
                    error={errors.addresses?.[index]?.postalCode}
                    placeholder="Code Postal"
                    className="text-sm placeholder:text-sm"
                  />

                  <FormInput
                    registration={register(`addresses.${index}.state`)}
                    error={errors.addresses?.[index]?.state}
                    placeholder="Région"
                    className="text-sm placeholder:text-sm"
                  />
                  <FormInput
                    registration={register(`addresses.${index}.country`)}
                    error={errors.addresses?.[index]?.country}
                    placeholder="Pays"
                    required
                    className="text-sm placeholder:text-sm"
                  />
                </div>
                <FormCheckbox
                  registration={register(`addresses.${index}.isDefault`)}
                  label="Définir cette adresse comme adresse par défaut"
                  className="flex items-center justify-start gap-2"
                  onChange={() => toggleIsDefaultAddress(index)}
                  checked={addresses?.length === 1 ? true : false}
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => appendAddress(emptyAddress)}
            className="self-start flex items-center justify-center gap-1  p-1.5 px-2 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <i className="fa-solid fa-plus" />
            <p className="font-semibold">Ajouter une adresse</p>
          </button>
          {/* Ajouter un contact */}
          <hr className="border-none bg-zinc-300 h-[1px] mt-2" />
          <div className="flex flex-col gap-5 w-full">
            {contactFields.map((field, index) => (
              <div key={field.id} className="space-y-2">
                <div className="flex items-start justify-between mt-2">
                  <h2 className="font-semibold text-[16px]">
                    Contact n°{index + 1}
                  </h2>
                  {contactFields.length >= 1 && (
                    <button
                      type="button"
                      onClick={() => removeContact(index)}
                      className="self-start flex items-center justify-center gap-1  p-1.5 text-pink-500 text-xs border border-zinc-300 rounded-lg hover:bg-pink-500 hover:border-pink-500 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  )}
                </div>

                <div className="flex items-start gap-2 w-full">
                  <FormInput
                    registration={register(`contacts.${index}.firstName`)}
                    error={errors.contacts?.[index]?.firstName}
                    placeholder="Prénom"
                    required
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                  <FormInput
                    registration={register(`contacts.${index}.lastName`)}
                    error={errors.contacts?.[index]?.lastName}
                    placeholder="Nom"
                    required
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                </div>
                <FormInput
                  registration={register(`contacts.${index}.title`)}
                  error={errors.contacts?.[index]?.title}
                  placeholder="Fonction"
                  className="text-sm placeholder:text-sm"
                />
                <FormInput
                  registration={register(`contacts.${index}.email`)}
                  error={errors.contacts?.[index]?.email}
                  placeholder="Email"
                  className="text-sm placeholder:text-sm"
                />
                <div className="grid grid-cols-2 items-start gap-2 w-full">
                  <FormInput
                    registration={register(`contacts.${index}.phone`)}
                    error={errors.contacts?.[index]?.phone}
                    placeholder="Téléphone fixe"
                    className="text-sm placeholder:text-sm"
                  />

                  <FormInput
                    registration={register(`contacts.${index}.mobile`)}
                    error={errors.contacts?.[index]?.mobile}
                    placeholder="Téléphone portable"
                    className="text-sm placeholder:text-sm"
                  />
                </div>
                <FormInput
                  registration={register(`contacts.${index}.notes`)}
                  error={errors.contacts?.[index]?.notes}
                  placeholder="Informations complémentaires"
                  className="text-sm placeholder:text-sm"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => appendContact(emptyContact)}
            className="self-start flex items-center justify-center gap-1  p-1.5 px-2 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <i className="fa-solid fa-plus" />
            <p className="font-semibold">Ajouter un contact</p>
          </button>
        </div>
      </div>
    </form>
  );
};

export default NewCustomerPage;

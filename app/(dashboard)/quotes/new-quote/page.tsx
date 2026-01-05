"use client";

import { useTokenProvider } from "@/components/providers/token-provider";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import FormInput from "../../customers/new-customer/_components/FormInput";
import { QuoteFormValues, QuoteSchema } from "@/schemas/quote.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import IconColorButton from "@/components/button/IconColorButton";
import AddButton from "@/components/button/AddButton";
import FormTextArea from "@/components/form/FormTextArea";
import CustomerInput from "@/components/form/CustomerInput";
import { createQuoteFn } from "@/core/infrastructure/gateways/quote.gateway";
import ProductInputScroll from "@/components/form/ProductInputScroll";
import Spinner from "@/components/Spinner";
import FormSelect from "../../customers/new-customer/_components/FormSelect";
import { QuotesService } from "@/core/services/quotes.service";
import priceFormat from "../../../../core/utils/priceFormat";
import { getCustomerByIdFn } from "@/core/infrastructure/gateways/customer.gateway";

const NewQuotePage = () => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const router = useRouter();
  const quotesService = new QuotesService();
  const [isError, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const day = new Date().toISOString().split("T")[0];

  const emptyLineItem = {
    title: "",
    lineItemType: "",
    productId: "",
    description: "",
    unitOfMeasure: "N/A",
    taxType: "STANDARD" as "STANDARD" | "REDUCED" | "SUPER_REDUCED" | "EXEMPT",
    quantity: 0,
    unitPrice: 0,
    sortOrder: 0,
  };

  // Déclaration du form principal
  const {
    register,
    setValue,
    watch,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(QuoteSchema),
    mode: "onSubmit",
    defaultValues: {
      customerId: "",
      customerAddressId: "",
      lineItems: [emptyLineItem],
      title: "",
      description: "",
      quoteDate: day,
      validUntil: "",
      status: "draft",
      notes: "",
      internalNotes: "",
      subtotalAmount: 0,
      taxAmount: 0,
      totalAmount: 0,
    },
  });

  // Déclaration des champs des adresses
  const {
    fields: itemsFields,
    append: appendItem,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: "lineItems",
  });

  // Watchers
  const customerId = watch("customerId");
  const items = watch("lineItems");
  const percent = watch("depositPercentage");

  // Fetch Customer information
  const { data: customer } = useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => getCustomerByIdFn(getToken, customerId),
    enabled: !!customerId,
  });

  useEffect(() => {
    if (customer) {
      setValue("customerAddressId", customer.addresses[0].id ?? "");
    }
  }, [customer, setValue]);

  // Envoi du form
  const onSubmit = async (data: QuoteFormValues) => {
    console.log("QUOTE SEND WITH", data);
    setIsLoading(true);
    try {
      await createQuoteFn(getToken, data);
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
      router.push("/quotes");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  // Calculs
  const handleTotal = (index: number) => {
    const cost = watch(`lineItems.${index}.unitPrice`);
    const quantity = watch(`lineItems.${index}.quantity`);
    return quotesService.totalItem(cost, quantity);
  };

  const totalPrice = () => {
    return items ? quotesService.totalPrice(items) : 0;
  };

  const accountPrice = () => {
    const total = totalPrice();
    return percent && total ? quotesService.accountPrice(total, percent) : 0;
  };

  const taxRate = (index: number) => {
    const taxType = watch(`lineItems.${index}.taxType`);
    return quotesService.taxRate(taxType);
  };

  if (isLoading) {
    return (
      <div className=" h-[calc(100vh-80px)] w-full flex items-center justify-center m-auto">
        <Spinner text="Enregistrement du devis..." />;
      </div>
    );
  }

  if (isError) return <p>Erreur : {isError}</p>;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-5 flex flex-col gap-4 items-start justify-start min-h-screen bg-mybackground"
      >
        <div className="flex justify-between w-full">
          <h1 className="self-start text-[22px] font-semibold font-jakarta mb-2">
            Nouveau devis
          </h1>
        </div>
        {isError && (
          <p className="text-rose-500 text-sm mt-4">Une erreur est survenue</p>
        )}
        <div className="bg-white rounded-xl w-full border border-zinc-300">
          {/* ---------------- Informations sur l'intervention ---------------- */}
          <div className="w-full grid lg:grid-cols-[1.5fr_1fr] divide-y  lg:divide-y-0 lg:divide-x  divide-zinc-300">
            <div className="flex flex-col gap-5 p-5 w-full">
              {/* ------------- Customer ------------- */}
              <div className="flex flex-col gap-4 w-full">
                <div className="flex items-center justify-between">
                  <CustomerFormTitle
                    title="Informations sur le client"
                    icon="fa-user"
                  />
                  {/* {customerId !== "" && (
                  <AddButton
                    name="Info client"
                    onClick={() => handleOpenModal()}
                  />
                )} */}
                </div>
                <CustomerInput<QuoteFormValues>
                  registration={register("customerId")}
                  error={errors.customerId}
                  setValue={setValue}
                  required={true}
                />
              </div>
              {/* ------------- Intervention ------------- */}
              <div className="flex flex-col gap-4 w-full">
                <CustomerFormTitle
                  title="Informations sur l'intervention"
                  icon="fa-screwdriver-wrench"
                />
                <div className="flex flex-col gap-2">
                  <FormInput
                    registration={register("title")}
                    error={errors.title}
                    placeholder="Titre de l'intervention"
                    required
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
              <CustomerFormTitle title="Détails" icon="fa-home" />
              {customer && (
                <div className="flex flex-col gap-4 text-sm">
                  <div className="">
                    <span className="font-semibold">Adresse</span>
                    <p>
                      {
                        customer.addresses.find((a) => a.isDefault)
                          ?.addressLine1
                      }
                    </p>
                    <p>{customer.addresses.find((a) => a.isDefault)?.city}</p>
                  </div>
                  <div className="">
                    <span className="font-semibold">Contact</span>
                    <p>
                      {customer.contacts.find((c) => c.isPrimary)?.firstName}{" "}
                      {customer.contacts.find((c) => c.isPrimary)?.lastName}
                    </p>
                    <p>
                      {customer.contacts.find((c) => c.isPrimary)?.mobile ??
                        customer.contacts.find((c) => c.isPrimary)?.phone}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
          <div className="p-5 flex flex-col gap-4">
            {/* ---------------- Description des prestations ---------------- */}
            <div className="flex w-full justify-between items-center">
              <CustomerFormTitle
                title="Description des prestations"
                icon="fa-toolbox"
              />
              <AddButton
                name="Ajouter une prestation"
                icon="fa-plus"
                onClick={() => appendItem(emptyLineItem)}
              />
            </div>
            {itemsFields.map((item, index) => (
              <div
                key={`lineItem-${index}`}
                className="p-5 bg-zinc-100 rounded-xl w-full flex flex-col gap-2"
              >
                <div className="flex w-full justify-between">
                  <div className="flex gap-2 items-center">
                    <i className="fa fa-solid fa-toolbox" />
                    <p className="font-semibold"> Prestation n°{index + 1}</p>
                  </div>
                  <AddButton
                    name="Supprimer"
                    icon="fa-trash"
                    variant="delete"
                    onClick={() => removeItem(index)}
                  />
                </div>
                <div className="flex gap-2 w-full">
                  <div className="flex-1">
                    <input
                      type="hidden"
                      value={index + 1}
                      {...register(`lineItems.${index}.sortOrder`)}
                    />
                    <ProductInputScroll<QuoteFormValues>
                      registration={register(`lineItems.${index}.lineItemType`)}
                      error={errors.lineItems?.[index]?.lineItemType}
                      setValue={setValue}
                      className="flex-1 bg-white"
                      index={index}
                      required
                    />
                  </div>
                  <div className="w-1/2 flex items-start gap-2">
                    <FormInput
                      type="number"
                      registration={register(`lineItems.${index}.quantity`, {
                        setValueAs: (v) => (v === "" ? undefined : Number(v)),
                      })}
                      error={errors.lineItems?.[index]?.quantity}
                      placeholder="Quantité"
                      editValue={watch(`lineItems.${index}.unitPrice`)}
                      required
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                    />
                    <FormInput
                      type="number"
                      registration={register(`lineItems.${index}.unitPrice`, {
                        setValueAs: (v) => (v === "" ? undefined : Number(v)),
                      })}
                      error={errors.lineItems?.[index]?.unitPrice}
                      placeholder="Prix unitaire"
                      editValue={watch(`lineItems.${index}.unitPrice`)}
                      required
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                    />
                    <FormSelect
                      registration={register(`lineItems.${index}.taxType`)}
                      error={errors.lineItems?.[index]?.taxType}
                      placeholder="Taxes"
                      options={[
                        { value: "STANDARD", label: "20%" },
                        { value: "REDUCED", label: "10%" },
                        { value: "SUPER_REDUCED", label: "5,5%" },
                        { value: "EXEMPT", label: "0%" },
                      ]}
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                      isFloating={true}
                    />
                    <input
                      type="hidden"
                      {...register(`lineItems.${index}.taxRate`, {
                        valueAsNumber: true,
                      })}
                      defaultValue={taxRate(index) ?? "20"}
                    />
                    <FormInput
                      placeholder="Total"
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                      disabled={true}
                      editValue={handleTotal(index)}
                      value={handleTotal(index)}
                    />
                  </div>
                </div>
                <FormTextArea
                  registration={register(`lineItems.${index}.description`)}
                  error={errors.lineItems?.[index]?.description}
                  placeholder="Description de la prestation"
                  className="w-full text-sm bg-white"
                  rows={4}
                  editValue={watch(`lineItems.${index}.description`)}
                  required
                />
              </div>
            ))}
          </div>
          <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
          {/* ---------------- Details du paiement ---------------- */}
          <div className="p-5 flex flex-col gap-4">
            <div className="flex w-full justify-between items-center">
              <CustomerFormTitle
                title="Details du paiement"
                icon="fa-credit-card"
              />
            </div>
            <div className="w-full flex items-start gap-2">
              <FormSelect
                registration={register("paymentTerms")}
                error={errors.paymentTerms}
                placeholder="Terme de paiement"
                options={[
                  { value: "DAYS_30", label: "30 jours" },
                  {
                    value: "DAYS_30_END_OF_MONTH",
                    label: "30 jours fin de mois",
                  },
                  { value: "ON_RECEIPT", label: "À réception" },
                  { value: "CASH", label: "Comptant" },
                ]}
                className="flex-1 text-sm placeholder:text-sm bg-white"
                isFloating={true}
              />
              <FormInput
                registration={register("depositPercentage", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                placeholder="Acompte demandé (en %)"
                type="number"
                className="flex-1 text-sm placeholder:text-sm bg-white"
              />
            </div>
            <div className="w-full flex items-start gap-2">
              <FormInput
                registration={register("quoteDate")}
                placeholder="Devis émis le"
                type="date"
                className="flex-1 text-sm placeholder:text-sm bg-white"
                editValue={true}
              />
              <FormInput
                registration={register("validUntil")}
                placeholder="Devis valable jusqu'au"
                type="date"
                className="flex-1 text-sm placeholder:text-sm bg-white"
                editValue={true}
              />
            </div>
          </div>
          <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
          {/* ---------------- notes internes et pièces jointes ---------------- */}
          <div className="p-5 flex flex-col gap-4">
            <div className="flex w-full justify-between items-center">
              <CustomerFormTitle
                title="notes internes et pièces jointes"
                icon="fa-pen"
              />
            </div>
            <FormTextArea
              registration={register("internalNotes")}
              error={errors.internalNotes}
              placeholder="Notes"
              className="w-full text-sm bg-white"
              rows={3}
            />
          </div>

          <div className="p-5">
            <div className="p-5 px-10 bg-zinc-100 rounded-xl w-full flex flex-col gap-4">
              <ul className="w-1/4 self-end flex flex-col gap-3">
                <li className="flex items-center justify-between text-sm">
                  <span className="">Acompte demandé</span>
                  <span className="flex-1 mx-2 border-b border-dotted border-black mt-2"></span>
                  <span className="f">{priceFormat(accountPrice())}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">Total</span>
                  <span className="flex-1 mx-2 border-b border-dotted border-black mt-2"></span>
                  <span className="font-bold">{priceFormat(totalPrice())}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex justify-between items-center w-full p-5">
            <IconColorButton name="Annuler" />
            <IconColorButton
              type="submit"
              name="Enregistrer"
              variant="default"
              icon="fa-download"
              disabled={isLoading}
            />
          </div>
        </div>
      </form>
    </>
  );
};

export default NewQuotePage;

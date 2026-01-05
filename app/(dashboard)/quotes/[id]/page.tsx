"use client";

import {
  ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTokenProvider } from "@/components/providers/token-provider";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import FormInput from "../../customers/new-customer/_components/FormInput";
import FormTextArea from "@/components/form/FormTextArea";
import IconColorButton from "@/components/button/IconColorButton";
import AddButton from "@/components/button/AddButton";
import ProductInputScroll from "@/components/form/ProductInputScroll";
import {
  deleteLineItemFn,
  getQuoteByIdFn,
  updateQuoteFn,
} from "@/core/infrastructure/gateways/quote.gateway";
import QuoteDropdown from "../_components/QuoteDropdown";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import JobStatus from "@/components/status/JobStatus";
import FormSelect from "../../customers/new-customer/_components/FormSelect";
import {
  QuoteUpdateFormValues,
  QuoteUpdateSchema,
} from "@/schemas/quoteUpdate.schema";
import { StatusService } from "@/core/services/status.service";
import priceFormat from "@/core/utils/priceFormat";
import { QuotesService } from "@/core/services/quotes.service";
import { useCustomer } from "@/core/hooks/use-customers";
import QuoteView from "../_components/QuoteView";
import QuoteAttachment from "../_components/QuoteAttachment";
import Link from "next/link";

const QuotePage = () => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const params = useParams();
  const { id } = params;
  const quoteId = id as string;
  const quotesService = new QuotesService();
  const statusService = new StatusService();
  const statusOptions = statusService.getQuoteStatusOptions();
  const taxOptions = quotesService.getTaxOptions();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [isError, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Fetch quote data
  const { data: quote, isFetching } = useQuery({
    queryKey: ["quote", quoteId],
    queryFn: () => getQuoteByIdFn(getToken, quoteId),
  });

  const emptyLineItem = useMemo(() => {
    return {
      id: "",
      lineItemType: "",
      title: "",
      productId: "",
      description: "",
      quantity: 0,
      unitPrice: 0,
      unitOfMeasure: "N/A",
      taxType: "STANDARD" as
        | "STANDARD"
        | "REDUCED"
        | "SUPER_REDUCED"
        | "EXEMPT",
      taxRate: 20,
      sortOrder: 0,
    };
  }, []);

  // React Hook Form
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<QuoteUpdateFormValues>({
    resolver: zodResolver(QuoteUpdateSchema),
    mode: "onSubmit",
  });

  // Line items
  const {
    fields: itemsFields,
    append: appendItem,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: "lineItems",
  });

  // Fetch customer info
  const { data: customer } = useCustomer(getToken, quote?.customerId);

  const handleReset = useCallback(() => {
    if (quote) {
      reset({
        lineItems: quote.lineItems ?? [emptyLineItem],
        title: quote.title ?? "",
        description: quote.description ?? "",
        quoteDate: quote.quoteDate ?? "",
        validUntil: quote.validUntil ?? "",
        status: quote.status ?? "draft",
        notes: quote.notes ?? "",
        internalNotes: quote.internalNotes ?? "",
      });
    }
  }, [quote, emptyLineItem, reset]);

  // Fill form once quote data is loaded
  useEffect(() => {
    handleReset();
  }, [handleReset]);

  const handleLineItemDelete = async (index: number) => {
    const id = watch(`lineItems.${index}.id`);
    if (!id) {
      removeItem(index);
      return;
    }
    try {
      removeItem(index);
      await deleteLineItemFn(getToken, id);
      queryClient.invalidateQueries({ queryKey: ["quote", quoteId] });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const onSubmit = async (data: QuoteUpdateFormValues) => {
    if (!isDirty) {
      toast.info("Aucune modification détectée");
      return;
    }
    setIsLoading(true);
    try {
      await updateQuoteFn(getToken, data, quoteId);
      toast.success("Le devis a bien été mis à jour !");
      queryClient.invalidateQueries({ queryKey: ["quote", quoteId] });
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTotal = (index: number) => {
    const cost = watch(`lineItems.${index}.unitPrice`);
    const quantity = watch(`lineItems.${index}.quantity`);
    return quantity && cost ? quantity * cost : 0;
  };

  useClickOutside(
    dropdownRef,
    () => setDropdownVisible(false),
    ".dropdown-btn"
  );

  if (isFetching || isLoading) {
    return (
      <div className="h-[calc(100vh-80px)] w-full flex items-center justify-center m-auto">
        <Spinner text="Chargement du devis..." />
      </div>
    );
  }

  const onOptionChange = (e: ChangeEvent<HTMLSelectElement>, index: number) => {
    const taxType = e.target.value as
      | "STANDARD"
      | "REDUCED"
      | "SUPER_REDUCED"
      | "EXEMPT";
    const taxRate = quotesService.taxRate(taxType);
    setValue(`lineItems.${index}.taxType`, taxType);
    setValue(`lineItems.${index}.taxRate`, taxRate);
  };


  if (isError) return <p>Erreur : {isError}</p>;
  if (!quote) return <p>Aucun devis trouvé.</p>;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-5 flex flex-col gap-4 items-start justify-start min-h-screen bg-mybackground"
    >
      <div className="flex justify-between w-full">
        <h1 className="self-start text-[22px] font-semibold font-jakarta mb-2">
          Devis #{quote?.quoteNumber ?? quoteId} pour{" "}
          <Link className="underline" href={`/customers/${quote.customerId}`}>
            {quote?.customerName}
          </Link>
        </h1>
        <div className="flex items-center gap-2">
          <IconColorButton
            type="button"
            name={isEditing ? "Annuler" : "Éditer"}
            icon={isEditing ? "fa-xmark" : "fa-pen"}
            onClick={() => {
              handleReset();
              setIsEditing(!isEditing);
            }}
          />
          <div className="relative">
            <IconColorButton
              type="button"
              name="Plus d'actions"
              icon="fa-ellipsis"
              onClick={() => setDropdownVisible(!dropdownVisible)}
              className="dropdown-btn"
            />
            {quoteId && dropdownVisible && (
              <QuoteDropdown
                quote={quote}
                id={quoteId}
                ref={dropdownRef}
                position="top-10 rigth-2"
              />
            )}
          </div>
          <IconColorButton
            type="submit"
            name="Enregistrer"
            variant="default"
            icon="fa-cloud-arrow-up"
            disabled={!isEditing}
          />
        </div>
      </div>

      {isError && (
        <p className="text-rose-500 text-sm mt-4">Une erreur est survenue</p>
      )}

      {isEditing ? (
        <div className="bg-white rounded-xl w-full border border-zinc-300">
          {/* ---------------- Informations Client ---------------- */}
          <div className="w-full grid lg:grid-cols-[1.5fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-zinc-300">
            <div className="flex flex-col gap-4 p-5 w-full">
              <div className="flex items-center justify-between">
                <CustomerFormTitle
                  title="Informations sur l'intervention"
                  icon="fa-screwdriver-wrench"
                />
                {quote && <JobStatus status={quote?.status} />}
              </div>
              <div className="flex flex-col gap-2 text-sm w-full">
                <FormInput
                  registration={register("title")}
                  error={errors.title}
                  placeholder="Titre du devis"
                  editValue={watch("title")}
                  required
                  disabled={!isEditing}
                  className="flex-1 text-sm placeholder:text-sm"
                />
                <FormSelect
                  registration={register("status")}
                  error={errors.status}
                  placeholder="Statut"
                  options={statusOptions}
                  className="flex-1 text-sm placeholder:text-sm bg-white"
                  disabled={!isEditing}
                  isFloating={true}
                />
                <div className="flex gap-2 w-full">
                  <FormInput
                    registration={register("quoteDate")}
                    error={errors.quoteDate}
                    type="date"
                    placeholder="Date d'émission"
                    editValue={true}
                    required
                    disabled={!isEditing}
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                  <FormInput
                    registration={register("validUntil")}
                    error={errors.validUntil}
                    type="date"
                    placeholder="Valide jusqu'au"
                    editValue={true}
                    required
                    disabled={!isEditing}
                    className="flex-1 text-sm placeholder:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
              <CustomerFormTitle title="Détails" icon="fa-home" />
              {customer && (
                <div className="flex flex-col gap-4 text-sm">
                  <div>
                    <span className="font-semibold">Adresse</span>
                    <p>
                      {
                        customer.addresses.find((a) => a.isDefault)
                          ?.addressLine1
                      }
                    </p>
                    <p>{customer.addresses.find((a) => a.isDefault)?.city}</p>
                  </div>
                  <div>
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

          {/* ---------------- Prestations ---------------- */}
          <div className="p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <CustomerFormTitle
                title="Description des prestations"
                icon="fa-toolbox"
              />
              {isEditing && (
                <AddButton
                  name="Ajouter une prestation"
                  icon="fa-plus"
                  onClick={() =>
                    appendItem({
                      ...emptyLineItem,
                      sortOrder: itemsFields.length + 1,
                    })
                  }
                />
              )}
            </div>

            {itemsFields.map((item, index: number) => (
              <div
                key={item.id}
                className="p-5 bg-zinc-100 rounded-xl w-full flex flex-col gap-2"
              >
                <div className="flex w-full justify-between">
                  <div className="flex gap-2 items-center">
                    <i className="fa fa-solid fa-toolbox" />
                    <p className="font-semibold">Prestation n°{index + 1}</p>
                  </div>
                  {isEditing && (
                    <div className="flex gap-2">
                      <AddButton
                        name="Supprimer"
                        icon="fa-trash"
                        variant="delete"
                        onClick={() => handleLineItemDelete(index)}
                      />
                      <AddButton
                        name="Enregistrer"
                        icon="fa-download"
                        onClick={handleSubmit(onSubmit)}
                      />
                    </div>
                  )}
                </div>

                <div className="flex flex-col lg:flex-row gap-2 w-full">
                  <div className="flex-1">
                    <ProductInputScroll<QuoteUpdateFormValues>
                      registration={register(`lineItems.${index}.title`)}
                      error={errors.lineItems?.[index]?.title}
                      setValue={setValue}
                      editValue={watch(`lineItems.${index}.title`)}
                      className="flex-1 bg-white"
                      index={index}
                      required
                      disabled={!isEditing}
                      productId={item.productId}
                    />
                  </div>
                  <div className="w-full lg:w-1/2 flex flex-col lg:flex-row items-start gap-2">
                    <FormInput
                      type="number"
                      step="any"
                      registration={register(`lineItems.${index}.quantity`, {
                        setValueAs: (v) => (v === "" ? undefined : Number(v)),
                      })}
                      error={errors.lineItems?.[index]?.quantity}
                      placeholder="Quantité"
                      required
                      disabled={!isEditing}
                      editValue={watch(`lineItems.${index}.quantity`)}
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                    />
                    <FormInput
                      registration={register(
                        `lineItems.${index}.unitOfMeasure`
                      )}
                      error={errors.lineItems?.[index]?.unitOfMeasure}
                      placeholder="Unité"
                      required
                      disabled={!isEditing}
                      editValue={
                        watch(`lineItems.${index}.unitOfMeasure`) ?? "N/A"
                      }
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                    />
                    <FormInput
                      type="number"
                      registration={register(`lineItems.${index}.unitPrice`, {
                        setValueAs: (v) => (v === "" ? undefined : Number(v)),
                      })}
                      error={errors.lineItems?.[index]?.unitPrice}
                      placeholder="Prix"
                      step="0.01"
                      required
                      disabled={!isEditing}
                      editValue={true}
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                    />
                    <FormSelect
                      registration={register(`lineItems.${index}.taxType`)}
                      error={errors.lineItems?.[index]?.taxType}
                      placeholder="Taxes"
                      options={taxOptions}
                      className="flex-1 w-full text-sm placeholder:text-sm bg-white"
                      disabled={!isEditing}
                      isFloating={true}
                      onChange={(e) => onOptionChange(e, index)}
                    />
                    <input
                      type="hidden"
                      {...register(`lineItems.${index}.taxRate`, {
                        valueAsNumber: true,
                      })}
                    />
                    <FormInput
                      placeholder="Total"
                      className="flex-1 text-sm placeholder:text-sm bg-white"
                      disabled
                      editValue={true}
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
                  disabled={!isEditing}
                />
              </div>
            ))}
          </div>
          {/* ---------------- Notes et pièces jointes ---------------- */}
          <QuoteAttachment
            isEditing={isEditing}
            register={register}
            watch={watch}
            errors={errors}
            quoteId={quoteId}
          />
        </div>
      ) : (
        <QuoteView quote={quote} />
      )}
      <div className="p-5 px-10 bg-zinc-100 rounded-xl w-full flex flex-col gap-2">
        <ul className="w-1/3 self-end flex flex-col gap-3">
          <li className="flex items-center justify-between text-sm">
            <span className="">Sous-total</span>
            <span className="flex-1 mx-2 border-b border-dotted border-black mt-2"></span>
            <span className="">{priceFormat(quote?.subtotalAmount)}</span>
          </li>
          <li className="flex items-center justify-between text-sm">
            <span className="">TVA</span>
            <span className="flex-1 mx-2 border-b border-dotted border-black mt-2"></span>
            <span className="">{priceFormat(quote?.taxAmount)}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="">Total TTC</span>
            <span className="flex-1 mx-2 border-b border-dotted border-black mt-2"></span>
            <span className="font-bold">{priceFormat(quote?.totalAmount)}</span>
          </li>
        </ul>
      </div>
    </form>
  );
};

export default QuotePage;

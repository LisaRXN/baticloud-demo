"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { JobFormValues, JobSchema } from "../../../../schemas/job.schema";
import FormInput from "../../customers/new-customer/_components/FormInput";
import FormTextArea from "@/components/form/FormTextArea";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useTokenProvider } from "@/components/providers/token-provider";
import CustomerInput from "@/components/form/CustomerInput";
import Checkbox from "@/components/form/Checkbox";
import RecurrenceSelect from "./_components/RecurrenceSelect";
import { useEffect, useRef, useState } from "react";
import { createJobFn } from "@/core/infrastructure/gateways/job.gateway";
import { useRouter } from "next/navigation";
import AddButton from "@/components/button/AddButton";
import ClientJobModal from "./_components/ClientJobModal";
import { getUsersFn } from "@/core/infrastructure/gateways/user.gateway";
import FetchNextPage from "@/components/button/FetchNextPage";
import Spinner from "@/components/Spinner";
import { getCustomerByIdFn } from "@/core/infrastructure/gateways/customer.gateway";

const NewJobPage = () => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isError, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  //Déclaration du form principal
  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(JobSchema),
    mode: "onSubmit",
    defaultValues: {
      customerId: "",
      jobAddressId: "",
      jobAddressStreet: "",
      jobAddressCity: "",
      jobAddressPostalCode: "",
      jobAddressCountry: "",
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      assignedUserIds: [],
      status: "DRAFT",
      notes: "",
      internalNotes: "",
    },
  });

  const customerId = watch("customerId");
  const addressId = watch("jobAddressId");

  console.log("CUSTOMER", customerId);

  //Fetch Customer information
  const { data: customer } = useQuery({
    queryKey: ["customer"],
    queryFn: () => getCustomerByIdFn(getToken, customerId),
    enabled: !!customerId,
  });

  //Fetch Users information
  const {
    data: users,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isUsersLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["users"],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getUsersFn({ getToken, pageParam }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: (previousData) => previousData, //évite les flash, garde les données en cache
  });

  useEffect(() => {
    if (customer) {
      setValue("jobAddressId", customer.addresses[0].id ?? "");
      setValue("jobAddressStreet", customer.addresses[0].addressLine1 ?? "");
      setValue("jobAddressCity", customer.addresses[0].city ?? "");
      setValue("jobAddressPostalCode", customer.addresses[0].postalCode ?? "");
      setValue("jobAddressCountry", customer.addresses[0].country ?? "");
      setValue("status", "DRAFT");
      setValue("notes", "");
      setValue("internalNotes", "");
    }
  }, [customer, setValue]);

  const onSubmit = async (data: JobFormValues) => {
    setIsLoading(true);
    try {
      await createJobFn(getToken, data);
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      router.push("/jobs");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = () => {
    dialogRef.current?.showModal();
  };
  
  const handleCloseModal = () => {
    dialogRef.current?.close();
  };

  if (isLoading || isUsersLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }

  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-5 flex flex-col gap-4 items-start justify-start min-h-screen bg-mybackground"
      >
        <input type="hidden" {...register("jobAddressId")}></input>
        <input type="hidden" {...register("jobAddressStreet")}></input>
        <input type="hidden" {...register("jobAddressCity")}></input>
        <input type="hidden" {...register("jobAddressPostalCode")}></input>
        <input type="hidden" {...register("jobAddressCountry")}></input>
        <input type="hidden" {...register("status")}></input>
        <input type="hidden" {...register("notes")}></input>
        <input type="hidden" {...register("internalNotes")}></input>

        <div className="flex justify-between w-full">
          <h1 className="self-start text-[22px] font-semibold font-jakarta mb-2">
            Nouvelle Intervention
          </h1>
          <button
            type="submit"
            disabled={isLoading}
            className="self-end bg-gradient-to-r from-mypurple to-mypurple2 text-white text-sm font-bold p-2 rounded-lg hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
          >
            <i className="fa-solid fa-cloud-arrow-up mr-2"></i>
            Enregistrer
          </button>
        </div>
        {isError && (
          <p className="text-rose-500 text-sm mt-4">Une erreur est survenue</p>
        )}
        <div className="bg-white rounded-xl w-full border border-zinc-300">
          {/* ---------------- Informations sur l'intervention ---------------- */}
          <div className="w-full grid lg:grid-cols-[1.5fr_1fr] divide-y  lg:divide-y-0 lg:divide-x  divide-zinc-300">
            <div className="flex flex-col gap-2 p-5 w-full">
              <div className="flex items-center justify-between">
                <CustomerFormTitle
                  title="Informations sur le client"
                  icon="fa-user"
                />
                {customerId !== "" && (
                  <AddButton
                    name="Info client"
                    onClick={() => handleOpenModal()}
                  />
                )}
              </div>
              <CustomerInput<JobFormValues>
                registration={register("customerId")}
                error={errors.customerId}
                setValue={setValue}
                required={true}
              />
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
                <FormTextArea
                  registration={register("description")}
                  error={errors.description}
                  placeholder="Description de l'intervention"
                  className="w-full text-sm"
                  rows={4}
                />
              </div>
            </div>
            <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
              <CustomerFormTitle title="Equipe" icon="fa-users" />
              <div className="flex flex-col gap-2 p-2 w-full max-h-[200px] overflow-y-scroll">
                {users?.pages[0].data.map((u) => (
                  <Checkbox
                    key={u.id}
                    id={u.id}
                    text={`${u.firstName} ${u.lastName}`}
                    registration={register("assignedUserIds")}
                  />
                ))}
              </div>
              <FetchNextPage
                hasNextPage={hasNextPage}
                fetchNextPage={fetchNextPage}
                isFetchingNextPage={isFetchingNextPage}
              />
            </div>
          </div>
          <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
          {/* ---------------- Planifier l'intervention ---------------- */}
          <div className="p-5 flex flex-col gap-4">
            <CustomerFormTitle
              title="Planifier l'intervention"
              icon="fa-calendar"
            />
            <RecurrenceSelect />
            <div className="flex gap-2 font-semibold items-center">
              <i className="fa-solid fa-calendar" />
              <p>Date des travaux</p>
            </div>
            <div className="flex items-center gap-2">
              <FormInput
                type="date"
                registration={register("startDate")}
                error={errors.startDate}
                placeholder="Date de début"
                required
                className="flex-1 text-sm placeholder:text-sm"
                editValue={true}
              />
              <FormInput
                type="date"
                registration={register("endDate")}
                error={errors.endDate}
                placeholder="Date de fin"
                className="flex-1 text-sm placeholder:text-sm"
                editValue={true}
              />
            </div>
            <div className="flex gap-2 font-semibold items-center">
              <i className="fa-solid fa-clock" />
              <p>Heures des travaux</p>
            </div>
            <div className="flex items-center gap-2">
              <FormInput
                type="time"
                registration={register("startTime")}
                error={errors.startTime}
                placeholder="Date de début"
                className="flex-1 text-sm placeholder:text-sm"
                editValue={true}
              />
              <FormInput
                type="time"
                registration={register("endTime")}
                error={errors.endTime}
                placeholder="Date de fin"
                className="flex-1 text-sm placeholder:text-sm"
                editValue={true}
              />
            </div>
          </div>
          {/* <hr className="w-full border-none h-[1px] bg-zinc-300"></hr> */}
          {/* ---------------- Description des prestations ---------------- */}
          {/* <div className="p-5 flex flex-col gap-4">
            <CustomerFormTitle
              title="Description des prestations"
              icon="fa-toolbox"
            />
          </div> */}
        </div>
      </form>
      {customerId !== "" && addressId && (
        <ClientJobModal
          dialogRef={dialogRef}
          handleCloseModal={() => handleCloseModal()}
          setValue={setValue}
          customerId={customerId}
          addressId={addressId}
        />
      )}
    </>
  );
};

export default NewJobPage;

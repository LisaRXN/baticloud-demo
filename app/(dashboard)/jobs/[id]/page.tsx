"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../customers/new-customer/_components/FormInput";
import FormTextArea from "@/components/form/FormTextArea";
import IconColorButton from "@/components/button/IconColorButton";
import { useTokenProvider } from "@/components/providers/token-provider";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import RecurrenceSelect from "../new-job/_components/RecurrenceSelect";
import {
  getJobByIdFn,
  updateJobFn,
} from "@/core/infrastructure/gateways/job.gateway";
import { useParams } from "next/navigation";
import JobStatus from "@/components/status/JobStatus";
import { toast } from "sonner";
import Checkbox from "@/components/form/Checkbox";
import AddButton from "@/components/button/AddButton";
import EditUsersModal from "../_components/EditUsersModal";
import JobDropdown from "../_components/JobDropdown";
import Spinner from "@/components/Spinner";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import FormSelect from "../../customers/new-customer/_components/FormSelect";
import { StatusService } from "@/core/services/status.service";
import {
  JobUpdateFormValues,
  JobUpdateSchema,
} from "@/schemas/jobUpdate.schema";
import JobMaterials from "../_components/JobMaterials";
import JobView from "../_components/JobView";
import JobAttachment from "../_components/JobAttachment";
import Link from "next/link";

const JobPage = () => {
  const { getToken } = useTokenProvider();
  const [isError, setError] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  const params = useParams();
  const { id } = params;
  const jobId = id as string;
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const addressDialogRef = useRef<HTMLDialogElement>(null);
  const statusService = new StatusService();
  const statusOptions = statusService.getJobStatusOptions();

  //Fetch Job
  const { data: job, isFetching } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => getJobByIdFn(getToken, jobId),
  });

  //Déclaration du form
  const {
    register,
    handleSubmit,
    formState: { isDirty, errors },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(JobUpdateSchema),
    mode: "onSubmit",
  });

  useEffect(() => {
    if (job && Object.keys(job).length > 0) {
      reset({
        title: job.title,
        description: job.description ?? "",
        customerId: job.customer?.id ?? "",
        status: job.status ?? "DRAFT",
        startDate: job.startDate ?? "",
        endDate: job.endDate ?? "",
        startTime: job.startTime ?? "",
        endTime: job.endTime ?? "",
        scheduleLater: job.scheduleLater ?? false,
        jobAddressId: job.jobAddress?.id ?? "",
        jobAddressStreet: job.jobAddressStreet ?? "",
        jobAddressCity: job.jobAddressCity ?? "",
        jobAddressPostalCode: job.jobAddressPostalCode ?? "",
        jobAddressCountry: job.jobAddressCountry ?? "",
        notes: job.notes ?? "",
        internalNotes: job.internalNotes ?? "",
        assignedUserIds: job.assignedUsers.map((u) => u.userId) ?? [],
      });
    }
  }, [job, reset]);

  const onSubmit = async (data: JobUpdateFormValues) => {
    if (!isDirty) {
      toast.info("Aucune modification détectée");
      return;
    }
    try {
      await updateJobFn(getToken, data, jobId);
      toast.success("Les modifications ont bien été enregistrées!");
      setIsEditing(false);
      queryClient.refetchQueries({ queryKey: ["job"] });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const handleOpenModal = (dialog: string) => {
    if (dialog == "team") {
      dialogRef.current?.showModal();
    } else if (dialog == "address") {
      addressDialogRef.current?.showModal();
    }
  };
  const handleCloseModal = (dialog: string) => {
    if (dialog == "team") {
      dialogRef.current?.close();
    } else if (dialog == "address") {
      addressDialogRef.current?.close();
    }
  };

  useClickOutside(
    dropdownRef,
    () => setDropdownVisible(false),
    ".dropdown-btn"
  );

  if (isFetching) {
    return (
      <div className="h-[calc(100vh-80px)] w-full flex items-center justify-center m-auto">
        <Spinner text="Chargement de l'intervention..." />
      </div>
    );
  }
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-5 flex flex-col gap-4 items-start justify-start min-h-screen bg-mybackground"
      >
        <input type="hidden" {...register("customerId")}></input>
        <input type="hidden" {...register("jobAddressId")}></input>
        <input type="hidden" {...register("jobAddressStreet")}></input>
        <input type="hidden" {...register("jobAddressCity")}></input>
        <input type="hidden" {...register("jobAddressPostalCode")}></input>
        <input type="hidden" {...register("jobAddressCountry")}></input>
        <input type="hidden" {...register("notes")}></input>
        <input type="hidden" {...register("internalNotes")}></input>

        <div className="flex justify-between w-full">
          <h1 className="self-start text-[22px] font-semibold font-jakarta mb-2">
            Nouvelle Intervention pour{" "}
            <Link className="underline" href={`/customers/${job?.customer.id}`}>
              {job?.customer?.name}
            </Link>
          </h1>
          <div className="flex items-center gap-2">
            <IconColorButton
              type="button"
              name={isEditing ? "Annuler" : "Éditer"}
              icon={isEditing ? "fa-xmark" : "fa-pen"}
              onClick={() => setIsEditing(!isEditing)}
            />
            <div className="relative">
              <IconColorButton
                type="button"
                name="Plus d'actions"
                icon="fa-ellipsis"
                onClick={() => setDropdownVisible(!dropdownVisible)}
                className="dropdown-btn"
              />
              {job && jobId && dropdownVisible && (
                <JobDropdown
                  job={job}
                  id={jobId}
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
              disabled={!isDirty}
            />
          </div>
        </div>
        {isError && (
          <p className="text-rose-500 text-sm mt-4">Une erreur est survenue</p>
        )}
        {isEditing ? (
          <div className="bg-white rounded-xl w-full border border-zinc-300">
            {/* ---------------- Informations sur l'intervention ---------------- */}
            <div className="w-full grid lg:grid-cols-[1.5fr_1fr] divide-y  lg:divide-y-0 lg:divide-x  divide-zinc-300">
              <div className="flex flex-col gap-6 p-5 w-full">
                <div className="flex items-center justify-between">
                  <CustomerFormTitle
                    title="Informations sur l'intervention"
                    icon="fa-screwdriver-wrench"
                  />
                  {job && <JobStatus status={job?.status} />}
                </div>

                <div className="flex flex-col gap-2">
                  <FormInput
                    registration={register("title")}
                    error={errors.title}
                    placeholder="Titre de l'intervention"
                    editValue={watch("title")}
                    required
                    className="flex-1 text-sm placeholder:text-sm"
                    disabled={!isEditing}
                  />
                  <FormTextArea
                    registration={register("description")}
                    error={errors.description}
                    placeholder="Description de l'intervention"
                    editValue={watch("description")}
                    className="w-full text-sm"
                    rows={4}
                    disabled={!isEditing}
                  />
                  <FormSelect
                    registration={register("status")}
                    error={errors.status}
                    placeholder="Statut"
                    options={statusOptions}
                    className="flex-1 text-sm placeholder:text-sm bg-white"
                    disabled={!isEditing && job?.status != "CANCELLED"}
                    isFloating={true}
                  />
                </div>
              </div>
              {/* ---------------- Equipe ---------------- */}
              <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
                <div className="flex justify-between w-full">
                  <CustomerFormTitle title="Equipe" icon="fa-users" />
                  {isEditing && (
                    <AddButton
                      name="Modifier"
                      onClick={() => handleOpenModal("team")}
                      className="text-sm"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-2 p-2 w-full max-h-[200px] overflow-y-scroll">
                  {job?.assignedUsers?.length ? (
                    job?.assignedUsers?.map((u) => (
                      <Checkbox
                        key={u.userId}
                        id={u.userId}
                        text={`${u.firstName} ${u.lastName}`}
                        registration={register("assignedUserIds")}
                        disabled
                      />
                    ))
                  ) : (
                    <p className="text-sm">
                      Aucun artisant assigné pour le moment
                    </p>
                  )}
                </div>
              </div>
            </div>
            <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
            {/* ---------------- Planifier l'intervention ---------------- */}
            <div className="p-5 flex flex-col gap-6">
              <CustomerFormTitle
                title="Planifier l'intervention"
                icon="fa-calendar"
              />
              <RecurrenceSelect disabled={!isEditing} />
              <div className="flex flex-col gap-3">
                <div className="flex gap-2 font-semibold items-center text-sm">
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
                    disabled={!isEditing}
                  />
                  <FormInput
                    type="date"
                    registration={register("endDate")}
                    error={errors.endDate}
                    placeholder="Date de fin"
                    className="flex-1 text-sm placeholder:text-sm"
                    editValue={true}
                    disabled={!isEditing}
                  />
                </div>
                <div className="flex gap-2 font-semibold items-center text-sm">
                  <i className="fa-solid fa-clock" />
                  <p>Heures des travaux</p>
                </div>
                <div className="flex items-center gap-2">
                  <FormInput
                    type="time"
                    registration={register("startTime")}
                    error={errors.startTime}
                    placeholder="Heure de début"
                    className="flex-1 text-sm placeholder:text-sm"
                    editValue={true}
                    disabled={!isEditing}
                  />
                  <FormInput
                    type="time"
                    registration={register("endTime")}
                    error={errors.endTime}
                    placeholder="Heure de fin"
                    className="flex-1 text-sm placeholder:text-sm"
                    editValue={true}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
            <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
            {/* ---------------- Prestation ---------------- */}
            <div className="p-5 flex flex-col gap-4">
              <JobMaterials jobId={jobId} isEditing={isEditing} />
            </div>
            {/* ---------------- Adresse de l'intervention ---------------- */}
            <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
            <div className="p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <CustomerFormTitle
                  title="Adresse de l'intervention"
                  icon="fa-home"
                />
              </div>

              <div className="text-sm">
                <p>{watch("jobAddressStreet")}</p>
                <p>{watch("jobAddressPostalCode")}</p>
                <p>{watch("jobAddressCity")}</p>
                <p>{watch("jobAddressCountry")}</p>
              </div>
            </div>
            <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
            {/* ---------------- Facturation ---------------- */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <CustomerFormTitle title="Facturation" icon="fa-credit-card" />
                <AddButton
                  name="Créer une facture"
                  onClick={() => handleOpenModal("invoice")}
                />
              </div>
              <p className="text-sm">
                Créer une facture lorsque l{"'"}intervention est terminée
              </p>
              <div className=""></div>
            </div>
            <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
            {/* ---------------- Notes et pièces jointes ---------------- */}
            <JobAttachment
              isEditing={isEditing}
              register={register}
              watch={watch}
              errors={errors}
              jobId={jobId}
            />
          </div>
        ) : (
          job && <JobView job={job} />
        )}
      </form>
      {isEditing && (
        <EditUsersModal
          jobId={jobId}
          dialogRef={dialogRef}
          handleCloseModal={() => handleCloseModal("team")}
        />
      )}
    </>
  );
};

export default JobPage;

"use client";

import { RefObject, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { useTokenProvider } from "@/components/providers/token-provider";
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getUsersFn } from "@/core/infrastructure/gateways/user.gateway";
import Checkbox from "@/components/form/Checkbox";
import FetchNextPage from "@/components/button/FetchNextPage";
import Spinner from "@/components/Spinner";
import IconColorButton from "@/components/button/IconColorButton";
import {
  getAssignmentFn,
  updateAssignmentFn,
} from "@/core/infrastructure/gateways/job.gateway";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AssignmentFormValues,
  AssignmentSchema,
} from "@/schemas/assignment.schema";

interface EditUsersModalProps {
  jobId: string;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditUsersModal = ({
  jobId,
  dialogRef,
  handleCloseModal,
}: EditUsersModalProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const [isError, setError] = useState<string>("");

  //Fetch Assignment
  const { data: assignments } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAssignmentFn(getToken, jobId),
    enabled: !!jobId,
  });

  //Fetch Users information
  const {
    data: users,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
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

  //Déclaration du form
  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(AssignmentSchema),
    mode: "onSubmit",
  });

  useEffect(() => {
    if (assignments) {
      reset({
        userIds: assignments.map( a => a.userId ?? ""),
      });
    }
  },[reset, assignments]);

  const onSubmit = async (data: AssignmentFormValues) => {
    if (!isDirty) {
      return;
    }
    try {
      await updateAssignmentFn(getToken, jobId, data);
      toast.success("Les modifications ont bien été enregistrées!");
      queryClient.refetchQueries({ queryKey: ["job"] });
      dialogRef.current?.close()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  }

  
  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }

  if (error) return <p>Erreur : coucou {(error as Error).message}</p>;

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 md:min-w-[400px] m-auto rounded-md">
        <button
          type="button"
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2"
        >
          ✕
        </button>
        <div className="p-5">
          <h3 className="font-bold text-lg mb-4">Modifier l{"'"}équipe</h3>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-start gap-2 w-full"
          >
            <div className="flex flex-col items-start justify-start gap-2 w-full">
              <div className="flex flex-col gap-2 p-2 w-full max-h-[200px] overflow-y-scroll">
                {users?.pages[0].data.map((u) => (
                  <Checkbox
                    key={u.id}
                    id={u.id}
                    text={`${u.firstName} ${u.lastName}`}
                    registration={register("userIds")}
                  />
                ))}
              </div>
              <FetchNextPage
                hasNextPage={hasNextPage}
                fetchNextPage={fetchNextPage}
                isFetchingNextPage={isFetchingNextPage}
              />
              <div className="flex items-start justify-between gap-2 w-full mt-4">
                <IconColorButton
                  type="button"
                  name="Annuler"
                  className=""
                  onClick={() => handleCloseModal(dialogRef)}
                />
                <IconColorButton
                  type="submit"
                  name="Enregistrer"
                  variant="default"
                  icon="fa-download"
                  className=""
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

export default EditUsersModal;

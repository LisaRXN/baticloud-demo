"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import CustomerInvoice from "./_components/CustomerInvoice";
import CustomerCalendar from "./_components/CustomerCalendar";
import CustomerContact from "./_components/CustomerContact";
import CustomerAddress from "./_components/CustomerAddress";
import CustomerResume from "./_components/CustomerResume";
import Spinner from "@/components/Spinner";
import { useTokenProvider } from "@/components/providers/token-provider";
import CustomerLabel from "../_components/CustomerLabel";
import IconColorButton from "@/components/button/IconColorButton";
import { useRef } from "react";
import EditCustomertModal from "./_components/EditCustomerModal";
import { toast } from "sonner";
import { deleteCustomerFn, getCustomerByIdFn } from "@/core/infrastructure/gateways/customer.gateway";

const CustomerPage = () => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const params = useParams();
  const { id } = params;
  const clientId = id as string;
  const {
    data: customer,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["customer", clientId],
    queryFn: () => getCustomerByIdFn(getToken, clientId),
  });

  const handleOpenModal = () => {
    dialogRef.current?.showModal();
  };

  const handleCloseModal = () => {
    dialogRef.current?.close();
  };

  const handleDelete = async () => {
    try {
      await deleteCustomerFn(getToken, clientId);
      toast.success("Le client a été supprimé !");
      queryClient.invalidateQueries({ queryKey: ["customers"], exact: false });
      router.push("/customers")
    } catch {
      toast.error("Le client n'a pas pu être supprimé");
    }
  };

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }
  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <div className="p-5 flex flex-col gap-5 items-start justify-start min-h-screen">
      <div className="flex items-center justify-between w-full">
        {customer && <CustomerLabel name={customer.name} />}
        <div className="flex gap-2 items-center">
          <IconColorButton
            type="button"
            name="Editer"
            icon="fa-pen"
            onClick={() => handleOpenModal()}
          />
          <IconColorButton
            type="button"
            name="Supprimer"
            variant="delete"
            icon="fa-trash"
            className="w-full"
            onClick={() => handleDelete()}
            disabled={isLoading}
          />
        </div>
      </div>

      {customer && (
        <div className="flex flex-col lg:flex-row items-start justify-start gap-8 w-full">
          <div className="lg:flex-1 flex flex-col gap-8 items-start justify-start w-full">
            <CustomerAddress customer={customer} />
            <CustomerResume customer={customer} />
            <CustomerInvoice customer={customer} />
            <CustomerCalendar customer={customer} />
          </div>
          <CustomerContact customer={customer} />
          <EditCustomertModal
            dialogRef={dialogRef}
            customer={customer}
            handleCloseModal={handleCloseModal}
          />
        </div>
      )}
    </div>
  );
};

export default CustomerPage;

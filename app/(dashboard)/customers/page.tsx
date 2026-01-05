"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { CustomerSummary } from "@/core/domain/entities/customerSummary";
import CustomerRow from "./_components/CustomerRow";
import NewCustomerCard from "./_components/NewCustomerCard";
import Spinner from "@/components/Spinner";
import { useTokenProvider } from "@/components/providers/token-provider";
import FetchNextPage from "@/components/button/FetchNextPage";
import {
  CustomerSortField,
  SortDirection,
} from "@/core/ports/customers.repository";
import SortableHeader from "@/components/table/sortable-header";
import SearchBar from "@/components/filter/SearchBar";
import { deleteCustomerFn, getCustomersFn } from "@/core/infrastructure/gateways/customer.gateway";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import ConfirmModal from "@/components/modal/ConfirmModal";

const CustomersPage = () => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const confirmModalRef = useRef<HTMLDialogElement>(null);
 
  const [dropdownId, setDropdownId] = useState<string>("");
  const [customerId, setCustomerId] = useState<string>("");

  const [newCustomers, setNewCustomers] = useState<CustomerSummary[] | null>(
    null
  );

  // Filtres
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortField, setSortField] = useState<CustomerSortField | null>(
    CustomerSortField.CREATED_AT
  );
  const [sortDir, setSortDir] = useState<SortDirection | null>(
    SortDirection.DESC
  );

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const handleSort = (
    field: CustomerSortField,
    direction: SortDirection | null
  ) => {
    if (direction === null) {
      setSortField(CustomerSortField.CREATED_AT);
      setSortDir(SortDirection.DESC);
    } else {
      setSortField(field);
      setSortDir(direction);
    }
  };

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["customers", sortField, sortDir, debouncedSearch],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getCustomersFn({
        getToken,
        cursor: pageParam || undefined,
        sortBy: sortField || CustomerSortField.CREATED_AT,
        sortDir: sortDir || SortDirection.DESC,
        search: debouncedSearch,
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (data && newCustomers === null && data.pages.length > 0) {
      // ===0 ne set qu'une seule fois lorsque newCustomers est vide
      setNewCustomers(data.pages[0].data.slice(0, 3));
    }
  }, [data, newCustomers]);

  // ConfirmModal
  const handleOpenModal = () => {
    confirmModalRef.current?.showModal();
  };
  const handleCloseModal = () => {
    confirmModalRef.current?.close();
  };

  const handleDelete = async () => {
    try {
      await deleteCustomerFn(getToken, customerId);
      toast.success("Le client a été supprimé !");
      queryClient.invalidateQueries({ queryKey: ["customers"], exact: false });
      handleCloseModal();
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
      <h1 className="text-[22px] font-semibold mb-2 font-jakarta">
        Clients récents
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-start gap-4 mb-5 w-full overflow-x-auto">
        {newCustomers?.map((customer: CustomerSummary, index: number) => (
          <NewCustomerCard key={index} customer={customer} />
        ))}
      </div>
      <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-start gap-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
          placeholder="Rechercher..."
        />
      </div>
      <h2 className="text-[22px] font-semibold mb-2 font-jakarta">
        Tous les contacts
      </h2>
      <div className="rounded-xl p-5 border border-zinc-300 w-full pb-8 overflow-x-auto">
        <table className="min-w-max w-full">
          <thead className="mb-4">
            <tr>
              <SortableHeader<CustomerSortField>
                label="Client"
                sortField={CustomerSortField.NAME}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-left p-5  text-[16px] font-bold lg:w-[25%]"
              />
              <th className="hidden px-2  lg:table-cell text-left py-2 text-[16px] font-bold">
                Date
              </th>
              <th className="hidden px-2  lg:table-cell  text-left py-2 text-[16px] font-bold">
                Adresse
              </th>
              <th className="hidden px-2  lg:table-cell text-left py-2 text-[16px] font-bold">
                Email
              </th>
              <th className="hidden px-2  lg:table-cell  text-left py-2 text-[16px] font-bold">
                Téléphone
              </th>

              <th className="text-center px-2 py-2 text-[16px] font-bold">
                Plus d{"'"}actions
              </th>
            </tr>
          </thead>
          <tbody className="">
            {data?.pages[0].data.length ? (
              data?.pages.map((page, pageIndex) =>
                page.data.map((customer: CustomerSummary, index: number) => (
                  <CustomerRow
                    key={`${pageIndex}-${index}`}
                    index={index}
                    customer={customer}
                    dropdownId={dropdownId}
                    setDropdownId={setDropdownId}
                    setCustomerId={setCustomerId}
                    handleOpenModal={handleOpenModal}
                  />
                ))
              )
            ) : (
              <tr>
                <td className="p-2">Aucun client trouvé</td>
              </tr>
            )}
            {isFetchingNextPage && (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  <i className="fa-solid fa-spinner fa-spin" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <FetchNextPage
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
      <ConfirmModal
        dialogRef={confirmModalRef}
        title="Supression"
        message="Confirmez-vous la supression du client ?"
        onConfirm={handleDelete}
        onCancel={() => handleCloseModal()}
      />
    </div>
  );
};

export default CustomersPage;

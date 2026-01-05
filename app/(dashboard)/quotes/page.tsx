"use client";

import IconColorButton from "@/components/button/IconColorButton";
import { useTokenProvider } from "@/components/providers/token-provider";
import { QuoteSummary } from "@/core/domain/entities/quoteSummary";
import {
  bulkdeleteQuoteFn,
  exportQuotesFn,
  getQuotesFn,
} from "@/core/infrastructure/gateways/quote.gateway";
import { SortField, SortDirection } from "@/core/ports/quote.repository";
import {
  useInfiniteQuery,
  keepPreviousData,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useMemo } from "react";
import QuoteRow from "./_components/QuoteRow";
import Spinner from "@/components/Spinner";
import FetchNextPage from "@/components/button/FetchNextPage";
import SortableHeader from "@/components/table/sortable-header";
import SearchBar from "@/components/filter/SearchBar";
import { toast } from "sonner";
import FormInput from "../customers/new-customer/_components/FormInput";
import StatusFilter from "@/components/filter/StatusFilter";
import QuotesDropdown from "./_components/QuotesDropdown";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { QuotesService } from "@/core/services/quotes.service";
import ConfirmModal from "@/components/modal/ConfirmModal";
import InfoModal from "@/components/modal/InfoModal";

const QuotesPage = () => {
  const { getToken } = useTokenProvider();
  const router = useRouter();
  const queryClient = useQueryClient();
  const quotesService = useMemo(() => new QuotesService(), []);
  const dropdownRef = useRef(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const infoModalRef = useRef<HTMLDialogElement>(null);
  const confirmModalRef = useRef<HTMLDialogElement>(null);

  //Bulk
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Filtres
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortingValue, setSortingValue] = useState("");
  const [sortField, setSortField] = useState<SortField | null>(
    SortField.CREATED_AT
  );
  const [sortDir, setSortDir] = useState<SortDirection | null>(
    SortDirection.DESC
  );
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [dropdownId, setDropdownId] = useState<string>("");

  useClickOutside(
    dropdownRef,
    () => setDropdownVisible(false),
    ".dropdown-btn"
  );

  const handleSort = (field: SortField, direction: SortDirection | null) => {
    if (direction === null) {
      setSortField(SortField.CREATED_AT);
      setSortDir(SortDirection.DESC);
    } else {
      setSortField(field);
      setSortDir(direction);
    }
  };

  const handleExport = async () => {
    try {
      await exportQuotesFn({
        getToken,
        q: debouncedSearch,
        status: sortingValue.toLowerCase(),
        fromDate: fromDate,
        toDate: toDate,
      });
      toast.success("Les devis ont été téléchargés !");
    } catch {
      toast.error("Erreur lors du téléchargement");
    }
  };

  const handleDelete = async () => {
    try {
      await bulkdeleteQuoteFn(getToken, { quoteIds: selectedIds });
      setSelectedIds([]);
      toast.success("Les devis ont été supprimés !");
      queryClient.invalidateQueries({ queryKey: ["quotes"], exact: false });
    } catch {
      toast.error("Une erreur est survenue !");
    }
  };

  const handleOpenModal = () => {
    if(!selectedIds.length){
      infoModalRef.current?.showModal();
    }else{
      confirmModalRef.current?.showModal();
    }
  };

  const handleCloseModal = () => {
    infoModalRef.current?.close();
    confirmModalRef.current?.close();
  };

  useEffect(() => {
    const { search, sort, startDate, endDate } = quotesService.loadFilter();
    if (search) setSearch(search);
    if (sort) setSortingValue(sort);
    if (startDate) setFromDate(startDate);
    if (endDate) setToDate(endDate);
  }, [quotesService]);

  useEffect(() => {
    quotesService.saveFilter(debouncedSearch, sortingValue, fromDate, toDate);
  }, [debouncedSearch, sortingValue, fromDate, toDate, quotesService]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: [
      "quotes",
      sortField,
      sortDir,
      sortingValue,
      debouncedSearch,
      fromDate,
      toDate,
    ],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getQuotesFn({
        getToken,
        cursor: pageParam || undefined,
        sortBy: sortField || SortField.CREATED_AT,
        sortDir: sortDir || SortDirection.DESC,
        status: sortingValue.toLowerCase() || undefined,
        q: debouncedSearch,
        fromDate: fromDate,
        toDate: toDate,
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }

  if (isError) return <p>Erreur : Une erreur s&apos;est produite</p>;

  const quotes = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="p-5 flex flex-col gap-5 items-start justify-start min-h-screen ">
      <div className="flex flex-row items-start lg:items-center justify-between gap-4 w-full">
        <h1 className="text-[22px] font-semibold mb-2 font-jakarta">Devis</h1>
        <div className="flex flex-col lg:flex-row items-end lg:items-center gap-4">
          <IconColorButton
            name="Nouveau devis"
            variant="default"
            icon="fa-plus"
            onClick={() => router.push("/quotes/new-quote")}
          />
          <div className="relative">
            <IconColorButton
              type="button"
              name="Plus d'action"
              icon="fa-ellipsis"
              onClick={() => setDropdownVisible(!dropdownVisible)}
              className="dropdown-btn"
            />
            {quotes && dropdownVisible && (
              <QuotesDropdown
                ref={dropdownRef}
                handleExport={handleExport}
                handleDelete={() => handleOpenModal()}
                position="right-0"
              />
            )}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 w-full">
        <SearchBar
          search={search}
          setSearch={setSearch}
          placeholder="Rechercher..."
        />
        <StatusFilter
          sortingValue={sortingValue}
          setSortingValue={setSortingValue}
          type="quote"
        />
        <div className="flex gap-2 flex-2 w-full">
          <FormInput
            type="date"
            placeholder="Depuis"
            editValue={true}
            className="h-[45px] text-sm"
            setData={setFromDate}
            value={fromDate}
          />
          <FormInput
            type="date"
            placeholder="Jusqu'à"
            editValue={true}
            className="h-[45px] text-sm"
            setData={setToDate}
            value={toDate}
          />
        </div>
      </div>

      <h2 className="text-[22px] font-semibold mb-2 font-jakarta">
        Tous les devis
      </h2>

      <div className="rounded-xl border border-zinc-300 w-full overflow-hidden">
        <table className="min-w-max w-full table-fixed">
          <thead className="p-5 mb-4 w-full sticky top-0 bg-white z-10 shadow-sm">
            <tr className="p-5">
              <th className="px-3 lg:table-cell text-center py-2 lg:w-[5%]"></th>
              <th className=" px-3  lg:table-cell  text-left py-2 text-[16px] font-bold w-[70%] lg:w-[30%]">
                Client
              </th>
              <SortableHeader
                label="Intitulé"
                sortField={SortField.TITLE}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="hidden px-3 lg:table-cell text-left p-5 text-[16px] font-bold lg:w-[25%]"
              />
              <SortableHeader
                label="Date"
                sortField={SortField.QUOTE_DATE}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="hidden px-3 lg:table-cell text-left py-2 text-[16px] font-bold lg:w-[20%]"
              />
              <SortableHeader
                label="Statut"
                sortField={SortField.STATUS}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="hidden px-3 lg:table-cell text-left py-2 text-[16px] font-bold lg:w-[15%]"
              />
              <th className="hidden text-center lg:table-cell  px-3 py-2 text-[16px] font-bold lg:w-[15%]">
                Plus d{"'"}actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.pages[0].data.length ? (
              quotes.map((quote: QuoteSummary, index: number) => (
                <QuoteRow
                  key={`quote-${quote.id}`}
                  index={index}
                  quote={quote}
                  dropdownId={dropdownId}
                  setDropdownId={setDropdownId}
                  setSelectedIds={setSelectedIds}
                />
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-5">
                  Aucun devis trouvé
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

      <InfoModal
        dialogRef={infoModalRef}
        title="Information"
        message="Aucun devis n'est selectionné"
        onConfirm={() => {
          handleCloseModal();
        }}
        onCancel={() => handleCloseModal()}
      />
      <ConfirmModal
        dialogRef={confirmModalRef}
        title="Supression"
        message="Confirmez-vous la supression des devis ?"
        onConfirm={() => {
          handleDelete();
          handleCloseModal();
        }}
        onCancel={() => handleCloseModal()}
      />
    </div>
  );
};

export default QuotesPage;

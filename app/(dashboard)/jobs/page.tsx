"use client";

import { useEffect, useMemo, useState } from "react";
import JobRow from "./_components/JobRow";
import { useTokenProvider } from "@/components/providers/token-provider";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { getJobsFn } from "@/core/infrastructure/gateways/job.gateway";
import { JobSummary } from "@/core/domain/entities/jobSummary";
import Spinner from "@/components/Spinner";
import FetchNextPage from "@/components/button/FetchNextPage";
import IconColorButton from "@/components/button/IconColorButton";
import { useRouter } from "next/navigation";
import JobOverviewCard from "./_components/JobOverviewCard";
import LastJobCard from "./_components/LastJobCard";
import NextJobCard from "./_components/NextJobCard";
import { JobSortField } from "@/core/ports/job.repository";
import { SortDirection } from "@/core/ports/quote.repository";
import SortableHeader from "@/components/table/sortable-header";
import StatusFilter from "@/components/filter/StatusFilter";
import SearchBar from "@/components/filter/SearchBar";
import FormInput from "../customers/new-customer/_components/FormInput";
import { JobService } from "@/core/services/job.service";

const JobsPage = () => {
  const { getToken } = useTokenProvider();
  const router = useRouter();
  const jobService = useMemo(() => new JobService(), []);
  const [dropdownId, setDropdownId] = useState<string>("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortingValue, setSortingValue] = useState("");
  const [sortField, setSortField] = useState<JobSortField | null>(
    JobSortField.CREATED_AT
  );
  const [sortDir, setSortDir] = useState<SortDirection | null>(
    SortDirection.DESC
  );
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: [
      "jobs",
      sortField,
      sortDir,
      sortingValue,
      debouncedSearch,
      fromDate,
      toDate,
    ],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getJobsFn({
        getToken,
        cursor: pageParam || undefined,
        sortBy: sortField || JobSortField.CREATED_AT,
        sortDir: sortDir || SortDirection.DESC,
        status: sortingValue || undefined,
        q: debouncedSearch || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: keepPreviousData,
  });

  const handleSort = (field: JobSortField, direction: SortDirection | null) => {
    if (direction === null) {
      setSortField(JobSortField.CREATED_AT);
      setSortDir(SortDirection.DESC);
    } else {
      setSortField(field);
      setSortDir(direction);
    }
  };

  useEffect(() => {
    const { search, sort, startDate, endDate } = jobService.loadFilter();
    if (search) setSearch(search);
    if (sort) setSortingValue(sort);
    if (startDate) setFromDate(startDate);
    if (endDate) setToDate(endDate);
  }, [jobService]);

  useEffect(() => {
    jobService.saveFilter(debouncedSearch, sortingValue, fromDate, toDate);
  }, [debouncedSearch, sortingValue, fromDate, toDate, jobService]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }

  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <div className="p-5 flex flex-col gap-5 items-start justify-start min-h-screen">
      <div className="flex flex-col lg:flex-row items-start lg:justify-between lg:items-center gap-4 w-full">
        <h1 className="text-[22px] font-semibold mb-2 font-jakarta">
          Interventions
        </h1>
        <IconColorButton
          name="Nouvelle intervention"
          variant="default"
          icon="fa-plus"
          onClick={() => router.push("/jobs/new-job")}
        />
      </div>
      <div className="flex flex-col md:flex-row items-center justify-start gap-4 mb-5 w-full overflow-x-auto">
        {data && <JobOverviewCard jobs={data.pages[0].data} />}
        {data && <LastJobCard jobs={data.pages[0].data} />}
        {data && <NextJobCard jobs={data.pages[0].data} />}
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-start gap-4 w-full">
        <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-start gap-4 w-full">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Rechercher..."
          />

          <StatusFilter
            sortingValue={sortingValue}
            setSortingValue={setSortingValue}
            type="job"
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
        {/* <IconColorButton
          name="Nouvelle intervention"
          variant="default"
          icon="fa-plus"
          onClick={() => router.push("/jobs/new-job")}
        /> */}
      </div>

      <h2 className="text-[22px] font-semibold mb-2 font-jakarta">
        Toutes les interventions
      </h2>

      <div className="rounded-xl p-5 border border-zinc-300 w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead className="mb-4">
            <tr>
              <th className="px-2 text-left py-2 text-[16px] font-bold lg:w-[25%]">
                Client
              </th>
              <SortableHeader
                label="N°"
                sortField={JobSortField.JOB_NUMBER}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-center px-3 py-2  text-[16px] font-bold lg:w-[5%]"
              />
              <SortableHeader
                label="Intervention"
                sortField={JobSortField.TITLE}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-left px-3 py-2   text-[16px] font-bold lg:w-[25%]"
              />
              <SortableHeader
                label="Date"
                sortField={JobSortField.START_DATE}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-left px-3 py-2 text-[16px] font-bold lg:w-[10%]"
              />
              <th className="hidden px-3 lg:table-cell text-left py-2 text-[16px] font-bold lg:w-[15%]">
                Adresse
              </th>
              <SortableHeader
                label="Statut"
                sortField={JobSortField.STATUS}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-left p-5  text-[16px] font-bold lg:w-[10%]"
              />
              <th className="text-center lg:table-cell px-3 py-2 text-[16px] font-bold lg:w-[15%]">
                Plus d{"'"}actions
              </th>
            </tr>
          </thead>
          <tbody className="">
            {data?.pages[0].data.length ? (
              data?.pages.map((page, pageIndex) =>
                page.data.map((job: JobSummary, index: number) => (
                  <JobRow
                    key={`${pageIndex}-${index}`}
                    index={index}
                    job={job}
                    dropdownId={dropdownId}
                    setDropdownId={setDropdownId}
                  />
                ))
              )
            ) : (
              <tr>
                <td className="p-2">Aucune intervention trouvée</td>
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
    </div>
  );
};

export default JobsPage;

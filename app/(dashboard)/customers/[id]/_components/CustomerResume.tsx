"use client";

import { useTokenProvider } from "@/components/providers/token-provider";
import { Customer } from "@/core/domain/entities/customer";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { getJobsFn } from "@/core/infrastructure/gateways/job.gateway";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRef, useState } from "react";
import CustomerJobRow from "./CustomerJobRow";
import { getQuotesFn } from "@/core/infrastructure/gateways/quote.gateway";
import CustomerQuoteRow from "./CustomerQuoteRow";

interface CustomerResumeProps {
  customer: Customer;
}

const CustomerResume = ({ customer }: CustomerResumeProps) => {
  const { getToken } = useTokenProvider();
  const [visibleTab, setVisibleTab] = useState("job");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(
    dropdownRef,
    () => setIsDropdownOpen(false),
    "#dropdownButton"
  );

  const { data: jobsData } = useQuery({
    queryKey: ["jobs"],
    queryFn: () =>
      getJobsFn({
        getToken,
        customerId: customer.id || undefined,
      }),
    retry: false,
  });
  const { data: quotesData } = useQuery({
    queryKey: ["quotes"],
    queryFn: () =>
      getQuotesFn({
        getToken,
        q: customer.name || undefined,
      }),
    retry: false,
  });

  const jobs = jobsData?.data;
  const quotes = quotesData?.data;

  return (
    <div className="flex-1 rounded-xl  border border-zinc-300 w-full min-h-[230px] max-h-[230px] flex flex-col items-stretch">
      <div className="flex items-start justify-between p-5">
        <h2 className="text-lg font-semibold font-jakarta">Résumé</h2>
        <div className="relative">
          <button
            id="dropdownButton"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-center gap-1  py-1.5 px-2.5 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <p className="font-semibold">Nouveau</p>
            <i className="fa-solid fa-chevron-down" />
          </button>
          {isDropdownOpen && (
            <div
              ref={dropdownRef}
              className="z-20  absolute top-full transform translate-y-2 right-0 bg-white rounded-lg p-2 flex flex-col shadow-sm text-sm min-w-40"
            >
              <Link
                href="/jobs/new-job"
                className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200"
              >
                <i className="fa-solid fa-screwdriver-wrench " />
                <p>Intervention</p>
              </Link>
              <Link
                href="/quotes/new-quote"
                className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200"
              >
                <i className="fa-solid fa-file-lines " />
                <p>Devis</p>
              </Link>
              <Link
                href="/invoices"
                className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200"
              >
                <i className="fa-solid fa-screwdriver-wrench " />
                <p>Facture</p>
              </Link>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-start">
        <div
          onClick={() => setVisibleTab("job")}
          className={`${
            visibleTab === "job"
              ? "border-mypurple font-semibold bg-myviolet3"
              : "border-zinc-300"
          } flex-1 h- p-2 text-center rounded-t-lg border text-sm cursor-pointer`}
        >
          Interventions
        </div>
        <div
          onClick={() => setVisibleTab("quote")}
          className={`${
            visibleTab === "quote"
              ? "border-mypurple font-semibold bg-myviolet3"
              : "border-zinc-300"
          } flex-1 p-2 text-center rounded-t-lg border text-sm cursor-pointer`}
        >
          Devis
        </div>
        <div
          onClick={() => setVisibleTab("invoice")}
          className={`${
            visibleTab === "invoice"
              ? "border-mypurple font-semibold bg-myviolet3"
              : "border-zinc-300"
          } flex-1 p-2 text-center rounded-t-lg border text-sm cursor-pointer`}
        >
          Facture
        </div>
      </div>

      <div className="h-full w-full overflow-scroll">
        {visibleTab === "job" && (
          <div className="flex items-start justify-start gap-3 p-5">
            <div className="flex flex-col w-full">
              {jobs && jobs.length > 0 ? (
                jobs.map((job) => <CustomerJobRow key={job.id} job={job} />)
              ) : (
                <div className="flex items-center gap-3 p-3">
                  <h1 className="font-semibold text-sm">Aucune demande</h1>
                </div>
              )}
            </div>
          </div>
        )}
        {visibleTab === "quote" && (
          <div className="p-5">
            <div className="flex flex-col w-full">
              {quotes && quotes.length > 0 ? (
                quotes.map((quote) => (
                  <CustomerQuoteRow key={quote.id} quote={quote} />
                ))
              ) : (
                <div className="flex items-center gap-3 p-3">
                  <h1 className="font-semibold text-sm">Aucun devis</h1>
                </div>
              )}
            </div>
          </div>
        )}
        {visibleTab === "invoice" && (
          <div className="flex items-start gap-3 p-5">
            <div className="flex flex-col w-full">
                <div className="flex items-center gap-3 p-3">
                  <h1 className="font-semibold text-sm">Aucune facture</h1>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerResume;

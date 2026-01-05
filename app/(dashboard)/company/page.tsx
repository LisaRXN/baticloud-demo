"use client";

import IconColorButton from "@/components/button/IconColorButton";
import { useTokenProvider } from "@/components/providers/token-provider";
import Spinner from "@/components/Spinner";
import {
  getCompanyFn,
  getCompanyLogoFn,
} from "@/core/infrastructure/gateways/company.gateway";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import CustomerLabel from "../customers/_components/CustomerLabel";
import Address from "./_components/Address";
import Contact from "./_components/Contact";
import Logo from "./_components/Logo";
import CompanyDropdown from "./_components/CompanyDropdown";
import TaxSettings from "./_components/TaxSettings";

const Company = () => {
  const { getToken } = useTokenProvider();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const { data: logo } = useQuery({
    queryKey: ["logo"],
    queryFn: () => getCompanyLogoFn(getToken),
    retry: false, // Don't retry when logo doesn't exist
  });

  const {
    data: company,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["company"],
    queryFn: () => getCompanyFn(getToken),
  });

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }
  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <div className="p-5 flex flex-col gap-5 items-start justify-start min-h-screen">
      <div className="flex items-center justify-between w-full">
        {company && <CustomerLabel name={company.name} logo={logo} />}
        <div className="relative flex gap-2 items-center">
          <IconColorButton
            type="button"
            name="Plus d'action"
            icon="fa-ellipsis"
            onClick={() => setDropdownVisible(!dropdownVisible)}
          />
          {company && dropdownVisible && (
            <CompanyDropdown
              company={company}
              ref={dropdownRef}
              position="top-10 right-0"
            />
          )}
        </div>
      </div>
      {company && (
        <div className="flex flex-col lg:flex-row items-start justify-start gap-8 w-full">
          <div className="flex-1 flex flex-col lg:flex-row gap-8 items-start justify-start w-full">
            <div className="w-full flex-2 flex flex-col gap-8">
              <Address company={company} />
              <Contact company={company} />
              <TaxSettings company={company} />
            </div>
            <Logo logo={logo} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Company;

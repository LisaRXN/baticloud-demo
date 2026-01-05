"use client";

import ServiceCard from "./_components/ServiceCard";
import RequestRow from "./_components/RequestRow";
import Link from "next/link";
import { CustomerService } from "@/core/services/customer.service";
import { useQuery } from "@tanstack/react-query";
import { useTokenProvider } from "@/components/providers/token-provider";
import { getNewRequestsFn } from "@/core/use-cases/requests/getNewRequestsFn.usecase";
import Spinner from "@/components/Spinner";
import { getCustomersFn } from "@/core/infrastructure/gateways/customer.gateway";

const DashbaordPage = () => {
  const getToken = useTokenProvider();
  const customerService = new CustomerService();
  let newCustomerCount: number = 0;

  const { data: requests, isLoading: requestLoading } = useQuery({
    queryKey: ["newRequests"],
    queryFn: () => getNewRequestsFn(),
  });
  const { data: customers, isLoading: customersLoading } = useQuery({
    queryKey: ["customers"],
    queryFn: () => getCustomersFn(getToken),
  });

  if (customers) {
    newCustomerCount = customerService.getLastCustomerCount(customers.data);
  }

  const services = [
    {
      service: "Nouveaux Clients",
      icon: "users",
      files: newCustomerCount,
      colors: ["bg-myblue1", "bg-myblue2", "bg-myblue3", "text-myblue1"],
    },
    {
      service: "Demandes en cours",
      icon: "bell",
      files: 5,
      colors: ["bg-mygreen1", "bg-mygreen2", "bg-mygreen3", "text-mygreen1"],
    },
    {
      service: "Devis en cours",
      icon: "file-lines",
      files: 10,
      colors: [
        "bg-myviolet1",
        "bg-myviolet2",
        "bg-myviolet3",
        "text-myviolet1",
      ],
    },
    {
      service: "Interventions en cours",
      icon: "toolbox",
      files: 10,
      colors: [
        "bg-myorange1",
        "bg-myorange2",
        "bg-myorange3",
        "text-myorange1",
      ],
    },
  ];

  if (requestLoading || customersLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }
  return (
    <div className="p-5 flex flex-col gap-5 items-center justify-start min-h-screen bg-mybackground">
      <div className="bg-white w-full h-auto rounded-2xl p-5 lg:p-8 shadow-md">
        <h1 className="text-2xl font-bold mb-2 font-jakarta">Dashboard</h1>
        <p className="text-lg mb-6">Bienvenue dans votre espace personnel !</p>
        {customersLoading ? (
          <Spinner />
        ) : (
          <div className="flex items-start justify-start gap-4 w-full overflow-x-auto">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                service={service.service}
                icon={service.icon}
                files={service.files}
                colors={service.colors}
              />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col lg:flex-row  items-start justify-start gap-5 w-full">
        <div className="relative bg-white w-full lg:w-2/3 h-auto rounded-2xl p-5 lg:p-8 shadow-md">
          <Link
            href="/requests"
            className="absolute top-3 right-3 w-6 h-6 p-2 rounded-full bg-linear-to-r from-[#7D43FB] to-[#A67BFC] flex items-center justify-center"
          >
            <i className="fa-solid fa-arrow-right transform -rotate-45 text-white" />
          </Link>

          <h2 className="text-xl font-semibold mb-6 font-jakarta">
            Nouvelles demandes
          </h2>
          <div className="overflow-x-auto w-full">
            <table className="w-full">
              <thead className="border-b border-zinc-300">
                <tr>
                  <th className="text-left lg:text-lg text-mygrey font-semibold">
                    Client
                  </th>
                  <th className="text-left lg:text-lg text-mygrey font-semibold">
                    Service
                  </th>
                  <th className="text-left lg:text-lg text-mygrey font-semibold">
                    Date
                  </th>
                  <th className="text-left lg:text-lg text-mygrey font-semibold">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody>
                {requests &&
                  requests.map((request, index) => (
                    <RequestRow key={index} request={request} />
                  ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-white w-full lg:w-1/3 h-auto rounded-2xl p-5 lg:p-8 shadow-md">
          <h2 className="text-xl font-semibold mb-6 font-jakarta">Services</h2>
          <div className="flex flex-col gap-4 divide-zinc-300 divide-y">
            <div className="flex flex-col gap-4 pb-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Devis</span>
                <Link
                  href="/quotes/new-quote"
                  className="flex items-center justify-center gap-1  p-1 text-mypurple text-sm border border-mypurple rounded-xl hover:bg-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  <i className="fa-solid fa-file-lines" />
                  <p className="font-semibold">Nouveau devis</p>
                </Link>
              </div>
              <p className="font-semibold text-sm">
                Envoyez à vos clients des devis qu{"'"}ils peuvent approuver en
                ligne.
              </p>
            </div>
            <div className="flex flex-col gap-4 pb-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Interventions</span>
                <Link
                  href="/jobs/new-job"
                  className="flex items-center justify-center gap-1  p-1 text-mypurple text-sm border border-mypurple rounded-xl hover:bg-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  <i className="fa-solid fa-file-lines" />
                  <p className="font-semibold">Nouvelle intervention</p>
                </Link>
              </div>
              <p className="font-semibold text-sm">
                Planifiez vos interventions avec tous les détails nécessaires
                pour les mener à bien.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Facturation</span>
                <Link
                  href="/invoices"
                  className="flex items-center justify-center gap-1  p-1 text-mypurple text-sm border border-mypurple rounded-xl hover:bg-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  <i className="fa-solid fa-file-lines" />
                  <p className="font-semibold">Nouvelle facture</p>
                </Link>
              </div>
              <p className="font-semibold text-sm">
                Envoyez à vos clients des factures qu{"'"}ils peuvent payer en
                ligne.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashbaordPage;

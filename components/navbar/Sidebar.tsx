"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { logoutFn } from "@/core/infrastructure/gateways/auth.gateway";

interface SidebarProps {
  sidebarRef?: React.RefObject<HTMLDivElement | null>;
}

const Sidebar = ({ sidebarRef }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    try {
      await logoutFn();
      router.push("/login");
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  };

  useEffect(() => {
    if (sidebarRef?.current) {
      sidebarRef.current.classList.add("-translate-x-full");
    }
  }, [pathname, sidebarRef]);

  return (
    <div
      ref={sidebarRef}
      id="sidebar"
      className="fixed z-40 w-[215px] bottom-0 left-0 h-screen p-5  transition-transform transform bg-white border-r border-zinc-100 -translate-x-full translate-y-16 md:translate-x-0 md:rounded-none"
    >
      <ul className="flex-1 flex flex-col justify-between gap-5 text-md font-semibold">
        <li className="w-full">
          <Link
            href="/"
            className={`${
              pathname === "/"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-home mr-2"></i>
            <span>Accueil</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/company"
            className={`${
              pathname === "/company"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-user mr-2"></i>
            <span>Mon profil</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/customers"
            className={`${
              pathname === "/customers"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-users mr-2"></i>
            <span>Clients</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/quotes"
            className={`${
              pathname === "/quotes"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-file-lines mr-2"></i>
            <span>Devis</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/jobs"
            className={`${
              pathname === "/jobs"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-screwdriver-wrench mr-2"></i>
            <span>Interventions</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/products"
            className={`${
              pathname === "/products"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10`}
          >
            <i className="fa-solid fa-toolbox mr-2"></i>
            <span>Prestations</span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/invoices"
            className={`${
              pathname === "/invoices"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block `}
          >
            <i className="fa-solid fa-credit-card mr-2"></i>
            <span>Factures </span>
          </Link>
        </li>
        <li className="w-full">
          <Link
            href="/files"
            className={`${
              pathname === "/files"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block`}
          >
            <i className="fa-solid fa-folder-open mr-2"></i>
            <span>Mes documents</span>
          </Link>
        </li>

        <li className="w-full">
          <div
            onClick={() => logout()}
            className={`${
              pathname === "/logout"
                ? "bg-linear-to-r from-[#7D43FB] to-[#A67BFC] text-white"
                : ""
            } w-full rounded-md p-2 py-2.5 block hover:bg-mypurple2/10 self-end cursor-pointer`}
          >
            <i className="fas fa-sign-out-alt mr-2"></i>
            <span>Déconnexion</span>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

"use client";

import IsAuthentificated from "@/components/auth/IsAuthenticated";
import Navbar from "@/components/navbar/Navbar";
import Sidebar from "@/components/navbar/Sidebar";
import { TokenProvider } from "@/components/providers/token-provider";
import React, { useRef } from "react";
import { Toaster } from "sonner";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <TokenProvider>
        <IsAuthentificated>
          <Toaster />
          <Navbar sidebarRef={sidebarRef} />
          <Sidebar sidebarRef={sidebarRef} />
          <div className="m-auto min-h-screen md:ml-[215px] mt-16">
            {children}
          </div>
        </IsAuthentificated>
      </TokenProvider>
    </>
  );
};

export default Layout;

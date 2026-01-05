"use client";
import { useAuthStore } from "@/core/stores/auth.store";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

interface NavbarProps {
  sidebarRef: React.RefObject<HTMLDivElement | null>;
}

const Navbar = ({ sidebarRef }: NavbarProps) => {
  const accessToken = useAuthStore((state) => state.accessToken);
  console.log(accessToken);

  const toggleSideBar = () => {
    if (sidebarRef.current) {
      sidebarRef.current.classList.toggle("-translate-x-full");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        !target.closest(".fa-bars") &&
        sidebarRef.current &&
        !sidebarRef.current.contains(target)
      ) {
        sidebarRef.current.classList.add("-translate-x-full");
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [sidebarRef]);

  return (
    <nav className="fixed z-50 top-0 w-full h-16 mb-20 px-2 md:px-5 shadow-sm bg-white">
      <div className="flex items-center gap-2 max-w-screen-2xl m-auto h-full">
        <button
          onClick={() => toggleSideBar()}
          className="p-2 flex-items-center justify-center text-mygrey text-2xl rounded-lg cursor-pointer md:hidden focus:bg-mypurple2 focus:text-white hover:bg-zinc-300 hover:text-white"
        >
          <i className="fa-solid fa-bars"></i>
        </button>
        <span
          className="text-[30px] bg-gradient-to-r from-baticloud1 to-baticloud3 bg-clip-text text-transparent mb-0.5 font-extrabold font-jakarta"
          style={{
            backgroundSize: "100% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Baticloud
        </span>
        <div className="flex-1 flex items-center justify-end w-full gap-10">
          <Link
            href="/customers/new-customer"
            type="submit"
            className="flex items-center self-end bg-gradient-to-r from-mypurple to-mypurple2 text-white text-sm font-bold p-2 md:px-3 rounded-3xl hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
          >
            <span className="bg-white rounded-full flex items-center justify-center h-4 w-4 text-mypurple mr-2">
              <i className="fa-solid fa-plus text-xs"></i>
            </span>
            Nouveau client
          </Link>
        </div>
        <Image
          src="/img/icons/user.png"
          alt="user"
          width={37}
          height={37}
          className="ml-2 rounded-full"
        />
      </div>
    </nav>
  );
};

export default Navbar;

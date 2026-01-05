import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const isValidPath = (pathname: string) => {
  const validPaths = [
    "/login",
    "/dashboard",
    "/customers",
    "/jobs",
    "/products",
    "/quotes",
    "/company",
  ];

  if (pathname === "/") {
    return true;
  }

  return validPaths.some((path) => pathname.startsWith(path));
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isValidPath(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|static|.*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};

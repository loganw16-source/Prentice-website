import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, accessToken } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const expectedToken = accessToken();
  const suppliedToken = request.cookies.get(ACCESS_COOKIE)?.value;

  if (expectedToken && suppliedToken === expectedToken) {
    return NextResponse.next();
  }

  const accessUrl = new URL("/access", request.url);
  accessUrl.searchParams.set("from", `${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(accessUrl);
}

export const config = {
  matcher: ["/((?!access|logout|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};

import { NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/auth";

export function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/access", request.url));
  response.cookies.delete(ACCESS_COOKIE);
  return response;
}

import { NextRequest, NextResponse } from "next/server";

// Full role enforcement happens against the JWT on the backend for every request;
// this middleware only prevents an obviously logged-out visitor from loading a dashboard shell.
const REFRESH_COOKIE = "sk_refresh_token";

export function middleware(request: NextRequest) {
  const hasSession = request.cookies.has(REFRESH_COOKIE);

  if (!hasSession) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirectTo", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

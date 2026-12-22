import { NextRequest, NextResponse } from "next/server";

const REFRESH_COOKIE = "sk_refresh_token";
const REFRESH_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

  if (!refreshToken) {
    return NextResponse.json({ message: "No active session" }, { status: 401 });
  }

  const backendResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!backendResponse.ok) {
    const response = NextResponse.json({ message: "Session expired" }, { status: 401 });
    response.cookies.delete(REFRESH_COOKIE);
    return response;
  }

  const data = await backendResponse.json();

  const response = NextResponse.json({ accessToken: data.accessToken, user: data.user });
  response.cookies.set(REFRESH_COOKIE, data.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_MAX_AGE_SECONDS,
  });
  return response;
}

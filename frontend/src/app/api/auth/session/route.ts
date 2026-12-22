import { NextRequest, NextResponse } from "next/server";

const REFRESH_COOKIE = "sk_refresh_token";
const REFRESH_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days, matches backend default

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { refreshToken } = body as { refreshToken?: string };

  if (!refreshToken) {
    return NextResponse.json({ message: "refreshToken is required" }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_MAX_AGE_SECONDS,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(REFRESH_COOKIE);
  return response;
}

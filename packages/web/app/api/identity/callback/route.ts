import { NextRequest, NextResponse } from "next/server";
import { getIdentityConfig, verifyIdentityToken } from "@/lib/identity";
import {
  createIdentitySession,
  IDENTITY_SESSION_COOKIE,
  IDENTITY_SESSION_MAX_AGE,
} from "@/lib/identity-session";
import { APP_BASE_PATH } from "@/lib/identity-routes";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  let token: string | null = null;
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => null)) as {
      access_token?: unknown;
    } | null;
    token = typeof body?.access_token === "string" ? body.access_token : null;
  } else {
    const form = await request.formData().catch(() => null);
    const value = form?.get("access_token");
    token = typeof value === "string" ? value : null;
  }

  const claims = token
    ? await verifyIdentityToken(token, getIdentityConfig())
    : null;
  if (!claims) {
    return NextResponse.json(
      { error: "invalid_identity_token" },
      { status: 401 },
    );
  }

  const response = NextResponse.redirect(
    new URL(`${APP_BASE_PATH}/admin`, request.url),
    303,
  );
  response.cookies.set(IDENTITY_SESSION_COOKIE, createIdentitySession(claims), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: IDENTITY_SESSION_MAX_AGE,
  });
  return response;
}

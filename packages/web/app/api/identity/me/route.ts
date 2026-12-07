import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { readIdentitySession } from "@/lib/identity-session";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const claims = readIdentitySession(cookieStore.get("avatar_identity")?.value);
  if (!claims) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    user: {
      id: claims.sub,
      uid: claims.sub,
      email: claims.email ?? "",
      displayName: claims.email ?? claims.sub,
      role: claims.role,
    },
  });
}

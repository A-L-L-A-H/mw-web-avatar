import { createHmac, timingSafeEqual } from "node:crypto";
import type { IdentityClaims } from "./identity";

const COOKIE_NAME = "avatar_identity";
const SESSION_TTL_SECONDS = 15 * 60;
const SESSION_SECRET_ENV = "IDENTITY_SESSION_SECRET";

interface IdentitySession {
  claims: IdentityClaims;
  expiresAt: number;
}

function sessionSecret(): string | null {
  const value = process.env[SESSION_SECRET_ENV]?.trim();
  return value && value.length >= 32 ? value : null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createIdentitySession(claims: IdentityClaims): string {
  const secret = sessionSecret();
  if (!secret) {
    throw new Error(`${SESSION_SECRET_ENV} must be at least 32 characters`);
  }
  const session: IdentitySession = {
    claims,
    expiresAt: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function readIdentitySession(
  token: string | undefined,
): IdentityClaims | null {
  const secret = sessionSecret();
  if (!secret || !token) return null;
  const [payload, signature, ...extra] = token.split(".");
  if (!payload || !signature || extra.length > 0) return null;
  const expected = sign(payload, secret);
  if (
    signature.length !== expected.length ||
    !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return null;
  }
  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as IdentitySession;
    if (
      !Number.isFinite(session.expiresAt) ||
      session.expiresAt <= Math.floor(Date.now() / 1000) ||
      !session.claims ||
      typeof session.claims.sub !== "string" ||
      (session.claims.role !== "owner" && session.claims.role !== "admin")
    ) {
      return null;
    }
    return session.claims;
  } catch {
    return null;
  }
}

export const IDENTITY_SESSION_COOKIE = COOKIE_NAME;
export const IDENTITY_SESSION_MAX_AGE = SESSION_TTL_SECONDS;

import { createRemoteJWKSet, jwtVerify } from "jose";

export interface IdentityClaims {
  sub: string;
  tenantId: string;
  email: string | null;
  role: "owner" | "admin";
  scope: string;
}

export interface IdentityConfig {
  jwksUrl: string | null;
  issuer: string;
  audience: string;
  tenantClaim: string;
}

export function getIdentityConfig(): IdentityConfig {
  const jwksUrl = process.env.IDENTITY_JWKS_URL?.trim() || null;
  if (jwksUrl) {
    new URL(jwksUrl);
  }
  return {
    jwksUrl,
    issuer: process.env.IDENTITY_ISSUER?.trim() || "mw-identity",
    audience: process.env.IDENTITY_AUDIENCE?.trim() || "mw-identity",
    tenantClaim: process.env.IDENTITY_TENANT_CLAIM?.trim() || "tid",
  };
}

const jwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function remoteJwks(url: string) {
  let set = jwksCache.get(url);
  if (!set) {
    set = createRemoteJWKSet(new URL(url));
    jwksCache.set(url, set);
  }
  return set;
}

/** Verifies an RS256 access token minted by mw-identity. Returns null when disabled or invalid. */
export async function verifyIdentityToken(
  token: string,
  config: IdentityConfig,
): Promise<IdentityClaims | null> {
  if (!config.jwksUrl) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(
      Buffer.from(parts[0]!, "base64url").toString("utf8"),
    ) as { alg?: string };
    if (header.alg !== "RS256") return null;
  } catch {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, remoteJwks(config.jwksUrl), {
      issuer: config.issuer,
      audience: config.audience,
      algorithms: ["RS256"],
    });
    const sub = typeof payload.sub === "string" ? payload.sub : null;
    const tenantId = payload[config.tenantClaim];
    if (!sub || typeof tenantId !== "string" || tenantId.length === 0) {
      return null;
    }
    const scope = typeof payload.scope === "string" ? payload.scope : "";
    const roleClaim = payload.role;
    const role =
      roleClaim === "owner" ||
      roleClaim === "admin" ||
      scope.split(/\s+/).includes("admin")
        ? roleClaim === "owner"
          ? "owner"
          : "admin"
        : null;
    if (!role) return null;
    return {
      sub,
      tenantId,
      email: typeof payload.email === "string" ? payload.email : null,
      role,
      scope,
    };
  } catch {
    return null;
  }
}

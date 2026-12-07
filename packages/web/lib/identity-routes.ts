export const IDENTITY_BASE_URL =
  process.env.NEXT_PUBLIC_IDENTITY_URL?.trim().replace(/\/$/, "") ||
  "https://identity.e-isp.id";

export const IDENTITY_LOGIN_PATH = "/login";

export const APP_BASE_PATH =
  process.env.NEXT_PUBLIC_APP_BASE_PATH?.trim().replace(/\/$/, "") || "";

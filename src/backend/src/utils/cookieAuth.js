const isProd = () => process.env.NODE_ENV === "production";

/**
 * Cross-subdomain cookie options for admin/main frontends
 * (admin.greenfibre.org / www.greenfibre.org → api.greenfibre.org).
 * SameSite=strict blocks credentialed cross-origin cookies.
 */
export const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const baseCookieOptions = (maxAge = 7 * 24 * 60 * 60 * 1000) => ({
    httpOnly: true,
    secure: isProd(),
    sameSite: isProd() ? "none" : "lax",
    maxAge,
    path: "/",
    ...(isProd() && process.env.COOKIE_DOMAIN
        ? { domain: process.env.COOKIE_DOMAIN }
        : {}),
});

export const USER_TOKEN_COOKIE = "token";
export const ADMIN_TOKEN_COOKIE = "admin_token";

export const getAuthCookieOptions = (maxAge = 7 * 24 * 60 * 60 * 1000) =>
    baseCookieOptions(maxAge);
export const authCookieOptions = baseCookieOptions();
export const authCookieOptions30d = baseCookieOptions(THIRTY_DAYS_MS);
export const clearAuthCookieOptions = {
    httpOnly: true,
    secure: isProd(),
    sameSite: isProd() ? "none" : "lax",
    path: "/",
    ...(isProd() && process.env.COOKIE_DOMAIN
        ? { domain: process.env.COOKIE_DOMAIN }
        : {}),
};

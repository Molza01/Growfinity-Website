// Set only for the approved public deployment. Keep preview builds private.
const domain = process.env.APPROVED_SITE_URL;
export const publicOrigin =
  domain && process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  URL.canParse(domain) && new URL(domain).protocol === "https:"
    ? new URL(domain).origin
    : undefined;

const allowed = new Set(["/launcher/points", "/launcher/points/claim", "/launcher/authorize"]);

export function signInReturn(value) {
  if (typeof value === "string" && value.startsWith("/")) {
    try {
      const url = new URL(value, "https://www.playlivetiktok.com");
      if (url.origin === "https://www.playlivetiktok.com" && allowed.has(url.pathname)) {
        return url.pathname + url.search;
      }
    } catch { /* An incomplete link goes back to the account page. */ }
  }
  return "/launcher/account";
}

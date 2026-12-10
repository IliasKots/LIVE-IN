const origin = "https://www.playlivetiktok.com";
const routes = ["/", "/download", "/setup-guide", "/faq", "/access", "/Terms-of-service", "/Disclaimer", "/Refund-Policy", "/Privacy-Policy"];

export default function sitemap() {
  return routes.map(path => ({ url: new URL(path, origin).href }));
}

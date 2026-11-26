export const SITE_URL = "https://www.oceancountyjunkremoval.com";

export function stormServiceSchema({
  path,
  name,
  description,
  area,
}: {
  path: string;
  name: string;
  description: string;
  area: { "@type": string; name: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType: "Storm debris removal",
    description,
    url: `${SITE_URL}${path}`,
    areaServed: area,
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://oceancountyjunkremoval.com/#business",
      name: "Ocean County Junk Removal",
      telephone: "+1-609-384-5223",
    },
  };
}

import { SiteHome } from "@/components/site/site-home";
import { JsonLd } from "@/components/seo/json-ld";
import { buildOrganizationJsonLd } from "@/lib/seo/organization";
import { getSiteUrl } from "@/lib/site-url";
import { contact } from "@/lib/public-site";

export default function Home() {
  return (
    <>
      <JsonLd data={buildOrganizationJsonLd(getSiteUrl(), contact)} />
      <SiteHome />
    </>
  );
}

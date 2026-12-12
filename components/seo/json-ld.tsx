// Renders structured data as recommended by the Next.js JSON-LD guide. `<` is escaped so a
// value can never close the script tag (XSS), even if content later comes from a CMS.
export function JsonLd({ data }: Readonly<{ data: object }>) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

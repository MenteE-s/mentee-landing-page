import { organizationSchema, websiteSchema } from "@/lib/schema";

type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

/**
 * Renders JSON-LD structured data. `<` is escaped per the Next.js guidance so
 * that content strings cannot break out of the script element.
 */
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

/** Site-wide Organization + WebSite entities, rendered once in the root layout. */
export function SiteJsonLd() {
  return <JsonLd data={[organizationSchema(), websiteSchema()]} />;
}

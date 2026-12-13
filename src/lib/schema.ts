import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_NAME_FULL, SITE_URL, SOCIAL_LINKS } from "./site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdNode = Record<string, unknown>;

const CONTEXT = "https://schema.org";

/** Core Organization entity. Everything else points back to this @id. */
export function organizationSchema(): JsonLdNode {
  return {
    "@context": CONTEXT,
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: [SITE_NAME_FULL, "MENTEE", "MenteEAI"],
    url: SITE_URL,
    description:
      "MenteE AI is an umbrella for research aimed at humanity. We take on fields where the answer is not settled, build the smallest thing that can be checked, and publish the method, the numbers and the failures.",
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: absoluteUrl("/icon-512.png"),
      contentUrl: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: absoluteUrl("/og.png"),
    email: "syab@menteeai.org",
    address: {
      "@type": "PostalAddress",
      streetAddress: "182-184 High Street North, East Ham",
      addressLocality: "London",
      addressRegion: "England",
      postalCode: "E6 2JA",
      addressCountry: "GB",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "syab@menteeai.org",
      availableLanguage: ["English"],
    },
    founder: [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#syed-syab-ahmad-shah`,
        name: "Syed Syab Ahmad Shah",
        jobTitle: "Founder & Lead Engineer",
        url: "https://syab.tech",
        sameAs: ["https://syab.tech", "https://www.linkedin.com/in/syedsyab/"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#sania-shakeel`,
        name: "Sania Shakeel",
        jobTitle: "Co-Founder & Data Scientist",
        sameAs: [
          "https://saniaa.vercel.app/",
          "https://www.linkedin.com/in/saniashakeel/",
        ],
      },
    ],
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.huggingface,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.x,
      SOCIAL_LINKS.instagram,
    ],
    knowsAbout: [
      "multilingual embeddings",
      "information retrieval",
      "Arabic natural language processing",
      "Urdu natural language processing",
      "knowledge distillation",
      "adaptive computation",
      "autonomous software agents",
      "low-resource language modelling",
    ],
  };
}

/** WebSite entity, tied to the Organization. */
export function websiteSchema(): JsonLdNode {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME_FULL,
    alternateName: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export interface PageSchemaOptions {
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "TechArticle" | "ProfilePage";
  aboutId?: string;
}

/** WebPage node for a single URL. */
export function webPageSchema({
  path,
  title,
  description,
  type = "WebPage",
  aboutId = ORG_ID,
}: PageSchemaOptions): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": aboutId },
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for a page. Include the current page as the final item. */
export function breadcrumbSchema(path: string, items: Crumb[]): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage node. Answers should be plain text. */
export function faqPageSchema(
  path: string,
  faqs: { q: string; a: string }[],
): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export interface ArticleSchemaOptions {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  authorName: string;
  authorUrl?: string;
  keywords?: string[];
  articleSection?: string;
  image?: string;
}

/** BlogPosting node for an article page. */
export function blogPostingSchema({
  path,
  title,
  description,
  datePublished,
  authorName,
  authorUrl,
  keywords,
  articleSection,
  image = "/og.png",
}: ArticleSchemaOptions): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    url,
    datePublished,
    author: {
      "@type": "Person",
      name: authorName,
      ...(authorUrl ? { url: authorUrl } : {}),
    },
    publisher: { "@id": ORG_ID },
    image: [absoluteUrl(image)],
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${absoluteUrl("/blog")}#blog` },
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    ...(articleSection ? { articleSection } : {}),
    inLanguage: "en",
  };
}

/** Blog collection node for the index page. */
export function blogSchema(
  posts: { title: string; path: string; datePublished: string; description: string }[],
): JsonLdNode {
  const url = absoluteUrl("/blog");
  return {
    "@context": CONTEXT,
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: "MenteE AI Blog",
    description:
      "Research notes, product updates and engineering write-ups from MenteE AI.",
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(post.path),
      datePublished: post.datePublished,
      description: post.description,
    })),
  };
}

export interface ScholarlyArticleOptions {
  /** Stable id fragment, e.g. "acp". */
  slug: string;
  title: string;
  description?: string;
  authors: string[];
  datePublished?: string;
  doi?: string;
  url?: string;
  publisher?: string;
  inLanguage?: string[];
  /** Page path that documents this work, when one exists. */
  pagePath?: string;
}

/** ScholarlyArticle node for a preprint or technical report. */
export function scholarlyArticleSchema({
  slug,
  title,
  description,
  authors,
  datePublished,
  doi,
  url,
  publisher,
  inLanguage,
  pagePath,
}: ScholarlyArticleOptions): JsonLdNode {
  const idBase = pagePath ? absoluteUrl(pagePath) : absoluteUrl("/research");
  return {
    "@context": CONTEXT,
    "@type": "ScholarlyArticle",
    "@id": `${idBase}#${slug}`,
    name: title,
    headline: title,
    ...(description ? { description } : {}),
    author: authors.map((name) => ({ "@type": "Person", name })),
    publisher: publisher
      ? { "@type": "Organization", name: publisher }
      : { "@id": ORG_ID },
    ...(datePublished ? { datePublished } : {}),
    ...(doi
      ? {
          identifier: { "@type": "PropertyValue", propertyID: "DOI", value: doi },
          sameAs: `https://doi.org/${doi}`,
        }
      : {}),
    ...(url ? { url } : {}),
    ...(inLanguage?.length ? { inLanguage } : {}),
    isPartOf: { "@id": `${idBase}#webpage` },
  };
}

export interface SoftwareSchemaOptions {
  path: string;
  name: string;
  description: string;
  category?: "BusinessApplication" | "DeveloperApplication" | "EducationalApplication";
  url?: string;
  sameAs?: string[];
  codeRepository?: string;
  license?: string;
  programmingLanguage?: string;
}

/** SoftwareApplication node for a product page. */
export function softwareApplicationSchema({
  path,
  name,
  description,
  category = "DeveloperApplication",
  url,
  sameAs,
  codeRepository,
  license,
  programmingLanguage,
}: SoftwareSchemaOptions): JsonLdNode {
  const pageUrl = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "SoftwareApplication",
    "@id": `${pageUrl}#software`,
    name,
    description,
    applicationCategory: category,
    operatingSystem: "Any",
    url: url ?? pageUrl,
    creator: { "@id": ORG_ID },
    ...(sameAs?.length ? { sameAs } : {}),
    ...(codeRepository || license || programmingLanguage
      ? {
          softwareHelp: pageUrl,
          ...(codeRepository ? { codeRepository } : {}),
          ...(license ? { license } : {}),
          ...(programmingLanguage ? { programmingLanguage } : {}),
        }
      : {}),
  };
}

export interface SoftwareSourceCodeOptions {
  path: string;
  name: string;
  description: string;
  codeRepository?: string;
  programmingLanguage?: string;
  license?: string;
  url?: string;
  sameAs?: string[];
  version?: string;
}

/** SoftwareSourceCode node for an open model or library page. */
export function softwareSourceCodeSchema({
  path,
  name,
  description,
  codeRepository,
  programmingLanguage,
  license,
  url,
  sameAs,
  version,
}: SoftwareSourceCodeOptions): JsonLdNode {
  const pageUrl = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "SoftwareSourceCode",
    "@id": `${pageUrl}#software`,
    name,
    description,
    url: url ?? pageUrl,
    creator: { "@id": ORG_ID },
    ...(codeRepository ? { codeRepository } : {}),
    ...(programmingLanguage ? { programmingLanguage } : {}),
    ...(license ? { license } : {}),
    ...(sameAs?.length ? { sameAs } : {}),
    ...(version ? { version } : {}),
  };
}

/** ItemList node, used for product/research indexes. */
export function itemListSchema(
  path: string,
  name: string,
  items: { name: string; path: string; description?: string }[],
): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    "@id": `${url}#items`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

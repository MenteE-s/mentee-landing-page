import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbSchema,
  scholarlyArticleSchema,
  webPageSchema,
} from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import {
  chapterPublications,
  getPublication,
} from "@/lib/publications";
import {
  V1Approach,
  V1Efficiency,
  V1Limitations,
  V1ProtocolA,
  V1ProtocolB,
  V1Strengths,
} from "@/components/research/V1Chapter";
import {
  V3Approach,
  V3Benchmarks,
  V3KeyFinding,
  V3Limitations,
  V3Strengths,
} from "@/components/research/V3Chapter";
import {
  V4Approach,
  V4Benchmarks,
  V4Limitations,
  V4Speed,
  V4Strengths,
} from "@/components/research/V4Chapter";
import {
  Code3bData,
  Code3bEval,
  Code3bLimitations,
  Code3bRoadmap,
  Code3bStrengths,
  Code3bThesis,
  Code3bTraining,
  Code3bWeights,
} from "@/components/research/Code3bChapter";

export const dynamicParams = false;

const chapterSections: Record<string, React.ReactNode> = {
  "mentee-code-3b": (
    <>
      <Code3bThesis />
      <Code3bData />
      <Code3bTraining />
      <Code3bEval />
      <Code3bStrengths />
      <Code3bLimitations />
      <Code3bRoadmap />
      <Code3bWeights />
    </>
  ),
  "mentee-embed-v4": (
    <>
      <V4Approach />
      <V4Benchmarks />
      <V4Speed />
      <V4Strengths />
      <V4Limitations />
    </>
  ),
  "mentee-embed-v3": (
    <>
      <V3Approach />
      <V3Benchmarks />
      <V3KeyFinding />
      <V3Strengths />
      <V3Limitations />
    </>
  ),
  "mentee-embed-v1": (
    <>
      <V1Approach />
      <V1ProtocolA />
      <V1ProtocolB />
      <V1Efficiency />
      <V1Strengths />
      <V1Limitations />
    </>
  ),
};

export function generateStaticParams() {
  return chapterPublications.map((publication) => ({
    model: publication.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ model: string }>;
}): Promise<Metadata> {
  const { model } = await params;
  const publication = getPublication(model);
  if (!publication?.pagePath) return {};
  return pageMetadata({
    title: publication.seoTitle,
    description: publication.description,
    path: publication.pagePath,
    type: "article",
    keywords: [
      publication.label,
      "MenteE AI research",
      "open research",
      "benchmarks",
      "limitations",
    ],
  });
}

export default async function ResearchChapterPage({
  params,
}: {
  params: Promise<{ model: string }>;
}) {
  const { model } = await params;
  const publication = getPublication(model);
  const sections = chapterSections[model];
  if (!publication?.pagePath || !sections) notFound();

  const article = scholarlyArticleSchema({
    slug: publication.slug,
    title: publication.title,
    description: publication.description,
    authors: publication.authors,
    datePublished: publication.datePublished,
    doi: publication.doi,
    url: publication.url,
    publisher: publication.publisher,
    inLanguage: publication.inLanguage,
    pagePath: publication.pagePath,
  });

  const related = chapterPublications.filter(
    (item) => item.slug !== publication.slug,
  );

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: publication.pagePath,
            title: publication.seoTitle,
            description: publication.description,
            type: "TechArticle",
            aboutId: String(article["@id"]),
          }),
          article,
          breadcrumbSchema(publication.pagePath, [
            { name: "Home", path: "/" },
            { name: "Research", path: "/research" },
            { name: publication.label, path: publication.pagePath },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <header className="mx-auto max-w-3xl px-6 pb-2 pt-20 md:pt-24">
          <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
            MenteE AI · Research chapter
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {publication.label}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
            {publication.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-700">
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-black hover:no-underline"
            >
              {publication.doi ? `DOI ${publication.doi}` : "Model card"} →
            </a>
            <Link
              href="/research"
              className="underline underline-offset-4 hover:text-black hover:no-underline"
            >
              Open the interactive research hub →
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6 pb-20">{sections}</div>

        <section className="border-t border-neutral-100 bg-neutral-50">
          <div className="mx-auto max-w-3xl px-6 py-12">
            <h2 className="text-sm font-medium uppercase tracking-wide text-neutral-500">
              More research
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.pagePath!}
                    className="block rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-900 hover:text-black"
                  >
                    {item.label}
                    <span className="mt-0.5 block text-xs font-normal text-neutral-500">
                      {item.seoTitle}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className="block rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-900 hover:text-black"
                >
                  MenteE AI Blog
                  <span className="mt-0.5 block text-xs font-normal text-neutral-500">
                    Research notes and product write-ups
                  </span>
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-xs text-neutral-400">
              Chapter URL: {absoluteUrl(publication.pagePath)}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

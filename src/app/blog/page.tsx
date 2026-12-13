import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { BlogUmbrella } from "@/components/BlogUmbrella";
import { JsonLd } from "@/components/JsonLd";
import {
  blogSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { sortedPosts as posts } from "./posts";

const BLOG_TITLE = "Blog: AI Research Notes & Product Updates";
const BLOG_DESCRIPTION =
  "Research notes, product updates and founder insights from MenteE AI: multilingual embeddings, adaptive computation, coding agents, and building AI for Arabic, English and Urdu.";

export const metadata: Metadata = pageMetadata({
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  path: "/blog",
  keywords: [
    "MenteE AI blog",
    "menteeai.org",
    "syab.tech",
    "Syed Syab Ahmad",
    "mentee-embed",
    "multilingual embeddings",
    "Arabic NLP",
    "Urdu NLP",
    "adaptive computation",
    "test-time compute",
    "coding agent model",
    "LoRA fine-tuning",
    "AI products",
  ],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/blog",
            title: BLOG_TITLE,
            description: BLOG_DESCRIPTION,
            type: "CollectionPage",
          }),
          breadcrumbSchema("/blog", [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          blogSchema(
            posts.map((post) => ({
              title: post.title,
              path: `/blog/${post.slug}`,
              datePublished: post.date,
              description: post.excerpt,
            })),
          ),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-8 pt-20 md:pt-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">MenteE AI · Blog</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
                Blog
              </h1>
              <p className="mt-4 max-w-2xl text-neutral-600">
                Product updates, research notes and building in public — from the{" "}
                <strong>MenteE AI</strong> team. Read the{" "}
                <Link href="/research" className="underline underline-offset-4">
                  technical report
                </Link>{" "}
                and{" "}
                <Link href="/embed-models" className="underline underline-offset-4">
                  model card
                </Link>{" "}
                for mentee-embed-v1.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mx-auto max-w-sm rounded-[2rem] bg-[#F2EAD9] p-6">
                <BlogUmbrella className="w-full" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Featured post */}
        {(() => {
          const featured = posts[0];
          const rest = posts.slice(1);
          return (
            <>
              <section className="mx-auto max-w-6xl px-6 pb-10">
                <Reveal>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="group grid overflow-hidden rounded-2xl border border-neutral-200 bg-white md:grid-cols-5"
                  >
                    <div className="flex flex-col p-8 md:col-span-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="rounded-full bg-neutral-900 px-2.5 py-1 font-medium text-white">Featured</span>
                        <span className="text-neutral-500">
                          <time dateTime={featured.date}>
                            {new Date(`${featured.date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
                          </time>{" "}
                          · {featured.readTime}
                        </span>
                      </div>
                      <h2 className="mt-4 text-2xl font-semibold leading-tight text-neutral-900 group-hover:underline underline-offset-4 sm:text-3xl">
                        {featured.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-600">{featured.excerpt}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {featured.tags.map((t) => (
                          <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="mt-6 inline-flex items-center text-sm font-medium text-neutral-900">
                        Read article <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                    <div className="hidden bg-neutral-50 p-8 md:col-span-2 md:flex md:flex-col md:justify-center">
                      <p className="text-sm font-medium text-neutral-900">{featured.coverLabel}</p>
                      <p className="mt-2 text-sm text-neutral-600">{featured.tags.join(" · ")}</p>
                      <div className="mt-4 h-px bg-neutral-200" />
                      <p className="mt-4 text-xs uppercase tracking-wide text-neutral-500">By {featured.author}</p>
                    </div>
                  </Link>
                </Reveal>
              </section>

              <section className="mx-auto max-w-6xl px-6 pb-20">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-sm font-medium uppercase tracking-wide text-neutral-500">Latest articles</h3>
                  <span className="text-xs text-neutral-400">{rest.length} articles</span>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p, i) => (
                    <Reveal key={p.slug} delay={i * 0.06}>
                      <Link
                        href={`/blog/${p.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-900"
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded-full bg-neutral-900 px-2.5 py-1 font-medium text-white">{p.coverLabel}</span>
                          <span className="text-neutral-500">
                            <time dateTime={p.date}>
                              {new Date(`${p.date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}
                            </time>{" "}
                            · {p.readTime}
                          </span>
                        </div>
                        <h2 className="mt-4 line-clamp-3 text-lg font-semibold leading-snug text-neutral-900 group-hover:underline underline-offset-4">
                          {p.title}
                        </h2>
                        <p className="mt-3 line-clamp-3 flex-1 text-sm text-neutral-600">{p.excerpt}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.tags.map((t) => (
                            <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600">
                              {t}
                            </span>
                          ))}
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </section>
            </>
          );
        })()}
      </main>
      <Footer />
    </>
  );
}

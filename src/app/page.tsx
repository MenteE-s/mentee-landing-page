import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Method } from "@/components/Method";
import { AcpTeaser } from "@/components/AcpTeaser";
import { ResearchTeaser } from "@/components/ResearchTeaser";
import { Capabilities } from "@/components/Capabilities";
import { Team } from "@/components/Team";
import { ProductCards } from "@/components/ProductCards";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { NotificationBubble } from "@/components/NotificationBubble";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema, webPageSchema } from "@/lib/schema";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { sortedPosts } from "./blog/posts";

const HOME_TITLE = "MenteE AI — Research for humanity";
const HOME_DESCRIPTION =
  "MenteE AI is a research and technology company building open multilingual embeddings, autonomous coding agents, and applied AI systems for humanity.";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "MenteE", "MenteE AI", "menteeai.org", "AI research company",
    "research organization", "open research", "applied research",
    "mentee-embed", "multilingual embeddings", "Arabic NLP", "Urdu NLP",
    "reproducible", "Think While You Speak", "adaptive computation",
    "autonomous software engineering", "Syed Syab Ahmad", "syab.tech",
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/",
            title: HOME_TITLE,
            description: HOME_DESCRIPTION,
          }),
          faqPageSchema("/", faqs),
        ]}
      />
      <Navbar />
      <AnnouncementBar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Marquee />
        <Method />
        <AcpTeaser />
        <ResearchTeaser />
        <Capabilities />
        <ProductCards />
        <Team />
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">Blog</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900">Latest articles</h2>
              <p className="mt-2 max-w-xl text-sm text-neutral-600">
                Product updates, research notes and founder insights.
              </p>
            </div>
            <Link href="/blog" className="hidden text-sm font-medium text-neutral-900 underline underline-offset-4 hover:no-underline sm:block">
              View all →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {sortedPosts.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-neutral-200 p-6 hover:border-neutral-900">
                <div className="text-xs text-neutral-500">{p.coverLabel} · {p.readTime}</div>
                <h3 className="mt-3 line-clamp-2 text-base font-semibold text-neutral-900 group-hover:underline underline-offset-4">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-neutral-600">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <NotificationBubble />
    </>
  );
}

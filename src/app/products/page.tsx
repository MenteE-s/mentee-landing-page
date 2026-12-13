import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";

const PRODUCTS_TITLE = "Products: RecruAI, mentee-embed, MenteE SWE";
const PRODUCTS_DESCRIPTION =
  "MenteE builds production AI platforms and open models: RecruAI for AI hiring, mentee-embed for multilingual embeddings, MenteE Code 3B, and the MenteE SWE agent.";

export const metadata: Metadata = pageMetadata({
  title: PRODUCTS_TITLE,
  description: PRODUCTS_DESCRIPTION,
  path: "/products",
  keywords: [
    "RecruAI", "MenteE products", "AI hiring platform", "AI interview platform",
    "job portal Pakistan", "Gulf jobs UAE Saudi Qatar Kuwait Bahrain", "MenteE Embed",
    "multilingual embeddings", "MenteE Code 3B", "coding agent model",
    "LoRA fine-tune", "MenteE SWE", "autonomous coding agent",
    "Think While You Speak", "adaptive computation", "test-time compute",
    "recruitment automation", "ATS scoring", "CV optimization AI",
  ],
});

const products = [
  {
    label: "MenteE Embed",
    tag: null,
    href: "/research",
    hrefLabel: "Read the research",
    d: "Compact multilingual text embedding model — ~41M params, trained from scratch for Arabic, English, and Urdu retrieval. 384-dimensional outputs, up to 512-token context, fully reproducible. Apache 2.0.",
    stats: [
      { k: "~41M", v: "Parameters" },
      { k: "384", v: "Dimensions" },
      { k: "3", v: "Languages" },
      { k: "Apache 2.0", v: "License" },
    ],
  },
  {
    label: "MenteE Code 3B",
    tag: "v1",
    href: "/research/mentee-code-3b",
    hrefLabel: "Read the report",
    d: "A 3B coding-agent model fine-tuned on 53,567 execution-verified agent trajectories. Trained for $0.13 on one RTX 5090, with the HumanEval regression published on purpose alongside the root cause and the v2 fix. GGUF builds included. Apache 2.0.",
    stats: [
      { k: "3B", v: "Parameters" },
      { k: "53,567", v: "Trajectories" },
      { k: "$0.13", v: "Training cost" },
      { k: "Apache 2.0", v: "License" },
    ],
  },
  {
    label: "Think While You Speak",
    tag: "Preprint",
    href: "/research?model=acp",
    hrefLabel: "Read the preprint",
    d: "A model that learns when to think: a fast linear path answers by default, an episodic memory gates a deliberate pathway, and the routing gradient is measured at 10 seeds. DOI 10.5281/zenodo.24353178. NumPy only, CPU only, MIT.",
    stats: [
      { k: "93.5%", v: "Accuracy" },
      { k: "98.7%", v: "Routing Acc." },
      { k: "67.2%", v: "Deliberation" },
      { k: "DOI", v: "Zenodo" },
    ],
  },
  {
    label: "MenteE SWE",
    tag: "Beta",
    href: "/products/swe",
    hrefLabel: "Learn more",
    d: "Autonomous software-engineering agent that lives in your terminal. Investigates your repository, plans changes, edits files, verifies with your tests, and reports with evidence. Model-agnostic, safe by design.",
    stats: [
      { k: "Model-agnostic", v: "Kimi, GLM, Z.ai" },
      { k: "Safe", v: "No silent deletions" },
      { k: "Persistent", v: "Memory across sessions" },
      { k: "MIT", v: "Licensed" },
    ],
  },
  {
    label: "RecruAI",
    tag: "Live",
    href: "/products/recruai",
    hrefLabel: "Explore platform",
    d: "AI-powered hiring and interview platform — job matching, CV optimization with ATS scoring, unlimited mock interviews, hiring pipeline automation, AI screening agents, and organization analytics. Built for Pakistan and expanding across the Gulf: UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman.",
    stats: [
      { k: "AI", v: "Matching" },
      { k: "ATS", v: "Scoring" },
      { k: "Pipeline", v: "Automation" },
      { k: "Gulf", v: "Coverage" },
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/products",
            title: PRODUCTS_TITLE,
            description: PRODUCTS_DESCRIPTION,
            type: "CollectionPage",
          }),
          breadcrumbSchema("/products", [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          itemListSchema(
            "/products",
            "MenteE products and open models",
            products.map((product) => ({
              name: product.label,
              path: product.href.split("?")[0],
              description: product.d,
            })),
          ),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-8 pt-20 md:pt-28">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
              Products
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
              Platforms built for production, not demos.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              Every MenteE platform is engineered for reliability at scale —
              designed to be used, not just shown.
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="border-t border-neutral-200">
            {products.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.08}>
                <article className="grid gap-6 border-b border-neutral-200 py-12 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs text-neutral-400">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                        {p.label}
                      </h2>
                      {p.tag && (
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            p.tag === "Live"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {p.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600">
                      {p.d}
                    </p>
                    <Link
                      href={p.href}
                      className="mt-6 inline-block text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:no-underline"
                    >
                      {p.hrefLabel} →
                    </Link>
                  </div>

                  <div className="md:col-span-4 md:pl-8">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                      {p.stats.map((s) => (
                        <div key={s.v} className="min-w-0">
                          <dd className="text-sm font-semibold tracking-tight text-neutral-900">
                            {s.k}
                          </dd>
                          <dt className="mt-0.5 text-xs text-neutral-500">
                            {s.v}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-neutral-100 bg-neutral-50">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
                Want to see our platforms in action?
              </h2>
              <div className="mt-6 flex justify-center">
                <Link
                  href="/contact"
                  className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-105"
                >
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

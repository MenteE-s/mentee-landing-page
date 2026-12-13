"use client";

import Link from "next/link";
import { Reveal, PublicationCard } from "./shared";
import type { ModelId } from "./data";
import { chapterPublications } from "@/lib/publications";

export function Overview({ model }: { model: ModelId }) {
  return (
    <section id="overview" className="scroll-mt-24">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
          MenteE AI · Open Research
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Open research: embeddings, adaptive computation, coding agents
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
          Three open research lines, all with full numbers and honest
          limitations. <strong>Think While You Speak</strong>: a NumPy-only
          architecture where a memory-aware monitor decides when a model should
          think. <strong>MenteE Code 3B</strong>: a coding model built from
          53,567 execution-verified agent trajectories, regression published
          on purpose. <strong>mentee-embed</strong>: trilingual embedding
          models (Arabic, English, Urdu) trained entirely from scratch, v1
          through v4.
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="mt-8">
          <PublicationCard
            version={
              model === "acp" ? "acp" : model === "code3b" ? "code3b" : "v4"
            }
          />
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-400">
            Standalone chapters
          </span>
          {chapterPublications.map((publication) => (
            <Link
              key={publication.slug}
              href={publication.pagePath!}
              className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-900 hover:text-black"
            >
              {publication.label}
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

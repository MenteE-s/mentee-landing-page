"use client";

import { useState } from "react";

const BIBTEX_V1 = `@software{shah2026menteeembedv1,
  title = {mentee-embed: Training Competitive
    Multilingual Text Embeddings from Scratch
    for Arabic, English, and Urdu},
  author = {Shah, Syed Syab Ahmad and
    Sania, Shakeel and Hamza, Rustam and
    Mahboob, Khan},
  year = {2026},
  publisher = {Zenodo},
  version = {v1.0.0},
  doi = {10.5281/zenodo.22087139},
  url = {https://doi.org/10.5281/zenodo.22087139}
}`;

const BIBTEX_V3 = `@misc{mentee-embed-v3-2026,
  title   = {mentee-embed-v3: Trilingual Text Embeddings Trained from Scratch},
  author  = {Syed Syab Ahmad Shah and Team MenteE AI},
  year    = {2026},
  url     = {https://huggingface.co/MenteEAI/mentee-embed-v3},
  note    = {Apache-2.0 License. DOI: 10.5281/zenodo.22117673}
}`;

const BIBTEX_V4 = `@misc{mentee-embed-v4-2026,
  title   = {How Far Can Multilingual Text Embeddings Be Trained From Scratch?
             A Compute-Efficient Study of Arabic, English, and Urdu},
  author  = {Shah, Syed Syab Ahmad and Team MenteE AI},
  year    = {2026},
  url     = {https://huggingface.co/MenteEAI/mentee-embed-v4},
  note    = {Apache-2.0 License}
}`;

const BIBTEX_ACP = `@misc{shah2026acp,
  title   = {Think While You Speak: Adaptive Computational Effort
             in Neural Dialogue Systems},
  author  = {Shah, Syed Syab Ahmad and Team MenteE AI},
  year    = {2026},
  publisher = {Zenodo},
  doi     = {10.5281/zenodo.24353178},
  url     = {https://doi.org/10.5281/zenodo.24353178},
  note    = {MenteE AI, https://menteeai.org}
}`;

const BIBTEX_CODE3B = `@software{menteecode3b2026,
  title   = {MenteE Code 3B (v1): A Coding-Agent Assistant
             Fine-Tuned on Execution-Verified Trajectories},
  author  = {Shah, Syed Syab Ahmad and Team MenteE AI},
  year    = {2026},
  url     = {https://huggingface.co/MenteEAI/MenteE-Code-3B},
  note    = {Apache-2.0. LoRA fine-tune of Qwen2.5-Coder-3B-Instruct.}
}`;

const models = {
  acp: {
    label: "Think While You Speak",
    version: "v1.0",
    date: "18 Nov 2026",
    venue: "Zenodo",
    license: "CC BY 4.0",
    sourceLabel: "View on Zenodo",
    pdfLabel: "Download PDF",
    doi: "10.5281/zenodo.24353178",
    doiUrl: "https://doi.org/10.5281/zenodo.24353178",
    pdfUrl:
      "https://zenodo.org/records/24353178/files/Think_While_You_Speak__Adaptive_Computational_Effort_in_Neural_Dialogue_Systems.pdf?download=1",
    codeUrl: "https://github.com/MenteE-s/adaptive-cognitive-processing",
    authors: "Shah, Syed Syab Ahmad · Team MenteE AI — MenteE AI",
    title:
      "Think While You Speak: Adaptive Computational Effort in Neural Dialogue Systems",
    description:
      "A minimal two-pathway architecture where a memory-aware monitor decides per input whether to think. Routing gradient: 2.8% of easy inputs deliberated, 99.7% of medium, 99.2% of hard. 93.5% accuracy at 67.2% deliberation (10 seeds), and a 3-seed ablation showing that removing the episodic novelty feature drops accuracy from 94.3% to 73.7%. Pure NumPy, CPU only.",
    bibtex: BIBTEX_ACP,
  },
  code3b: {
    label: "MenteE Code 3B",
    version: "v1",
    date: "Nov 2026",
    venue: "Hugging Face",
    license: "Apache-2.0",
    sourceLabel: "View on Hugging Face",
    pdfLabel: "Model card",
    doi: "",
    doiUrl: "https://huggingface.co/MenteEAI/MenteE-Code-3B",
    pdfUrl: "https://huggingface.co/MenteEAI/MenteE-Code-3B",
    codeUrl: "https://github.com/MenteE-s/MenteE-Code-3b",
    authors: "Shah, Syed Syab Ahmad · Team MenteE AI — MenteE AI",
    title: "MenteE Code 3B (v1): a coding-agent assistant fine-tuned on execution-verified trajectories",
    description:
      "v1 of a data-centric coding model: a LoRA fine-tune of Qwen2.5-Coder-3B-Instruct on 53,567 schema-validated agent trajectories, trained for $0.13 on one RTX 5090. We publish the HumanEval regression on purpose (50.0% vs 94.0% base on a 50-problem subset), with the root cause traced to the loss recipe and the v2 fix defined. Technical report, no paper yet.",
    bibtex: BIBTEX_CODE3B,
  },
  v1: {
    label: "mentee-embed-v1",
    version: "v1.0.0",
    date: "24 Aug 2026",
    venue: "Zenodo",
    license: "CC BY 4.0",
    sourceLabel: "View on Zenodo",
    pdfLabel: "Download PDF",
    doi: "10.5281/zenodo.22087139",
    doiUrl: "https://doi.org/10.5281/zenodo.22087139",
    pdfUrl:
      "https://zenodo.org/records/22087139/files/mentee_embed__Training_Competitive_Multilingual_Text_Embeddings_from_Scratch_for_Arabic__English__and_Urdu.pdf",
    codeUrl: "https://github.com/MenteE-s/mentee-embeddings",
    authors:
      "Shah, Syed Syab Ahmad · Sania, Shakeel · Hamza, Rustam · Mahboob, Khan — MenteE AI",
    title:
      "mentee-embed: Training Competitive Multilingual Text Embeddings from Scratch for Arabic, English, and Urdu",
    description:
      "41M-parameter trilingual embedding model trained entirely from scratch with a custom 50K BPE tokenizer — MLM followed by relational distillation from multilingual-e5-base. Avg MRR@10 0.585, beating all-MiniLM-L6-v2 (0.449) while remaining functional on all three languages.",
    bibtex: BIBTEX_V1,
  },
  v3: {
    label: "mentee-embed-v3",
    version: "v2.0.0",
    date: "26 Aug 2026",
    venue: "Zenodo",
    license: "CC BY 4.0",
    sourceLabel: "View on Zenodo",
    pdfLabel: "Download PDF",
    doi: "10.5281/zenodo.22117673",
    doiUrl: "https://doi.org/10.5281/zenodo.22117673",
    pdfUrl:
      "https://zenodo.org/records/22117673/files/mentee_embed__Training_Competitive_Multilingual_Text_Embeddings_from_Scratch_for_Arabic__English__and_Urdu.pdf",
    codeUrl: "https://github.com/MenteE-s/mentee-embeddings",
    authors:
      "Shah, Syed Syab Ahmad · Sania, Shakeel · Hamza, Rustam · Mahboob, Iqbal — MenteE AI",
    title:
      "How Far Can Multilingual Text Embeddings Be Trained From Scratch? A Compute-Efficient Study of Arabic, English, and Urdu",
    description:
      "Three controlled experiments (v1–v3) using a 41M-parameter Transformer encoder trained from scratch on Arabic, English, and Urdu. v3 achieves Protocol A MRR@10 0.655 and Protocol C 0.645 with batch size 512 and 2.1M triplets including MS-MARCO retrieval data.",
    bibtex: BIBTEX_V3,
  },
  v4: {
    label: "mentee-embed-v4",
    version: "v4",
    date: "28 Aug 2026",
    venue: "Hugging Face",
    license: "Apache-2.0",
    sourceLabel: "View on Hugging Face",
    pdfLabel: "Hugging Face",
    doi: "",
    doiUrl: "https://huggingface.co/MenteEAI/mentee-embed-v4",
    pdfUrl: "https://huggingface.co/MenteEAI/mentee-embed-v4",
    codeUrl: "https://github.com/MenteE-s/mentee-embeddings",
    authors:
      "Shah, Syed Syab Ahmad · Team MenteE AI — MenteE AI",
    title:
      "How Far Can Multilingual Text Embeddings Be Trained From Scratch? A Compute-Efficient Study of Arabic, English, and Urdu",
    description:
      "41M-parameter trilingual embedding model trained from scratch with ~2.6M triplets, 50K MLM steps, and 3-round distillation. Bench MRR@10 0.252 (+146% vs v3), MIRACL AR 0.874 (+96%), 18,115 sents/sec on RTX 5090 — the fastest model tested.",
    bibtex: BIBTEX_V4,
  },
};

export function PublicationCard({
  compact = false,
  version = "v3",
}: {
  compact?: boolean;
  version?: "acp" | "code3b" | "v1" | "v3" | "v4";
}) {
  const [copied, setCopied] = useState(false);
  const m = models[version];
  const copy = async () => {
    await navigator.clipboard.writeText(m.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm">
        <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white">
          {m.venue === "Zenodo" ? "Preprint" : "Technical report"}
        </span>
        <span className="font-medium text-neutral-900">{m.label}</span>
        <span className="text-neutral-500">
          · {m.venue} · {m.date} · {m.license}
        </span>
        <span className="ml-auto flex gap-2">
          <a
            href={m.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium hover:border-neutral-900 hover:text-black"
          >
            {m.venue === "Zenodo" ? "DOI" : "Model"}
          </a>
          <a
            href={m.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium hover:border-neutral-900 hover:text-black"
          >
            {m.pdfLabel}
          </a>
        </span>
      </div>
    );
  }

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-neutral-900 px-2.5 py-1 font-medium text-white">
          {m.venue === "Zenodo" ? `Preprint · ${m.version}` : `Technical report · ${m.version}`}
        </span>
        <span className="text-neutral-500">
          {m.venue} · {m.date}
          {m.doi ? ` · DOI ${m.doi}` : ""} · {m.license}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold leading-snug text-neutral-900">
        {m.title}
      </h3>
      <p className="mt-2 text-sm text-neutral-600">{m.authors}</p>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        {m.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={m.doiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
        >
          {m.sourceLabel}
        </a>
        <a
          href={m.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900 hover:text-black"
        >
          {m.pdfLabel}
        </a>
        <a
          href={m.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900 hover:text-black"
        >
          Code
        </a>
        <button
          type="button"
          onClick={copy}
          className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900 hover:text-black"
        >
          {copied ? "Copied!" : "Copy BibTeX"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "BibTeX copied to clipboard" : ""}
        </span>
      </div>
      {version === "v1" && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3 text-xs text-neutral-500">
          <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-semibold text-white">
            v3
          </span>
          <span>
            Newer version available —{" "}
            <a
              href="https://doi.org/10.5281/zenodo.22117673"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-900"
            >
              DOI 10.5281/zenodo.22117673
            </a>
          </span>
        </div>
      )}
      {version === "v3" && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3 text-xs text-neutral-500">
          <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-semibold text-white">
            v4
          </span>
          <span>
            Newer version available —{" "}
            <a
              href="https://huggingface.co/MenteEAI/mentee-embed-v4"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-900"
            >
              Hugging Face
            </a>
          </span>
        </div>
      )}
      <details className="mt-5 min-w-0">
        <summary className="cursor-pointer text-sm font-medium text-neutral-700">
          Show BibTeX
        </summary>
        <pre className="mt-3 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-neutral-900 p-4 text-xs leading-relaxed text-neutral-100">
          <code className="break-words">{m.bibtex}</code>
        </pre>
      </details>
    </div>
  );
}

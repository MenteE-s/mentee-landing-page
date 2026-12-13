/**
 * Publication metadata that is already stated on the site (PublicationCard,
 * research chapters, blog posts). Kept in one place so JSON-LD, sitemap and
 * chapter pages cannot drift apart. Nothing here is a new claim.
 */
export const RESEARCH_PAGE_TITLE =
  "Research: Embeddings, Adaptive Compute & Code 3B";
export const RESEARCH_PAGE_DESCRIPTION =
  "Open research from MenteE AI: trilingual embeddings for Arabic, English and Urdu, adaptive computation, and a coding-agent model, with full benchmarks and limitations.";

export interface Publication {
  /** Chapter slug under /research/[slug]. */
  slug: string;
  modelId: "acp" | "code3b" | "v4" | "v3" | "v1";
  label: string;
  /** Short title for chapter-page <title> tags (brand suffix comes from the root template). */
  seoTitle: string;
  title: string;
  description: string;
  authors: string[];
  datePublished: string;
  publisher: string;
  doi?: string;
  url: string;
  license?: string;
  inLanguage?: string[];
  /** Only set when a dedicated, indexable page documents this work. */
  pagePath?: string;
}

export const publications: Publication[] = [
  {
    slug: "mentee-code-3b",
    modelId: "code3b",
    label: "MenteE Code 3B",
    seoTitle: "MenteE Code 3B: Coding-Agent Model Report",
    title:
      "MenteE Code 3B (v1): a coding-agent assistant fine-tuned on execution-verified trajectories",
    description:
      "A LoRA fine-tune of Qwen2.5-Coder-3B-Instruct on 53,567 schema-validated agent trajectories, trained for $0.13 on one RTX 5090. The HumanEval regression is published on purpose, with its root cause and the v2 recipe.",
    authors: ["Syed Syab Ahmad Shah"],
    datePublished: "2026-11-19",
    publisher: "MenteE AI",
    url: "https://huggingface.co/MenteEAI/MenteE-Code-3B",
    license: "Apache-2.0",
    pagePath: "/research/mentee-code-3b",
  },
  {
    slug: "think-while-you-speak",
    modelId: "acp",
    label: "Think While You Speak",
    seoTitle: "Think While You Speak: Adaptive Computation",
    title:
      "Think While You Speak: Adaptive Computational Effort in Neural Dialogue Systems",
    description:
      "A minimal two-pathway architecture where a memory-aware monitor decides per input whether to think. Measured routing gradient, 93.5% accuracy at 67.2% deliberation over 10 seeds, and a memory ablation from 94.3% to 73.7%. Pure NumPy, CPU only.",
    authors: ["Syed Syab Ahmad Shah"],
    datePublished: "2026-11-18",
    publisher: "Zenodo",
    doi: "10.5281/zenodo.24353178",
    url: "https://doi.org/10.5281/zenodo.24353178",
    license: "CC BY 4.0",
  },
  {
    slug: "mentee-embed-v4",
    modelId: "v4",
    label: "mentee-embed-v4",
    seoTitle: "mentee-embed-v4: Trilingual Embedding Model",
    title:
      "How Far Can Multilingual Text Embeddings Be Trained From Scratch? A Compute-Efficient Study of Arabic, English, and Urdu",
    description:
      "41M-parameter trilingual embedding model trained from scratch with ~2.6M triplets, 50K MLM steps and 3-round distillation. Bench MRR@10 0.252 (+146% vs v3), MIRACL Arabic 0.874, 18,115 sentences/sec on an RTX 5090.",
    authors: ["Syed Syab Ahmad Shah"],
    datePublished: "2026-08-28",
    publisher: "MenteE AI",
    url: "https://huggingface.co/MenteEAI/mentee-embed-v4",
    license: "Apache-2.0",
    inLanguage: ["ar", "en", "ur"],
    pagePath: "/research/mentee-embed-v4",
  },
  {
    slug: "mentee-embed-v3",
    modelId: "v3",
    label: "mentee-embed-v3",
    seoTitle: "mentee-embed-v3: Embedding Benchmarks",
    title:
      "How Far Can Multilingual Text Embeddings Be Trained From Scratch? A Compute-Efficient Study of Arabic, English, and Urdu",
    description:
      "Three controlled experiments with a 41M-parameter Transformer encoder trained from scratch on Arabic, English and Urdu. Protocol A MRR@10 0.655 and Protocol C 0.645 with batch 512 and 2.1M triplets.",
    authors: ["Syed Syab Ahmad Shah", "Shakeel Sania", "Rustam Hamza", "Iqbal Mahboob"],
    datePublished: "2026-08-26",
    publisher: "Zenodo",
    doi: "10.5281/zenodo.22117673",
    url: "https://doi.org/10.5281/zenodo.22117673",
    license: "CC BY 4.0",
    inLanguage: ["ar", "en", "ur"],
    pagePath: "/research/mentee-embed-v3",
  },
  {
    slug: "mentee-embed-v1",
    modelId: "v1",
    label: "mentee-embed-v1",
    seoTitle: "mentee-embed-v1: Embeddings from Scratch",
    title:
      "mentee-embed: Training Competitive Multilingual Text Embeddings from Scratch for Arabic, English, and Urdu",
    description:
      "The first mentee-embed release: a 41M-parameter trilingual embedding model trained entirely from scratch with a custom 50K BPE tokenizer, MLM pretraining, and relational knowledge distillation. Average MRR@10 0.585.",
    authors: ["Syed Syab Ahmad Shah", "Shakeel Sania", "Rustam Hamza", "Khan Mahboob"],
    datePublished: "2026-08-24",
    publisher: "Zenodo",
    doi: "10.5281/zenodo.22087139",
    url: "https://doi.org/10.5281/zenodo.22087139",
    license: "CC BY 4.0",
    inLanguage: ["ar", "en", "ur"],
    pagePath: "/research/mentee-embed-v1",
  },
];

export const chapterPublications = publications.filter(
  (publication) => publication.pagePath,
);

export function getPublication(slug: string): Publication | undefined {
  return publications.find((publication) => publication.slug === slug);
}

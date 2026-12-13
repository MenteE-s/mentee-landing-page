import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "mentee-embed Model Card: Multilingual Embeddings",
  description:
    "mentee-embed-v4, v3 and v1: open multilingual text embedding models for Arabic, English and Urdu, trained entirely from scratch. 41M params, 384-dim, Apache 2.0. Load with transformers AutoModel.",
  path: "/embed-models",
  keywords: [
    "mentee-embed-v4",
    "mentee-embed-v3",
    "mentee-embed",
    "multilingual text embeddings",
    "Arabic embedding model",
    "Urdu embedding model",
    "sentence embeddings",
    "transformers AutoModel",
    "HuggingFace",
    "Apache 2.0",
    "MenteE AI",
    "menteeai.org",
  ],
});

export default function EmbedModelsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

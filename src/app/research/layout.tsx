import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import {
  RESEARCH_PAGE_DESCRIPTION,
  RESEARCH_PAGE_TITLE,
} from "@/lib/publications";

export const metadata: Metadata = pageMetadata({
  title: RESEARCH_PAGE_TITLE,
  description: RESEARCH_PAGE_DESCRIPTION,
  path: "/research",
  type: "article",
  keywords: [
    "mentee-embed research",
    "mentee-embed-v4",
    "multilingual embeddings from scratch",
    "Arabic embedding model",
    "Urdu embedding model",
    "knowledge distillation",
    "MRR@10",
    "MS-MARCO",
    "MIRACL",
    "Think While You Speak",
    "adaptive computation",
    "test-time compute",
    "MenteE Code 3B",
    "coding model",
    "LoRA fine-tune",
    "agent trajectories",
    "MenteE AI research",
  ],
});

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

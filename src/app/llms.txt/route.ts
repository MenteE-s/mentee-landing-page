import { posts } from "@/app/blog/posts";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/**
 * llms.txt: a compact, Markdown map of the site for LLM-based answer engines.
 * https://llmstxt.org/
 */
export function GET() {
  const research = [
    {
      name: "MenteE research hub",
      url: `${SITE_URL}/research`,
      note: "Interactive technical report: mentee-embed v1–v4, Think While You Speak (ACP), and MenteE Code 3B.",
    },
    {
      name: "mentee-embed-v4",
      url: `${SITE_URL}/research/mentee-embed-v4`,
      note: "41M-parameter trilingual embedding model (Arabic, English, Urdu) trained from scratch.",
    },
    {
      name: "mentee-embed-v3",
      url: `${SITE_URL}/research/mentee-embed-v3`,
      note: "Batch-size study: 41M parameters, 2.1M triplets, hard negatives, Protocol A MRR@10 0.655.",
    },
    {
      name: "mentee-embed-v1",
      url: `${SITE_URL}/research/mentee-embed-v1`,
      note: "First public model: MLM then relational knowledge distillation, 41M parameters.",
    },
    {
      name: "MenteE Code 3B",
      url: `${SITE_URL}/research/mentee-code-3b`,
      note: "Coding-agent model fine-tuned on 53,567 execution-verified trajectories; regression published on purpose.",
    },
    {
      name: "Think While You Speak (ACP)",
      url: `${SITE_URL}/research`,
      note: "Adaptive computational effort with a memory-gated router. NumPy only, CPU only. DOI 10.5281/zenodo.24353178.",
    },
  ];

  const products = [
    {
      name: "MenteE SWE",
      url: `${SITE_URL}/products/swe`,
      note: "Model-agnostic autonomous software-engineering agent for the terminal.",
    },
    {
      name: "RecruAI",
      url: `${SITE_URL}/products/recruai`,
      note: "AI hiring and interview platform for Pakistan and the Gulf.",
    },
    {
      name: "Embed Models",
      url: `${SITE_URL}/embed-models`,
      note: "mentee-embed model card, benchmarks and quick-start code.",
    },
    {
      name: "Products",
      url: `${SITE_URL}/products`,
      note: "All MenteE platforms and open models.",
    },
  ];

  const recentPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 12);

  const lines = [
    "# MenteE AI",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "MenteE AI is headquartered on the web at menteeai.org and publishes open research on multilingual embeddings (Arabic, English, Urdu), adaptive computation, and autonomous software engineering. All preprints include methods, benchmark tables, and limitations; failures are published alongside successes.",
    "",
    `Canonical site: ${SITE_URL}`,
    "",
    "## Research",
    ...research.map((r) => `- [${r.name}](${r.url}): ${r.note}`),
    "",
    "## Products",
    ...products.map((p) => `- [${p.name}](${p.url}): ${p.note}`),
    "",
    "## Recent writing",
    ...recentPosts.map(
      (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`,
    ),
    "",
    "## Machine-readable",
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS feed](${SITE_URL}/feed.xml)`,
    `- [robots.txt](${SITE_URL}/robots.txt)`,
    "",
    "## Contact",
    "- Email: syab@menteeai.org",
    "- GitHub: https://github.com/MenteE-s",
    "- Hugging Face: https://huggingface.co/MenteEAI",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbSchema,
  softwareApplicationSchema,
  webPageSchema,
} from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { SWEHero } from "@/components/swe/Hero";
import { SWEFeatures } from "@/components/swe/Features";
import { SWEHowItWorks } from "@/components/swe/HowItWorks";
import { SWEInstall } from "@/components/swe/Install";
import { SWEProviders } from "@/components/swe/Providers";
import { SWESafety } from "@/components/swe/Safety";
import { SWEUseCases } from "@/components/swe/UseCases";
import { SWETechStack } from "@/components/swe/TechStack";
import { SWERoadmap } from "@/components/swe/Roadmap";
import { SWECTA } from "@/components/swe/CTA";

const SWE_TITLE = "MenteE SWE: Autonomous Software Engineering Agent";
const SWE_DESCRIPTION =
  "Model-agnostic autonomous SWE agent for your terminal. It investigates your repo, plans changes, edits files, verifies with your tests, and reports with evidence.";

export const metadata: Metadata = pageMetadata({
  title: SWE_TITLE,
  description: SWE_DESCRIPTION,
  path: "/products/swe",
  keywords: [
    "MenteE SWE", "SWE agent", "autonomous coding", "terminal agent",
    "AI software engineering", "@menteeai/menteeswe",
  ],
});

export default function SWEDevicePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/products/swe",
            title: SWE_TITLE,
            description: SWE_DESCRIPTION,
            type: "TechArticle",
            aboutId: `${absoluteUrl("/products/swe")}#software`,
          }),
          softwareApplicationSchema({
            path: "/products/swe",
            name: "MenteE SWE",
            description: SWE_DESCRIPTION,
            category: "DeveloperApplication",
            sameAs: [
              "https://github.com/MenteE-s/mentee-swe",
              "https://www.npmjs.com/package/@menteeai/menteeswe",
            ],
            codeRepository: "https://github.com/MenteE-s/mentee-swe",
            license: "MIT",
            programmingLanguage: "Go",
          }),
          breadcrumbSchema("/products/swe", [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "MenteE SWE", path: "/products/swe" },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <SWEHero />
        <SWEFeatures />
        <SWEHowItWorks />
        <SWEInstall />
        <SWEProviders />
        <SWESafety />
        <SWEUseCases />
        <SWETechStack />
        <SWERoadmap />
        <SWECTA />
      </main>
      <Footer />
    </>
  );
}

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
import { RecruAIHero } from "@/components/recruai/Hero";
import { RecruAIFeatures } from "@/components/recruai/Features";
import { RecruAIHowItWorks } from "@/components/recruai/HowItWorks";
import { RecruAICustomerSegments } from "@/components/recruai/CustomerSegments";
import { RecruAIFeaturedJobs } from "@/components/recruai/FeaturedJobs";
import { RecruAIPricing } from "@/components/recruai/Pricing";
import { RecruAITestimonials } from "@/components/recruai/Testimonials";
import { RecruAILanguages } from "@/components/recruai/Languages";
import { RecruAICTA } from "@/components/recruai/CTA";

const RECRUAI_TITLE = "RecruAI: AI Hiring & Interview Platform";
const RECRUAI_DESCRIPTION =
  "RecruAI by MenteE is an AI hiring and interview platform for Pakistan and the Gulf: semantic job matching, ATS CV optimization, mock interviews, and screening agents.";

export const metadata: Metadata = pageMetadata({
  title: RECRUAI_TITLE,
  description: RECRUAI_DESCRIPTION,
  path: "/products/recruai",
  keywords: [
    "RecruAI", "MenteE", "AI hiring platform", "AI interview platform",
    "job portal Pakistan", "jobs UAE Saudi Arabia Qatar Kuwait Bahrain Oman",
    "AI job matching", "ATS scoring CV", "mock interview AI",
    "recruitment automation", "hiring pipeline software",
    "CV optimization AI", "resume builder AI", "organization hiring dashboard",
    "team hiring management", "AI screening agents",
    "post unlimited job listings", "candidate search filter",
    "interview scheduling platform", "billing analytics hiring",
    "multilingual job portal", "Arabic jobs", "Urdu jobs", "Gulf languages",
  ],
});

export default function RecruAIDetailPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/products/recruai",
            title: RECRUAI_TITLE,
            description: RECRUAI_DESCRIPTION,
            type: "TechArticle",
            aboutId: `${absoluteUrl("/products/recruai")}#software`,
          }),
          softwareApplicationSchema({
            path: "/products/recruai",
            name: "RecruAI",
            description: RECRUAI_DESCRIPTION,
            category: "BusinessApplication",
            url: "https://recruai.menteeai.org",
            sameAs: ["https://recruai.menteeai.org"],
          }),
          breadcrumbSchema("/products/recruai", [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "RecruAI", path: "/products/recruai" },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <RecruAIHero />
        <RecruAIFeatures />
        <RecruAIHowItWorks />
        <RecruAICustomerSegments />
        <RecruAIFeaturedJobs />
        <RecruAIPricing />
        <RecruAITestimonials />
        <RecruAILanguages />
        <RecruAICTA />
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { Arrow } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, serviceLinks, siteUrl } from "@/lib/site";
import { ReportExamples, reportExamples } from "@/components/report-examples";

export const metadata = pageMetadata(
  "Company Valuation Report Examples",
  "Read English example reports for NVIDIA and JYSK with report dates, currencies, financial periods and notes on forecast assumptions.",
  "/sample-report",
);

export default function SampleReport() {
  return (
    <main id="main">
      <div className="page-hero" id="company-examples">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Arrow />
          <span>Sample reports</span>
        </nav>
        <h1>Sample valuation reports</h1>
        <p className="intro">
          Read complete reports for real companies. The NVIDIA forecast and scenarios are illustrative.
        </p>
        <ReportExamples />
        <p className="preview-source">
          Your report can differ. Its years, forecast and contents depend on the company’s data. Reports from the PDF service and Valuatum Estimator have their own layouts.
        </p>
        <div className="actions">
          <Link className="button" href="/#solutions">
            Value a company <Arrow />
          </Link>
          <Link className="text-link" href={serviceLinks.reportRequest}>
            Request a quote <Arrow />
          </Link>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${siteUrl}/sample-report#webpage`,
          url: `${siteUrl}/sample-report`,
          name: "Company valuation report examples",
          description: "Dated Finnish and English PDF valuation examples, including the USD NVIDIA illustrative manual case and the DKK JYSK A/S source-model report.",
          inLanguage: "en",
          isPartOf: { "@id": `${siteUrl}/#website` },
          publisher: { "@id": `${siteUrl}/#organization` },
          hasPart: reportExamples.map((example) => ({
            "@type": "DigitalDocument",
            name: `${example.name} valuation report`,
            url: example.href.startsWith("/") ? `${siteUrl}${example.href}` : example.href,
            inLanguage: example.language,
            encodingFormat: "application/pdf",
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "Sample reports",
              item: `${siteUrl}/sample-report`,
            },
          ],
        }}
      />
    </main>
  );
}

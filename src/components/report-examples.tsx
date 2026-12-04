import Image from "next/image";
import { Arrow } from "./icon";

export const reportExamples: {
  name: string;
  country: string;
  href: string;
  cover: string;
  language: string;
  reportDate: string;
  currency: string;
  actualPeriod: string;
  forecastPeriod: string;
  note: string;
}[] = [
  {
    name: "NVIDIA Corporation",
    country: "United States · English",
    href: "/reports/nvidia-english-example.pdf",
    cover: "/reports/covers/nvidia-english-example.webp",
    language: "en",
    reportDate: "14 October 2026",
    currency: "USD",
    actualPeriod: "FY2020–FY2026",
    forecastPeriod: "FY2027–FY2036",
    note: "FY2020–FY2023 history uses the stored Wisdom/Valuatum snapshot. FY2024–FY2026 income statements and FY2025–FY2026 balance sheets were checked against NVIDIA’s official FY2026 SEC Form 10-K. Forecast and scenario inputs are illustrative.",
  },
  {
    name: "JYSK A/S",
    country: "Denmark · English",
    href: "/reports/jysk-as-english-example.pdf",
    cover: "/reports/covers/jysk-as-english-example.webp",
    language: "en",
    reportDate: "14 October 2026",
    currency: "DKK",
    actualPeriod: "FY2025 latest financial statements",
    forecastPeriod: "2026–2035 source-model forecast",
    note: "The analysis is for JYSK A/S (CVR 13590400), not the global JYSK group. Financial data comes from Profinder and a stored Valuatum model snapshot; the report uses separate-company accounts and discusses source-model limitations.",
  },
  {
    name: "Harvia Oyj",
    country: "Finland · Finnish",
    href: "https://arvonmaaritys.fi/samples/harvia-oyj.pdf",
    cover: "/reports/covers/harvia-oyj.webp",
    language: "fi",
    reportDate: "14 October 2026",
    currency: "EUR",
    actualPeriod: "FY2017–FY2025",
    forecastPeriod: "FY2026–FY2035",
    note: "Official consolidated financial-statement data and a Valuatum system forecast. FY2018 statement figures were unavailable in the source data.",
  },
  {
    name: "Gofore Oyj",
    country: "Finland · Finnish",
    href: "https://arvonmaaritys.fi/samples/gofore-oyj.pdf",
    cover: "/reports/covers/gofore-oyj.webp",
    language: "fi",
    reportDate: "14 October 2026",
    currency: "EUR",
    actualPeriod: "FY2017–FY2025",
    forecastPeriod: "FY2026–FY2035",
    note: "Official consolidated financial-statement data and Valuatum calculation-engine forecasts. The report discloses data-quality limitations.",
  },
  {
    name: "Fiskars Oyj Abp",
    country: "Finland · Finnish",
    href: "https://arvonmaaritys.fi/samples/fiskars-oyj-abp.pdf",
    cover: "/reports/covers/fiskars-oyj-abp.webp",
    language: "fi",
    reportDate: "14 October 2026",
    currency: "EUR",
    actualPeriod: "FY2017–FY2025",
    forecastPeriod: "FY2026–FY2035",
    note: "Official consolidated financial-statement data and a Valuatum system forecast. Public sources support qualitative context, not the financial inputs.",
  },
];

export function ReportExamples() {
  return (
    <div className="company-examples">
      {reportExamples.map((example) => (
        <article className="example-card" key={example.name}>
          <a className="company-example" href={example.href} target="_blank" rel="noopener noreferrer">
            <Image
              src={example.cover}
              alt=""
              width={827}
              height={1170}
              sizes="(max-width: 600px) 45vw, 260px"
            />
            <span className="example-name">
              {example.name}
              <Arrow diagonal />
            </span>
            <span className="example-country">{example.country} · {example.currency} · PDF</span>
          </a>
          <details className="example-details">
            <summary>Date, data and limits</summary>
            <p>Report date: {example.reportDate}</p>
            <p>Actuals: {example.actualPeriod}</p>
            <p>Forecast: {example.forecastPeriod}</p>
            <p>{example.note}</p>
          </details>
        </article>
      ))}
    </div>
  );
}

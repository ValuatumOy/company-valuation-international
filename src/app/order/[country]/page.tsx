import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryOrder } from "@/components/country-order";
import { countryBySlug, orderCountries } from "@/lib/order-countries";
import { ordersEnabled, testPromotionEnabled } from "@/lib/orders";

type Props = { params: Promise<{ country: string }>; searchParams: Promise<{ cancelled?: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = countryBySlug((await params).country);
  return { title: country ? `Order a ${orderCountries[country].adjective} company valuation report` : "Order a valuation report", robots: { index: false, follow: false } };
}
export default async function CountryOrderPage({ params, searchParams }: Props) {
  const country = countryBySlug((await params).country);
  if (!country) notFound();
  const spec = orderCountries[country];
  const { cancelled } = await searchParams;
  const enabled = await ordersEnabled(country);
  return (
    <main id="main" className="order-shell">
      <h1>{spec.adjective} company valuation</h1>
      <div className="search-layout">
        <div>
          <CountryOrder country={country} enabled={enabled} testPromotionEnabled={testPromotionEnabled()} cancelled={cancelled === "1"} />
        </div>
        {enabled && (
          <aside className="offer-aside">
            <p className="offer-price"><strong>€79</strong> including applicable VAT</p>
            <ol className="step-list">
              <li>Choose the company. We check its data.</li>
              <li>Pay online in euros.</li>
              <li>Review the revenue and operating-profit forecast. Edit it if you have better figures.</li>
              <li>Start the report. Read it online and download the PDF.</li>
            </ol>
            <p>The report is in English or {spec.adjective}. Figures stay in {spec.currencies.join(" or ")}, the company’s reporting currency.</p>
            <Link className="text-link" href="/sample-report">Read a sample report</Link>
          </aside>
        )}
      </div>
    </main>
  );
}

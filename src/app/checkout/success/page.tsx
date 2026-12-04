import Link from "next/link";
import type { Metadata } from "next";
import { isOrderCountry, orderCountries } from "@/lib/order-countries";
import { fulfilOrderSession, OrderError, stripeClient } from "@/lib/orders";

export const metadata: Metadata = { title: "Your valuation report order", robots: { index: false, follow: false }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";
export default async function CheckoutSuccess({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id: id } = await searchParams;
  const validId = Boolean(id && /^cs_[a-zA-Z0-9_]{10,200}$/.test(id));
  let report: { runId: string; key: string } | null = null, error = "Open this page using the confirmation link from your payment.", searchHref = "/#solutions", company = "";
  if (id && validId) {
    try {
      const stripe = stripeClient();
      if (!stripe) throw new Error("Order confirmation is unavailable. Please contact our team.");
      const session = await stripe.checkout.sessions.retrieve(id);
      if (isOrderCountry(session.metadata?.country)) searchHref = `/order/${orderCountries[session.metadata.country].slug}`;
      report = await fulfilOrderSession(session);
      company = session.metadata?.companyName || "";
    } catch (failure) { error = failure instanceof OrderError ? failure.message : "Your order could not be opened. Please retry or contact our team with your payment reference."; }
  }
  return (
    <main id="main" className="order-shell">
      <h1>{report ? "Order received" : "Check your order"}</h1>
      <section className="order-panel">
        {report ? (
          <>
            {company && <h2>{company}</h2>}
            <p>Review the forecast next. The report starts when you confirm it.</p>
            <Link className="button" href={`/report?rid=${encodeURIComponent(report.runId)}&key=${encodeURIComponent(report.key)}`}>Review forecast</Link>
            <p className="form-note">The next page is your private order page. Save its link: you use it to return to the forecast and the finished report.</p>
          </>
        ) : (
          <>
            <p role="alert">{error}</p>
            {/* A full reload checks the same payment again. */}
            {id && validId && <a className="button" href={`/checkout/success?session_id=${id}`}>Check again</a>}
            <p>If payment succeeded, you do not need to pay again. Keep your payment reference and contact <a className="direct-email" href="mailto:company-valuation@valuatum.com">company-valuation@valuatum.com</a>.</p>
            <Link className="text-link" href={searchHref}>Return to company search</Link>
          </>
        )}
      </section>
    </main>
  );
}

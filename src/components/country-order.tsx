"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { businessId, languageNames, orderCountries, type OrderCompany, type OrderCountry } from "@/lib/order-countries";
import { CompanyFallback, CompanySearch } from "./company-search";
import { CountryQuoteSearch } from "./country-quote-search";

export function CountryOrder({ country, enabled, testPromotionEnabled = false, cancelled = false }: { country: OrderCountry; enabled: boolean; testPromotionEnabled?: boolean; cancelled?: boolean }) {
  const spec = orderCountries[country];
  const [selected, setSelected] = useState<OrderCompany | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState("");
  const [notices, setNotices] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const queryInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!cancelled) return;
    try {
      const storageKey = `order-query-${spec.slug}`;
      const savedQuery = sessionStorage.getItem(storageKey);
      if (savedQuery) {
        sessionStorage.removeItem(storageKey);
        const frame = requestAnimationFrame(() => { setQuery(savedQuery); queryInput.current?.focus(); });
        return () => cancelAnimationFrame(frame);
      }
    } catch {
      // Checkout can return even when browser storage is unavailable.
    }
  }, [cancelled, spec.slug]);

  function updateQuery(value: string) {
    setQuery(value);
    setSelected(null);
    setError("");
    setNotices([]);
  }

  async function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected || checkingOut) return;
    const form = new FormData(event.currentTarget); setCheckingOut(true); setError("");
    try {
      const response = await fetch(`/api/order/${spec.slug}/checkout`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fid: selected.fid, code: businessId(selected.company_code), email: form.get("email"), language: form.get("language"), input: form.get("input"), website: form.get("website"), acknowledged: notices.length > 0, ...(testPromotionEnabled ? { testPromotionCode: form.get("testPromotionCode") } : {}) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (data.notices?.length) { setNotices(data.notices); setCheckingOut(false); return; }
      const url = new URL(data.url);
      if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com") throw new Error("Checkout could not be opened. Please retry.");
      try { sessionStorage.setItem(`order-query-${spec.slug}`, query); }
      catch { /* Continue to payment if browser storage is unavailable. */ }
      window.location.assign(url.href);
    } catch (error) { setError(error instanceof Error && error.message ? error.message : "Checkout could not be opened. Please retry."); setCheckingOut(false); }
  }

  if (!enabled) return (
    <>
      <p role="status">Online ordering is not available right now. Find the company and request a quote instead. We reply within one business day.</p>
      <CountryQuoteSearch country={country} />
    </>
  );
  return (
    <section className="search-panel" aria-labelledby="company-search-title">
      {cancelled && <p className="order-notices" role="status">Checkout was cancelled. Choose the company again to continue. If you already paid, use the confirmation link from your order.</p>}
      <h2 id="company-search-title">Find a {spec.adjective} company</h2>
      <CompanySearch
        country={country}
        inputRef={queryInput}
        query={query}
        onQueryChange={updateQuery}
        onSelect={(company) => { setQuery(company.company_name); setSelected(company); setError(""); setNotices([]); }}
        selected={selected}
        disabled={checkingOut}
        fallback={<CompanyFallback country={country} query={query} />}
      />
      {selected && (
        <form className="order-form" onSubmit={checkout} key={selected.fid}>
          <label className="form-field">Email for this order<input name="email" type="email" autoComplete="email" required maxLength={200} readOnly={checkingOut} /></label>
          <label className="form-field">Report language<select name="language" defaultValue="en" disabled={checkingOut}>{spec.languages.map((language) => <option key={language} value={language}>{languageNames[language]}</option>)}</select></label>
          <label className="form-field">Company context or valuation assumptions (optional)<textarea name="input" rows={3} maxLength={4000} readOnly={checkingOut} /></label>
          {testPromotionEnabled && <label className="form-field">Internal TEST promotion code<input name="testPromotionCode" autoComplete="off" maxLength={100} readOnly={checkingOut} /></label>}
          <label className="sr-only" aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          {!!notices.length && <div className="order-notices" role="status"><h3>Before you pay</h3><ul>{notices.map((notice) => <li key={notice}>{notice}</li>)}</ul></div>}
          {error && (
            <div className="order-error" role="alert">
              <p>{error}</p>
              <CompanyFallback country={country} query={selected.company_name} identifier={businessId(selected.company_code)} />
            </div>
          )}
          <button className={error ? "button button-outline" : "button"} type="submit" disabled={checkingOut}>{checkingOut ? spec.checking : error ? "Try again" : notices.length ? "I understand, continue to payment" : "Continue to payment · €79"}</button>
          <p className="form-note" role="status">
            {checkingOut
              ? "We check the company’s data before payment opens. This can take a minute or two. Keep this page open."
              : "We check the company’s data first. You pay only if it is available. The available years and forecast quality vary by company, and the result is an estimate."}
          </p>
        </form>
      )}
      <p className="form-note"><Link href="/privacy-policy">How we handle your data</Link></p>
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import type { OrderCompany } from "@/lib/order-countries";
import { CompanyFallback, CompanySearch } from "./company-search";
import { usePdfUpload } from "./use-pdf-upload";

// Brønnøysund annual accounts copies: open data, served with CORS for any origin.
const brreg = "https://data.brreg.no/regnskapsregisteret/regnskap/aarsregnskap/kopi";

export function NorwegianAccounts() {
  const { progress, error: uploadError, setError: setUploadError, upload } = usePdfUpload();
  const [fetching, setFetching] = useState(false);
  const [registerError, setRegisterError] = useState("");
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState<OrderCompany | null>(null);
  const number = company?.company_code ?? query.replace(/\s/g, "");
  const ready = /^\d{9}$/.test(number);
  const busy = fetching || progress !== null;
  const error = registerError || uploadError;

  function clearErrors() {
    setRegisterError("");
    setUploadError("");
  }

  async function fetchAccounts(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !ready) return;
    clearErrors();
    setFetching(true);
    try {
      const yearsResponse = await fetch(`${brreg}/${number}/aar`);
      if (!yearsResponse.ok && yearsResponse.status !== 404) throw new Error();
      const years: string[] = yearsResponse.ok ? await yearsResponse.json() : [];
      const year = years.map(Number).filter(Number.isInteger).sort((a, b) => b - a)[0];
      if (!year) return setRegisterError("No published accounts found for this company.");
      const pdf = await fetch(`${brreg}/${number}/${year}`);
      if (!pdf.ok) throw new Error();
      await upload(new File([await pdf.blob()], `${number}-${year}.pdf`, { type: "application/pdf" }));
    } catch {
      setRegisterError("Could not reach the Norwegian register. Try again.");
    } finally {
      setFetching(false);
    }
  }

  return (
    <section className="search-panel" id="company-search" aria-labelledby="company-search-title">
      <h2 id="company-search-title">Find a Norwegian company</h2>
      <form onSubmit={fetchAccounts}>
        <CompanySearch
          country="NO"
          query={query}
          selected={company}
          disabled={busy}
          onQueryChange={(value) => { setQuery(value); setCompany(null); clearErrors(); }}
          onSelect={(match) => { setQuery(match.company_name); setCompany(match); clearErrors(); }}
          fallback={<CompanyFallback country="NO" query={query} />}
        />
        {ready && (
          <div className="search-next">
            <button className="button" type="submit" disabled={busy}>
              {progress !== null ? `Uploading… ${Math.round(progress * 100)}%` : fetching ? "Getting accounts…" : "Get latest accounts"}
            </button>
            <p>We fetch the latest published accounts from the Brønnøysund register. Then you create an account to open your first report free.</p>
          </div>
        )}
        {error && (
          <div className="order-error" role="alert">
            <p>{error}</p>
            <CompanyFallback country="NO" query={company?.company_name ?? query} identifier={ready ? number : undefined} />
          </div>
        )}
      </form>
    </section>
  );
}

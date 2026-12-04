"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { businessId, orderCountries, type OrderCompany } from "@/lib/order-countries";

const searchCountries = {
  ...orderCountries,
  NO: { slug: "norway", name: "Norway", idName: "organisation number", idShort: "Org. no.", idHint: "nine-digit organisation number" },
};
export type SearchCountry = keyof typeof searchCountries;

type SearchResult = {
  query: string;
  companies: OrderCompany[];
  error?: string;
  retry?: boolean;
};

type Props = {
  country: SearchCountry;
  query: string;
  onQueryChange: (value: string) => void;
  onSelect: (company: OrderCompany) => void;
  selected: OrderCompany | null;
  disabled?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
  /** Shown when nothing matches or the search fails. */
  fallback?: ReactNode;
};

const industry = (text?: string | null) => text?.replace(/^[\d.]+\s+/, "");

export function CompanySearch({ country, query, onQueryChange, onSelect, selected, disabled, inputRef, fallback }: Props) {
  const { slug, name, idName, idHint, idShort } = searchCountries[country];
  const [result, setResult] = useState<SearchResult | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [slowLookup, setSlowLookup] = useState("");
  const localInput = useRef<HTMLInputElement>(null);
  const field = inputRef ?? localInput;
  const list = useRef<HTMLUListElement>(null);
  const text = query.trim();
  const norwegianNumber = country === "NO" && /^[\d\s]+$/.test(text);
  const lookup = norwegianNumber ? text.replace(/\s/g, "") : text;
  const pendingNumber = norwegianNumber && lookup.length !== 9;
  const shouldSearch = !selected && !disabled && lookup.length >= 3 && !pendingNumber;
  const matching = shouldSearch && result?.query === lookup ? result : null;
  // Keep matches on screen while the next, narrower lookup loads.
  const narrowed = shouldSearch && !matching && result && !result.error && lookup.startsWith(result.query)
    ? result.companies.filter((company) => company.company_name.toLowerCase().includes(lookup.toLowerCase()))
    : [];
  const companies = matching?.companies ?? narrowed;

  useEffect(() => {
    if (!shouldSearch) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/order/${slug}/search?${new URLSearchParams({ q: lookup })}`, { signal: controller.signal });
        const broad = response.status === 422 ? "Too many companies match." : response.status === 504 ? "The search took too long." : "";
        if (broad) {
          if (!controller.signal.aborted) setResult({ query: lookup, companies: [], error: `${broad} Type more of the name or the ${idHint}.`, retry: response.status === 504 });
          return;
        }
        if (!response.ok) throw new Error();
        const data: { companies: OrderCompany[] } = await response.json();
        if (!controller.signal.aborted) setResult({ query: lookup, companies: data.companies });
      } catch {
        if (!controller.signal.aborted) {
          setResult({ query: lookup, companies: [], error: "Company search is temporarily unavailable.", retry: true });
        }
      }
    }, 250);
    const slow = window.setTimeout(() => setSlowLookup(lookup), 4000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(slow);
      controller.abort();
    };
  }, [attempt, idHint, lookup, shouldSearch, slug]);

  return (
    <div className="company-lookup">
      <label className="form-field">
        Company name or {idName}
        <input
          ref={field}
          type="search"
          name="query"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          maxLength={100}
          value={query}
          disabled={disabled}
          onChange={(event) => onQueryChange(event.target.value)}
          onKeyDown={(event) => {
            const firstResult = list.current?.querySelector("button");
            if ((event.key === "ArrowDown" || event.key === "Enter") && firstResult) {
              event.preventDefault();
              firstResult.focus();
            }
          }}
        />
      </label>
      {!selected && !disabled && (
        <div className="company-lookup-status" role="status">
          {text.length > 0 && text.length < 3 && "Enter at least three characters."}
          {text.length >= 3 && pendingNumber && `Enter the ${idHint}.`}
          {shouldSearch && !matching && (slowLookup === lookup ? "Still searching. This is taking longer than usual…" : "Searching…")}
          {matching?.error ? (
            <>{matching.error} {matching.retry && <button type="button" className="text-link" onClick={() => { setResult(null); setSlowLookup(""); setAttempt(attempt + 1); }}>Try again</button>}</>
          ) : matching?.companies.length === 0 ? (
            `No matching companies. Try the full legal name or the ${idHint}.`
          ) : matching ? (
            <span className="sr-only">{matching.companies.length} matching companies</span>
          ) : null}
        </div>
      )}
      {matching?.companies.length === 0 && fallback}
      {companies.length > 0 && (
        <ul className="company-results" ref={list} aria-label="Matching companies" onKeyDown={(event) => {
          if (event.key === "Escape") {
            field.current?.focus();
            return;
          }
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
          const index = buttons.findIndex((button) => button === event.target);
          const direction = event.key === "ArrowDown" ? 1 : -1;
          event.preventDefault();
          if (index === 0 && direction === -1) field.current?.focus();
          else buttons[index + direction]?.focus();
        }}>
          {companies.map((company) => (
            <li key={`${company.fid}:${company.company_code}`}>
              <button type="button" onClick={(event) => {
                if (event.detail === 0) field.current?.focus();
                onSelect(company);
              }}>
                <strong>{company.company_name}</strong>
                <span>{[`${idShort} ${businessId(company.company_code)}`, company.city, industry(company.industry_text)].filter(Boolean).join(" · ")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selected && (
        <div className="selected-company" role="status">
          <strong>{selected.company_name}</strong>
          <span>{idShort} {businessId(selected.company_code)} · {name}</span>
          {(selected.city || selected.industry_text) && <span>{[selected.city, industry(selected.industry_text)].filter(Boolean).join(" · ")}</span>}
          {!disabled && (
            <button type="button" className="text-link" onClick={() => { onQueryChange(""); field.current?.focus(); }}>
              Change company
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/** Next steps when a company cannot be found or used. */
export function CompanyFallback({ country, query, identifier }: { country: SearchCountry; query: string; identifier?: string }) {
  const text = query.trim();
  const params = new URLSearchParams({ country: searchCountries[country].name });
  if (text) params.set(/^[\d\s-]+$/.test(text) ? "identifier" : "company", text);
  if (identifier) params.set("identifier", identifier);
  return (
    <div className="company-fallback">
      <Link className="text-link" href={`/contact-international?${params}`}>Request a quote for {text ? `“${text}”` : "this company"}</Link>
      <Link className="text-link" href="/solutions/pdf-based-company-valuation">Upload its financial statement</Link>
    </div>
  );
}

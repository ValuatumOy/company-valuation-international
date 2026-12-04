"use client";

import Link from "next/link";
import { useState } from "react";
import { businessId, orderCountries, type OrderCompany, type OrderCountry } from "@/lib/order-countries";
import { CompanyFallback, CompanySearch } from "./company-search";
import { Arrow } from "./icon";

export function CountryQuoteSearch({ country }: { country: OrderCountry }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<OrderCompany | null>(null);
  const spec = orderCountries[country];

  return (
    <section className="search-panel" id="company-search" aria-labelledby="company-search-title">
      <h2 id="company-search-title">Find a {spec.adjective} company</h2>
      <CompanySearch
        country={country}
        query={query}
        selected={selected}
        onQueryChange={(value) => { setQuery(value); setSelected(null); }}
        onSelect={(company) => { setQuery(company.company_name); setSelected(company); }}
        fallback={<CompanyFallback country={country} query={query} />}
      />
      {selected && (
        <div className="search-next">
          <Link className="button" href={{
            pathname: "/contact-international",
            query: { country: spec.name, company: selected.company_name, identifier: businessId(selected.company_code) },
          }}>
            Request a quote for this company <Arrow />
          </Link>
          <p>Next, add your contact details. You pay nothing until you accept the quote.</p>
        </div>
      )}
    </section>
  );
}

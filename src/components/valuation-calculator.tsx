"use client";

import Link from "next/link";
import { useState } from "react";
import { estimateValue, industries } from "@/lib/valuation-calculator";
import { Arrow } from "./icon";

const currencies = ["EUR", "DKK", "SEK", "NOK", "GBP", "USD"];
const fields: { name: "revenue" | "margin" | "netDebt" | "low" | "high"; label: string; min?: number; money?: boolean }[] = [
  { name: "revenue", label: "Annual revenue", min: 0, money: true },
  { name: "margin", label: "EBITDA margin, %" },
  { name: "netDebt", label: "Net debt", money: true },
  { name: "low", label: "Low multiple", min: 0 },
  { name: "high", label: "High multiple", min: 0 },
];

const messages = {
  incomplete: "Enter a number in every field.",
  invalid: "Check the figures. Revenue cannot be negative. The low multiple must be above zero and no higher than the high one.",
  "no-earnings": "EBITDA is zero or negative, so an EBITDA multiple cannot value this company. It needs a forecast-based method, such as DCF.",
};

const number = (text: string) => (text.trim() === "" ? NaN : Number(text));

export function ValuationCalculator() {
  const [industry, setIndustry] = useState(0);
  const [currency, setCurrency] = useState("EUR");
  const [values, setValues] = useState({
    revenue: "5000000",
    margin: "16",
    netDebt: "500000",
    low: String(industries[0].low),
    high: String(industries[0].high),
  });
  const result = estimateValue({
    revenue: number(values.revenue),
    margin: number(values.margin),
    netDebt: number(values.netDebt),
    low: number(values.low),
    high: number(values.high),
  });
  const format = new Intl.NumberFormat("en-US", {
    style: "currency", currency, currencyDisplay: "code", notation: "compact", maximumFractionDigits: 1,
  });
  const range = ([low, high]: number[]) => `${format.format(Math.max(0, low))} – ${format.format(Math.max(0, high))}`;

  return (
    <div className="search-layout">
      <div className="search-panel form-grid">
        <label className="form-field">
          Industry
          <select
            value={industry}
            onChange={(event) => {
              const next = Number(event.target.value);
              setIndustry(next);
              setValues({ ...values, low: String(industries[next].low), high: String(industries[next].high) });
            }}
          >
            {industries.map((item, i) => <option key={item.label} value={i}>{item.label}</option>)}
          </select>
        </label>
        <label className="form-field">
          Currency
          <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {currencies.map((code) => <option key={code}>{code}</option>)}
          </select>
        </label>
        {fields.map((field) => (
          <label className={`form-field${field.name === "revenue" ? " full" : ""}`} key={field.name}>
            <span className="field-label">
              {field.label}
              {field.money && Number.isFinite(number(values[field.name])) && (
                <span>{format.format(number(values[field.name]))}</span>
              )}
            </span>
            <input
              type="number"
              step="any"
              min={field.min}
              value={values[field.name]}
              onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="calculator-result">
        <div role="status">
          {result.status === "ok" ? (
            <>
              <h2>Equity value</h2>
              <p className="calculator-range">{range(result.equity)}</p>
              <dl>
                <div><dt>EBITDA</dt><dd>{format.format(result.ebitda)}</dd></div>
                <div><dt>Enterprise value</dt><dd>{range(result.ev)}</dd></div>
              </dl>
              {result.equity[0] < 0 && (
                <p>
                  {result.equity[1] < 0
                    ? "Net debt is higher than the enterprise value, so equity is shown as zero."
                    : "At the low multiple, net debt is higher than the enterprise value, so the low end is shown as zero."}
                </p>
              )}
            </>
          ) : <p>{messages[result.status]}</p>}
        </div>
        <p>
          The EV/EBITDA multiples are fixed illustrative assumptions, not current market or country data.
          You can replace them with your own.
        </p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native anchors scroll to the homepage hash reliably. */}
        <a className="button button-light" href="/#solutions">Get a valuation report <Arrow /></a>
        <Link className="text-link" href="/sample-report">Read a sample report <Arrow /></Link>
      </div>
    </div>
  );
}

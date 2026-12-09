"use client";

import Link from "next/link";
import { useState } from "react";
import { calculateOffer, type OfferBasis } from "@/lib/offer-calculator";
import { Arrow } from "./icon";

const initialValues = {
  offeredAmount: "",
  adjustedEbitda: "",
  cash: "",
  interestBearingDebt: "",
};

type AmountField = keyof typeof initialValues;

const fields: { name: AmountField; label: string; min?: number; hint?: string }[] = [
  { name: "offeredAmount", label: "Offered amount", min: 0 },
  { name: "adjustedEbitda", label: "Adjusted EBITDA", hint: "May be negative or zero." },
  { name: "cash", label: "Cash", min: 0 },
  { name: "interestBearingDebt", label: "Interest-bearing debt", min: 0 },
];

const parseAmount = (value: string) => value.trim() === "" ? Number.NaN : Number(value);
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const formatAmount = (value: number) => numberFormat.format(value);

export function BusinessOfferCalculator() {
  const [basis, setBasis] = useState<OfferBasis>("equity");
  const [values, setValues] = useState(initialValues);
  const result = calculateOffer({
    basis,
    offeredAmount: parseAmount(values.offeredAmount),
    adjustedEbitda: parseAmount(values.adjustedEbitda),
    cash: parseAmount(values.cash),
    interestBearingDebt: parseAmount(values.interestBearingDebt),
  });

  const liveResult = result.status === "ok"
    ? `Enterprise value ${formatAmount(result.enterpriseValue)}. Equity value ${formatAmount(result.equityValue)}. ${result.evEbitda === null ? "No EV to EBITDA multiple is shown." : `EV to EBITDA ${result.evEbitda.toFixed(2)} times.`}`
    : result.status === "invalid"
      ? "Offer amount, cash and interest-bearing debt must be zero or more."
      : result.status === "overflow"
        ? "These figures exceed the calculator’s numeric range. Check the units or use smaller amounts."
        : "Enter all four amounts to calculate the value breakdown.";

  return (
    <section className="search-layout offer-calculator" aria-label="Business purchase offer calculator">
      <div className="search-panel">
        <h2>Offer and financial figures</h2>
        <p className="calculator-intro">
          Free to use. Enter all amounts in the same currency.
        </p>
        <fieldset className="offer-basis">
          <legend>What does the offer represent?</legend>
          <label className="offer-basis-choice">
            <input
              type="radio"
              name="offer-basis"
              value="equity"
              checked={basis === "equity"}
              onChange={() => setBasis("equity")}
            />
            <span>Price for 100% of the shares (equity value)</span>
          </label>
          <label className="offer-basis-choice">
            <input
              type="radio"
              name="offer-basis"
              value="enterprise"
              checked={basis === "enterprise"}
              onChange={() => setBasis("enterprise")}
            />
            <span>Enterprise value before net debt</span>
          </label>
        </fieldset>
        <div className="form-grid offer-inputs">
          {fields.map((field) => (
            <label
              className={`form-field${field.name === "offeredAmount" ? " full" : ""}`}
              key={field.name}
            >
              <span className="offer-field-label">
                {field.label}
                {field.name === "offeredAmount" && (
                  <span>{basis === "equity" ? "100% equity value" : "enterprise value"}</span>
                )}
              </span>
              <input
                type={field.name === "adjustedEbitda" ? "text" : "number"}
                inputMode={field.name === "adjustedEbitda" ? "text" : "decimal"}
                step={field.name === "adjustedEbitda" ? undefined : "any"}
                min={field.name === "adjustedEbitda" ? undefined : field.min}
                required
                name={field.name}
                value={values[field.name]}
                aria-describedby={field.hint ? `${field.name}-hint` : undefined}
                onChange={(event) =>
                  setValues((current) => ({ ...current, [field.name]: event.target.value }))
                }
              />
              {field.hint && <span className="calculator-field-hint" id={`${field.name}-hint`}>{field.hint}</span>}
            </label>
          ))}
        </div>
      </div>

      <div className="calculator-result">
        <h2>Offer calculation</h2>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{liveResult}</p>
        {result.status === "incomplete" ? (
          <p>Enter the offer, adjusted EBITDA, cash and interest-bearing debt to see both values.</p>
        ) : result.status === "invalid" ? (
          <p>Offer amount, cash and interest-bearing debt must be zero or more.</p>
        ) : result.status === "overflow" ? (
          <p>These figures exceed the calculator’s numeric range. Check the units or use smaller amounts.</p>
        ) : (
          <>
            <dl className="calculator-summary">
              <div><dt>Net debt</dt><dd>{formatAmount(result.netDebt)}</dd></div>
              <div><dt>Enterprise value</dt><dd>{formatAmount(result.enterpriseValue)}</dd></div>
              <div><dt>Equity value</dt><dd>{formatAmount(result.equityValue)}</dd></div>
              <div>
                <dt>EV/EBITDA</dt>
                <dd>{result.evEbitda === null ? "Not shown" : `${result.evEbitda.toFixed(2)}×`}</dd>
              </div>
            </dl>
            <div className="calculator-bridge">
              <h3>{basis === "equity" ? "Equity value to enterprise value" : "Enterprise value to equity value"}</h3>
              <p>{basis === "equity" ? "Equity value + debt − cash" : "Enterprise value − debt + cash"}</p>
              <p className="calculator-equation">
                {basis === "equity"
                  ? `${formatAmount(result.equityValue)} + ${formatAmount(result.interestBearingDebt)} − ${formatAmount(result.cash)} = ${formatAmount(result.enterpriseValue)}`
                  : `${formatAmount(result.enterpriseValue)} − ${formatAmount(result.interestBearingDebt)} + ${formatAmount(result.cash)} = ${formatAmount(result.equityValue)}`}
              </p>
            </div>
            {result.evEbitda === null && (
              <p>
                EV/EBITDA is shown only when adjusted EBITDA is above zero and enterprise value is zero or more.
              </p>
            )}
            {(result.enterpriseValue < 0 || result.equityValue < 0) && (
              <p>
                {result.enterpriseValue < 0 && "The implied enterprise value is below zero. "}
                {result.equityValue < 0 && "The implied equity value is below zero because net debt exceeds enterprise value. "}
                Check the inputs and offer basis.
              </p>
            )}
            <nav className="calculator-next-steps" aria-label="Valuation report options">
              <h3>Continue with a valuation report</h3>
              <Link href="/order/denmark" prefetch={false}>Denmark · €79 <Arrow /></Link>
              <Link href="/order/sweden" prefetch={false}>Sweden · €79 <Arrow /></Link>
              <Link href="/contact-international">Request a report for another country <Arrow /></Link>
              <Link href="/sample-report">Read a sample report <Arrow /></Link>
            </nav>
          </>
        )}
        <p className="calculator-privacy">Your figures stay in your browser while you use the calculator.</p>
      </div>
    </section>
  );
}

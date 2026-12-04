"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { acceptsCurrency, isOrderCountry } from "@/lib/order-countries";

type Forecast = { years: number[]; net_sales: number[]; ebit: number[] };
type ForecastDraft = { years: number[]; net_sales: string[]; ebit: string[] };
const parseForecastValue = (value: string) => {
  const normalized = value.trim().replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(normalized)) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};
// Source figures are thousands with float noise; show millions to the nearest thousand.
const millions = (value: number) => Number((value / 1000).toFixed(3));
const draftOf = (forecast: Forecast): ForecastDraft => ({ years: [...forecast.years], net_sales: forecast.net_sales.map(value => String(millions(value))), ebit: forecast.ebit.map(value => String(millions(value))) });
type Question = { id: string; question: string; why_it_matters?: string };
type ReportInput = { meta?: { country_code?: string; currency?: string; company_name?: string }; forecast?: Forecast; clarification_requests?: Question[] };
type Run = { status: string; params?: { country_code?: string; source_currency?: string }; input_data?: ReportInput; results?: { order: number; parsed_json?: ReportInput }[]; report?: { meta?: { company_name?: string }; clarification_requests?: { id: string; question: string; why_it_matters?: string }[] } };

export function ReportWorkspace({ pipelineBaseUrl }: { pipelineBaseUrl: string }) {
  const params = useSearchParams();
  const [rid, setRid] = useState(params.get("rid") || "");
  const key = params.get("key") || "";
  const [run, setRun] = useState<Run | null>(null), [forecast, setForecast] = useState<ForecastDraft | null>(null);
  const [html, setHtml] = useState(""), [error, setError] = useState(""), [loadFailed, setLoadFailed] = useState(false), [busy, setBusy] = useState(false);
  const [retryGeneration, setRetryGeneration] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({}), [extraReview, setExtraReview] = useState(false);
  const [reviewContext, setReviewContext] = useState("");
  const [linkCopied, setLinkCopied] = useState<"" | "yes" | "failed">("");
  const headers = useCallback(() => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }), [key]);
  const input = run?.input_data || run?.results?.find(result => result.order === 0)?.parsed_json;
  const currency = input?.meta?.currency || run?.params?.source_currency || "";
  const runCountry = input?.meta?.country_code || run?.params?.country_code;
  const validLink = /^[a-f0-9]{32}$/.test(rid) && /^(?:exp_|cli_)[A-Za-z0-9_-]+$/.test(key);
  const questions = run?.results?.find(result => result.order === 1)?.parsed_json?.clarification_requests || [];
  const hasReviewInput = !!reviewContext.trim() || questions.some(question => answers[question.id]?.trim());
  const changeRun = useCallback((nextRid: string) => {
    if (!/^[a-f0-9]{32}$/.test(nextRid)) throw new Error("The updated report link could not be retrieved.");
    setRid(nextRid); setHtml(""); setRun(null); setForecast(null); setAnswers({}); setExtraReview(false); setReviewContext("");
    window.history.replaceState(null, "", `/report?rid=${encodeURIComponent(nextRid)}&key=${encodeURIComponent(key)}`);
  }, [key, setRid, setHtml, setRun, setForecast, setAnswers, setExtraReview, setReviewContext]);
  const paidToken = params.get("paid_round_token"), paidSession = params.get("session_id"), paidParentRid = params.get("rid") || "";
  const refresh = useCallback(async () => {
    const response = await fetch(`/api/report/${rid}`, { headers: headers(), cache: "no-store" });
    if (!response.ok) throw new Error("The report could not be opened. Check your order link and retry.");
    const next: Run & { latest_run_id?: string } = await response.json();
    if (next.latest_run_id && next.latest_run_id !== rid && !paidToken) {
      changeRun(next.latest_run_id);
      return "ok";
    }
    const source = next.input_data || next.results?.find(result => result.order === 0)?.parsed_json;
    const country = source?.meta?.country_code || next.params?.country_code;
    if (!isOrderCountry(country)) throw new Error("This page is for reports ordered on this website. Open your report through the service where you ordered it.");
    setRun(next);
    if (next.status === "awaiting_forecast" && source?.forecast) setForecast(previous => previous || draftOf(source.forecast!));
    // Stage 0 ends as "ok" for a moment before the backend parks it at awaiting_forecast.
    const written = !!next.results?.some(result => result.order >= 1);
    if (["ok", "validation_failed"].includes(next.status) && !written) return "running";
    if (["ok", "validation_failed"].includes(next.status)) {
      const report = await fetch(`/api/report/${rid}/report.html`, { headers: headers(), cache: "no-store" });
      if (!report.ok) throw new Error("The report is ready, but its report page could not be loaded. Retry to check again.");
      setHtml(await report.text());
    }
    return next.status;
  }, [headers, rid, paidToken, changeRun, setRun, setForecast, setHtml]);
  useEffect(() => {
    if (!validLink) return;
    let stopped = false, timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try { const status = await refresh(); if (!stopped && !["ok", "validation_failed", "error"].includes(status)) timer = setTimeout(poll, 5000); }
      catch (failure) { if (!stopped) { setLoadFailed(true); setError(failure instanceof Error ? failure.message : "Please retry opening the report."); } }
    }
    void poll(); return () => { stopped = true; clearTimeout(timer); };
  }, [refresh, validLink, retryGeneration]);
  useEffect(() => {
    if (!validLink || !paidToken || !paidSession || !/^[a-f0-9]{32}$/.test(paidParentRid)) return;
    let active = true;
    async function redeem() {
      try {
        const response = await fetch(`/api/report/${paidParentRid}/round2/redeem`, { method: "POST", headers: headers(), body: JSON.stringify({ token: paidToken, stripe_session_id: paidSession }) });
        const result = await response.json();
        if (response.status === 409) {
          const previous = await fetch(`/api/report/${paidParentRid}`, { headers: headers(), cache: "no-store" });
          const recovered = previous.ok ? await previous.json() : null;
          if (recovered?.latest_run_id && recovered.latest_run_id !== paidParentRid) {
            if (active) changeRun(recovered.latest_run_id);
            return;
          }
        }
        if (!response.ok) throw new Error("Your paid review could not be opened. Please retry or contact our team; do not pay again.");
        if (active) changeRun(result.run_id);
      } catch (failure) { if (active) setError(failure instanceof Error ? failure.message : "Please retry."); }
    }
    void redeem(); return () => { active = false; };
  }, [paidToken, paidSession, paidParentRid, headers, changeRun, validLink]);
  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!forecast) return;
    const netSales = forecast.net_sales.map(parseForecastValue), ebit = forecast.ebit.map(parseForecastValue);
    if ([...netSales, ...ebit].some(value => value === null)) {
      setError("Enter a number in each marked field before starting the report.");
      event.currentTarget.querySelector<HTMLInputElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setBusy(true); setError("");
    const source = input?.forecast;
    const edits = forecast.years.flatMap((year, i) => (["net_sales", "ebit"] as const).filter(variable => {
      const originalValue = source?.[variable]?.[i];
      return originalValue === undefined || millions(originalValue) !== (variable === "net_sales" ? netSales[i] : ebit[i]);
    }).map(variable => ({ varname: variable === "net_sales" ? "ns" : "ebit", year, value: variable === "net_sales" ? netSales[i] : ebit[i] })));
    try {
      const response = await fetch(`${pipelineBaseUrl}/api/runs/${rid}/generate-forecast`, { method: "POST", headers: headers(), body: JSON.stringify({ forecast_edits: edits }) });
      if (!response.ok) throw new Error("The forecast could not be submitted. Please check the figures and try again.");
      await refresh();
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Please retry."); }
    finally { setBusy(false); }
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/report?rid=${encodeURIComponent(rid)}&key=${encodeURIComponent(key)}`);
      setLinkCopied("yes");
    } catch { setLinkCopied("failed"); }
  }
  async function retry() {
    setError(""); setLoadFailed(false);
    setRetryGeneration(previous => previous + 1);
  }
  async function download() {
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/report/${rid}/report.pdf`, { headers: headers() });
      if (!response.ok) throw new Error("The PDF could not be downloaded. Please retry.");
      const url = URL.createObjectURL(await response.blob()), link = document.createElement("a");
      link.href = url; link.download = "company-valuation-report.pdf"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Please retry."); }
    finally { setBusy(false); }
  }
  async function refine(event: FormEvent<HTMLFormElement>, paid = false) {
    event.preventDefault(); if (!hasReviewInput) return; setBusy(true); setError("");
    const body = { clarifications: questions.filter(question => answers[question.id]?.trim()).map(question => ({ id: question.id, question: question.question, answer: answers[question.id].trim() })), clarifications_free_text: reviewContext.trim() };
    try {
      const response = await fetch(`/api/report/${rid}/round2${paid ? "/checkout" : ""}`, { method: "POST", headers: headers(), body: JSON.stringify(body) });
      if (response.status === 429) { setExtraReview(true); return; }
      if (!response.ok) throw new Error("The review could not be started. Please try again or contact our team.");
      const result = await response.json();
      if (paid) {
        const url = new URL(result.checkout_url);
        if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com") throw new Error("The payment page could not be verified.");
        window.location.assign(url.href);
      } else changeRun(result.run_id);
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Please retry."); }
    finally { setBusy(false); }
  }
  if (!validLink) return <section className="order-panel"><p>This page opens with the private link from your order confirmation. Check that you copied the whole link.</p><p>If you cannot find it, email <a className="direct-email" href="mailto:company-valuation@valuatum.com">company-valuation@valuatum.com</a> with your payment reference.</p></section>;
  const original = input?.forecast;
  const editable = run?.status === "awaiting_forecast" && !!forecast && isOrderCountry(runCountry) && acceptsCurrency(runCountry, currency);
  const invalid = !!forecast && [...forecast.net_sales, ...forecast.ebit].some(value => parseForecastValue(value) === null);
  const changed = !!forecast && !!original && JSON.stringify(forecast) !== JSON.stringify(draftOf(original));
  const written = !!run?.results?.some(result => result.order >= 1);
  const finished = !!run && ["ok", "validation_failed"].includes(run.status) && written;
  const preparing = !!run && !loadFailed && !finished && !["awaiting_forecast", "error"].includes(run.status);
  const email = <a className="direct-email" href="mailto:company-valuation@valuatum.com">company-valuation@valuatum.com</a>;
  const errorMessage = error && <p role="alert" className="order-error">{error}</p>;
  const privateLink = (
    <>
      <button className="text-link" type="button" onClick={copyLink}>{linkCopied === "yes" ? "Private link copied" : "Copy private link"}</button>
      {linkCopied === "failed" && <span role="status">Copy the address from your browser’s address bar.</span>}
    </>
  );
  return (
    <section className={`order-panel${html ? " order-panel-report" : ""}`}>
      <h2>{input?.meta?.company_name || run?.report?.meta?.company_name || "Your company"}</h2>
      {!editable && !html && errorMessage}
      {!run && !error && <p role="status">Loading your order…</p>}
      {loadFailed && (
        <>
          <button className="button" type="button" onClick={retry}>Try again</button>
          <p>If it still does not open, email {email}. You do not need to pay again.</p>
        </>
      )}
      {run?.status === "awaiting_forecast" && !forecast && <p role="alert">The forecast is missing from this order. Email {email} with your order reference. You do not need to pay again.</p>}
      {run?.status === "awaiting_forecast" && forecast && isOrderCountry(runCountry) && !acceptsCurrency(runCountry, currency) && <p role="alert">Online reports for {runCountry} support {runCountry === "SE" ? "SEK" : "the supported order currency"}. Email {email} with your order reference. You do not need to pay again.</p>}
      {editable && (
        <form onSubmit={start} noValidate>
          <h3>Review the forecast</h3>
          <p>This is a model forecast, not company guidance. Change the figures if you have better ones, then start the report. You cannot edit them here afterwards.</p>
          <table className="forecast-table">
            <caption>Figures in millions of {currency}</caption>
            <thead><tr><th scope="col">Year</th><th scope="col">Revenue</th><th scope="col">Operating profit</th></tr></thead>
            <tbody>
              {forecast.years.map((year, i) => (
                <tr key={year}>
                  <th scope="row">{year}</th>
                  {(["net_sales", "ebit"] as const).map(variable => (
                    <td key={variable}>
                      <input
                        aria-label={`${variable === "net_sales" ? "Revenue" : "Operating profit"} ${year}`}
                        aria-invalid={parseForecastValue(forecast[variable][i]) === null}
                        aria-describedby={parseForecastValue(forecast[variable][i]) === null ? "forecast-invalid" : undefined}
                        type="text"
                        inputMode="text"
                        autoComplete="off"
                        value={forecast[variable][i]}
                        disabled={busy}
                        onChange={event => { setError(""); setForecast(previous => previous ? { ...previous, [variable]: previous[variable].map((value, index) => index === i ? event.target.value : value) } : null); }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {invalid && <p id="forecast-invalid" className="field-error" role="status">Use plain numbers without spaces, such as 1250.5 or -40.</p>}
          {errorMessage}
          <div className="order-actions">
            <button className="button" disabled={busy} type="submit">{busy ? "Starting your report…" : "Start my report"}</button>
            {changed && original && !busy && <button className="text-link" type="button" onClick={() => { setError(""); setForecast(draftOf(original)); }}>Reset figures</button>}
            {privateLink}
          </div>
        </form>
      )}
      {preparing && (
        <>
          <p role="status" className="order-progress">Preparing your report. This page updates when it is ready.</p>
          <p>You can close the page and return with your private link.</p>
          <div className="order-actions">{privateLink}</div>
        </>
      )}
      {run?.status === "error" && <p role="alert">The report could not be completed. Email {email} with your order reference. You do not need to pay again.</p>}
      {run?.status === "validation_failed" && <p role="alert" className="order-notices">This report needs further review. Read its limitations and contact {email} before using the result.</p>}
      {finished && !html && !loadFailed && <p role="status">Loading your report…</p>}
      {html && (
        <>
          <div className="order-actions">
            <button className="button" type="button" disabled={busy} onClick={download}>Download PDF</button>
            <a className="text-link" href="#refine">Refine the report</a>
            {privateLink}
          </div>
          {errorMessage}
          <iframe className="report-frame" sandbox="allow-popups" referrerPolicy="no-referrer" title="English company valuation report" srcDoc={html} />
          <form className="contact-form" id="refine" onSubmit={event => refine(event, extraReview)}>
            <h3>Refine the report</h3>
            <p>Answer a question or add company information. Figures change only when the model and your confirmed assumptions support it.</p>
            {questions.map(question => (
              <label className="form-field" key={question.id}>
                {question.question}
                <textarea rows={3} maxLength={2000} value={answers[question.id] || ""} onChange={event => setAnswers(previous => ({ ...previous, [question.id]: event.target.value }))} />
              </label>
            ))}
            <label className="form-field">
              Additional company information
              <textarea name="context" rows={4} maxLength={8000} value={reviewContext} onChange={event => setReviewContext(event.target.value)} />
            </label>
            {extraReview && <p role="status">Your included reviews have been used. An additional review costs €5 including applicable VAT.</p>}
            <button className="button" type="submit" disabled={busy || !hasReviewInput}>{busy ? "Working…" : extraReview ? "Buy an additional review · €5" : "Refine my report"}</button>
            {!hasReviewInput && <p className="form-note">Add an answer or information to continue.</p>}
          </form>
        </>
      )}
    </section>
  );
}

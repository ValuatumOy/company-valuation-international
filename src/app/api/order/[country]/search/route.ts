import { businessId, countryBySlug, type OrderCompany } from "@/lib/order-countries";
import { pipelineUrl } from "@/lib/orders";

const companyLimit = 8;
const norwegianRegister = "https://data.brreg.no/enhetsregisteret/api/enheter";

function rankCompanies(companies: OrderCompany[], query: string) {
  const search = query.toLowerCase();
  const identifier = search.replace(/[-\s]/g, "");
  const numeric = /^\d+$/.test(identifier);
  return companies
    .map((company) => {
      const name = company.company_name.toLowerCase().trim();
      const exactId = numeric && businessId(company.company_code).replace(/-/g, "") === identifier;
      const rank = exactId || name === search ? 0 : name.startsWith(search) ? 1 : 2;
      return { company, rank, nameLength: name.length };
    })
    .sort((a, b) => a.rank - b.rank || (a.rank === 1 ? a.nameLength - b.nameLength : 0))
    .slice(0, companyLimit)
    .map(({ company }) => company);
}

async function searchNorway(query: string, signal: AbortSignal) {
  const number = /^[\d\s]+$/.test(query) ? query.replace(/\s/g, "") : "";
  if (number && number.length !== 9) return [];
  const params = new URLSearchParams({ size: number ? "1" : "40" });
  if (number) {
    params.set("organisasjonsnummer", number);
  } else {
    params.set("navn", query);
    params.set("navnMetodeForSoek", "FORTLOEPENDE");
  }
  const response = await fetch(`${norwegianRegister}?${params}`, { cache: "no-store", signal });
  if (!response.ok) throw new Error("Norwegian company search failed");
  const data: { _embedded?: { enheter: { organisasjonsnummer: string; navn: string }[] } } = await response.json();
  return (data._embedded?.enheter ?? []).map(({ organisasjonsnummer, navn }) => ({
    fid: Number(organisasjonsnummer),
    company_name: navn,
    company_code: organisasjonsnummer,
  }));
}

export async function GET(request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country: slug } = await params;
  const country = countryBySlug(slug);
  if (!country && slug !== "norway") return Response.json({ error: "Company search is unavailable for this country." }, { status: 404 });
  const q = (new URL(request.url).searchParams.get("q") || "").trim();
  if (q.length < 3 || q.length > 100) return Response.json({ companies: [] });
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(15000)]);
  try {
    if (!country) return Response.json({ companies: rankCompanies(await searchNorway(q, signal), q) });
    const response = await fetch(`${pipelineUrl()}/api/public/company-search?${new URLSearchParams({ q, country })}`, { cache: "no-store", signal });
    if (!response.ok) {
      const tooMany = response.status === 400 && (await response.text()).includes("Too many results");
      return Response.json({ error: "Company search is unavailable. Please try again." }, { status: tooMany ? 422 : response.status === 504 ? 504 : 502 });
    }
    const data = await response.json();
    const companies = Array.isArray(data) ? data : data.companies || [];
    return Response.json({ companies: rankCompanies(companies, q) });
  } catch { return Response.json({ error: "Company search is unavailable. Please try again." }, { status: signal.reason?.name === "TimeoutError" ? 504 : 502 }); }
}

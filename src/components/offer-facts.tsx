import Link from "next/link";
import { countryLinks, offers, type Offer } from "@/lib/offers";

const rows: { offer: Offer; links: { label: string; href: string }[] }[] = [
  {
    offer: { ...offers.DK, provide: "Company name or registration number." },
    links: [{ label: "Denmark", href: countryLinks.DK }, { label: "Sweden", href: countryLinks.SE }],
  },
  { offer: offers.NO, links: [{ label: "Norway", href: countryLinks.NO }] },
  { offer: offers.FI, links: [{ label: "Finland", href: countryLinks.FI }] },
  { offer: offers.pdf, links: [{ label: "Your PDF statement", href: "/solutions/pdf-based-company-valuation" }] },
  { offer: offers.manual, links: [{ label: "Your own figures", href: "/solutions/manual-data-input-company-valuation" }] },
  { offer: offers.other, links: [{ label: "Another country", href: "/solutions/international-company-valuation" }] },
];

export function OfferTable() {
  return (
    <table className="offer-table">
      <thead>
        <tr>
          <th scope="col">Company or input</th>
          <th scope="col">You provide</th>
          <th scope="col">Price and payment</th>
          <th scope="col">You receive</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.links[0].label}>
            <th scope="row">
              <span className="offer-links">
                {row.links.map((link) => link.href.startsWith("https:") ? (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                ) : <Link key={link.href} href={link.href}>{link.label}</Link>)}
              </span>
            </th>
            <td data-label="You provide">{row.offer.provide}</td>
            <td data-label="Price and payment">{row.offer.price}</td>
            <td data-label="You receive">{row.offer.receive}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function OfferFacts({ offer }: { offer: Offer }) {
  return (
    <dl className="offer-facts">
      <div><dt>You provide</dt><dd>{offer.provide}</dd></div>
      <div><dt>Price and payment</dt><dd>{offer.price}</dd></div>
      <div><dt>You receive</dt><dd>{offer.receive}</dd></div>
    </dl>
  );
}

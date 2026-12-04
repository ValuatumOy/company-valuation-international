import Link from "next/link";
import { Arrow } from "@/components/icon";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <h1>Page not found</h1>
      <p>The page may have moved. Start with your company or browse the guides.</p>
      <div className="actions">
        <Link className="button" href="/#solutions">
          Value a company <Arrow />
        </Link>
        <Link className="text-link" href="/resources">
          Valuation guides <Arrow />
        </Link>
      </div>
    </main>
  );
}

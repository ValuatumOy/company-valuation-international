"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow, Mark } from "./icon";

const links = [
  { label: "Sample reports", href: "/sample-report" },
  { label: "Prices", href: "/#how-it-works" },
  { label: "Calculator", href: "/company-valuation-calculator" },
  { label: "Guides", href: "/resources" },
  { label: "Help", href: "/support" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <Mark />
        <span>
          company<span className="brand-light">valuation</span>
          <small>by Valuatum</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => {
          const NavLink = link.href.includes("#") ? "a" : Link;
          return <NavLink
            key={link.label}
            href={link.href}
            className={path === link.href ? "active" : ""}
          >
            {link.label}
          </NavLink>;
        })}
      </nav>
      <div className="header-actions" data-ui-actions>
        <Link className="header-contact" href="/contact-international">
          Contact
        </Link>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native anchors also scroll when the destination hash is already current. */}
        <a className="button button-small" href="/#solutions">
          Get a valuation <Arrow />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
          aria-label={open ? "Close navigation" : "Open navigation"}
          title={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {links.map((link) => {
            const NavLink = link.href.includes("#") ? "a" : Link;
            return <NavLink
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <Arrow />
            </NavLink>;
          })}
          <Link href="/contact-international" onClick={() => setOpen(false)}>
            Contact
            <Arrow />
          </Link>
        </nav>
      )}
    </header>
  );
}

"use client";
import * as React from "react";
type LinkItem = { href: string; label: string };
export function Navbar({ brand, links }: { brand: React.ReactNode; links: LinkItem[] }) {
  return (
    <nav className="ac-nav">
      <div className="ac-nav__inner ac-container">
        <div aria-label="Brand">{brand}</div>
        <ul className="ac-links" aria-label="Primary">
          {links.map(l => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
        </ul>
        <details role="navigation">
          <summary className="ac-burger" aria-label="Menu">Menu</summary>
          <ul className="ac-menu" aria-label="Mobile">
            {links.map(l => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
          </ul>
        </details>
      </div>
    </nav>
  );
}

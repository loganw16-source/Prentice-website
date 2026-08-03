"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return <header className="header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="Prentice Cup home"><span className="brand-mark">P</span><span>PRENTICE CUP</span></Link>
    <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav"><span className="sr-only">Toggle navigation</span><span/><span/></button>
    <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Main navigation">
      {site.navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={path === item.href ? "active" : ""}>{item.label}</Link>)}
      <Link href="/contact" className="nav-cta">Get involved <span>↗</span></Link>
    </nav>
  </div></header>;
}

"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  return <footer className="nx-footer"><div className="container">
    <div className="footer-main"><div><Link href="/" className="footer-logo">NOVEX<span>.</span></Link><p>{ar ? "نصمم ونبني ما هو قادم." : "Designing and engineering what’s next."}</p></div><div className="footer-links"><a href="/#services">{ar ? "الخدمات" : "Services"}</a><a href="/#work">{ar ? "الأعمال" : "Work"}</a><a href="/#technology">{ar ? "التقنيات" : "Technology"}</a><a href="/#contact">{ar ? "تواصل معنا" : "Contact"}</a></div><a className="footer-top" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{ar ? "إلى الأعلى" : "Back to top"} <ArrowUpRight size={16} /></a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NOVEX Studio. {ar ? "جميع الحقوق محفوظة." : "All rights reserved."}</span><span>{ar ? "صنع بعناية. وهندسة بهدف." : "Crafted with care. Engineered with purpose."}</span><Link href="/admin">Admin ↗</Link></div>
  </div></footer>;
}

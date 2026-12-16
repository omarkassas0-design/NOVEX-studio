"use client";
import Link from "next/link";
import {useState} from "react";
import {ArrowUpRight,Menu,X} from "lucide-react";
import {useLanguage} from "./LanguageProvider";
export default function Header(){
 const {lang,setLang}=useLanguage(),[open,setOpen]=useState(false),ar=lang==="ar";
 const links=[{href:"/#services",label:ar?"الخدمات":"Services"},{href:"/#work",label:ar?"أعمالنا":"Work"},{href:"/#technology",label:ar?"التقنيات":"Technology"},{href:"/#about",label:ar?"منهجيتنا":"Approach"}];
 return <header className="nx-header"><div className="container nx-nav"><Link href="/" className="nx-logo" aria-label="NOVEX Studio home"><span className="nx-logo-symbol">N<span>.</span></span><span className="nx-logo-word">NOVEX<small>STUDIO</small></span></Link><nav className="nx-nav-links">{links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</nav><div className="nx-nav-actions"><button className="language-toggle" onClick={()=>setLang(ar?"en":"ar")}>{ar?"EN":"عربي"}</button><a className="nav-cta" href="/#contact">{ar?"ابدأ مشروعك":"Start a project"} <ArrowUpRight size={15}/></a><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button></div></div>{open&&<nav className="mobile-menu">{links.map(l=><a key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</a>)}<a href="/#contact" onClick={()=>setOpen(false)}>{ar?"ابدأ مشروعك ↗":"Start a project ↗"}</a></nav>}</header>;
}

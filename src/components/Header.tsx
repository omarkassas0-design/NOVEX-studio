"use client";
import Link from "next/link";
import {useLanguage} from "./LanguageProvider";
export default function Header(){
 const {lang,setLang}=useLanguage(),ar=lang==="ar";
 return <header style={{height:82,borderBottom:"1px solid #eef1f6",display:"flex",alignItems:"center",position:"sticky",top:0,background:"#ffffffed",backdropFilter:"blur(14px)",zIndex:20}}>
  <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:18}}>
   <Link href="/" style={{fontWeight:900,fontSize:25,letterSpacing:"-.07em",color:"#1746C8",whiteSpace:"nowrap"}}>NOVEX<span style={{fontSize:10,letterSpacing:".18em",color:"#142B52",marginLeft:7}}>STUDIO</span></Link>
   <nav style={{display:"flex",gap:25,fontSize:13,fontWeight:700}} className="desktop-nav">
    <a href="/#services">{ar?"خدماتنا":"Services"}</a><a href="/#work">{ar?"أعمالنا":"Our work"}</a><a href="/#about">{ar?"من نحن":"About"}</a><a href="/#contact">{ar?"تواصل معنا":"Contact"}</a>
   </nav>
   <div style={{display:"flex",gap:9,alignItems:"center"}}>
    <button onClick={()=>setLang(ar?"en":"ar")} className="btn btn-outline" style={{padding:"9px 12px",fontSize:12}}>{ar?"EN":"عربي"}</button>
    <a className="btn" href="/#contact" style={{padding:"11px 15px",fontSize:12}}>{ar?"ابدأ مشروعك ↗":"Start a project ↗"}</a>
   </div>
  </div>
 </header>
}

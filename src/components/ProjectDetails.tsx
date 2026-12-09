"use client";
import {useLanguage} from "./LanguageProvider";
export default function ProjectDetails({project:p}: {project:any}){
 const {lang}=useLanguage(),ar=lang==="ar";
 return <main className="section"><div className="container">
  <a href="/#work" className="eyebrow">{ar?"→ العودة إلى الأعمال":"← Back to work"}</a>
  <div style={{marginTop:35,maxWidth:800}}><div className="eyebrow">{ar?(p.category_ar||p.category):p.category}</div><h1 style={{fontSize:56,marginTop:15}}>{ar?(p.title_ar||p.title):p.title}</h1><p className="muted" style={{fontSize:19}}>{ar?(p.summary_ar||p.summary):p.summary}</p></div>
  {p.cover_url&&<img src={p.cover_url} alt={p.title} style={{width:"100%",maxHeight:420,objectFit:"cover",borderRadius:24,margin:"35px 0"}}/>}
  <div style={{maxWidth:780,fontSize:17,lineHeight:1.9,whiteSpace:"pre-wrap"}}>{ar?(p.description_ar||p.description):p.description}</div>
  {p.gallery?.length>0&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:16,marginTop:40}}>{p.gallery.map((url:string,i:number)=><img key={i} src={url} alt={`${p.title} ${i+1}`} style={{width:"100%",aspectRatio:"4 / 3",objectFit:"cover",borderRadius:16}}/>)}</div>}
 </div></main>
}

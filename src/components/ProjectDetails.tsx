"use client";
import {useState} from "react";
import {useLanguage} from "./LanguageProvider";
export default function ProjectDetails({project:p}: {project:any}){
 const {lang}=useLanguage(),ar=lang==="ar";
 const [previewImage,setPreviewImage]=useState<string|null>(null);
 return <main className="section"><div className="container">
  <a href="/#work" className="eyebrow">{ar?"→ العودة إلى الأعمال":"← Back to work"}</a>
  <div style={{marginTop:35,maxWidth:800}}><div className="eyebrow">{ar?(p.category_ar||p.category):p.category}</div><h1 style={{fontSize:56,marginTop:15}}>{ar?(p.title_ar||p.title):p.title}</h1><p className="muted" style={{fontSize:19}}>{ar?(p.summary_ar||p.summary):p.summary}</p></div>
  {p.cover_url&&<button type="button" onClick={()=>setPreviewImage(p.cover_url)} aria-label={ar?"تكبير صورة المشروع":"Open project image"} style={{display:"block",width:"100%",height:"min(56vw,480px)",minHeight:220,maxHeight:480,margin:"30px 0",padding:12,background:"#f3f6fc",border:0,borderRadius:20,cursor:"zoom-in",overflow:"hidden",appearance:"none"}}><img src={p.cover_url} alt={p.title} style={{display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0,objectFit:"contain"}}/></button>}
  <div style={{maxWidth:780,fontSize:17,lineHeight:1.9,whiteSpace:"pre-wrap"}}>{ar?(p.description_ar||p.description):p.description}</div>
  {p.gallery?.length>0&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:14,marginTop:32}}>{p.gallery.map((url:string,i:number)=><button key={i} type="button" onClick={()=>setPreviewImage(url)} aria-label={ar?"تكبير الصورة":"Open image"} style={{display:"block",width:"100%",height:160,minWidth:0,padding:8,background:"#f3f6fc",border:"1px solid #e7ecf3",borderRadius:14,cursor:"zoom-in",overflow:"hidden",appearance:"none"}}><img src={url} alt={`${p.title} ${i+1}`} style={{display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0,objectFit:"contain"}}/></button>)}</div>}
  {previewImage&&<div role="dialog" aria-modal="true" onClick={()=>setPreviewImage(null)} style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(10,20,40,.9)",display:"grid",placeItems:"center",padding:24,cursor:"zoom-out"}}><button type="button" aria-label="Close image" onClick={()=>setPreviewImage(null)} style={{position:"absolute",top:20,right:24,border:0,borderRadius:999,width:42,height:42,fontSize:26,background:"#fff",color:"#142B52",cursor:"pointer"}}>×</button><img src={previewImage} alt="Project preview" onClick={e=>e.stopPropagation()} style={{maxWidth:"min(1100px,95vw)",maxHeight:"88vh",width:"auto",height:"auto",objectFit:"contain",borderRadius:12}}/></div>}
 </div></main>
}

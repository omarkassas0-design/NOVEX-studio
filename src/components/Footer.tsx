"use client";
import {useLanguage} from "./LanguageProvider";
export default function Footer(){
 const {lang}=useLanguage(),ar=lang==="ar";
 return <footer style={{background:"#142B52",color:"white",padding:"55px 0 28px"}}>
  <div className="container">
   <div style={{display:"flex",justifyContent:"space-between",gap:30,flexWrap:"wrap",paddingBottom:45}}>
    <div><div style={{fontSize:28,fontWeight:900,letterSpacing:"-.06em"}}>NOVEX STUDIO</div><p style={{color:"#c8d6ed",maxWidth:360,lineHeight:1.8}}>{ar?"نحوّل الأفكار إلى تجارب رقمية مميزة.":"We turn ideas into digital experiences. Built to make your business stand out."}</p></div>
    <div style={{display:"flex",gap:22,alignItems:"center",fontSize:13,flexWrap:"wrap"}}><a href="/#services">{ar?"الخدمات":"Services"}</a><a href="/#work">{ar?"الأعمال":"Portfolio"}</a><a href="/#contact">{ar?"التواصل":"Contact"}</a><a href="/admin">Admin</a></div>
   </div>
   <div style={{borderTop:"1px solid #ffffff26",paddingTop:20,color:"#b8c8e0",fontSize:12}}>© {new Date().getFullYear()} NOVEX Studio. {ar?"جميع الحقوق محفوظة.":"All rights reserved."}</div>
  </div>
 </footer>
}

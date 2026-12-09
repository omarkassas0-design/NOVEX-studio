"use client";
import {useState} from "react";
import type {Project,Service} from "@/lib/types";
import {useLanguage} from "./LanguageProvider";
import ContactForm from "./ContactForm";
export default function HomeContent({projects,services,settings}:{projects:Project[];services:Service[];settings:Record<string,string>}){
 const {lang}=useLanguage(),ar=lang==="ar";
 const [previewImage,setPreviewImage]=useState<string|null>(null);
 const defaults=[
  {title:"Web Design & Development",title_ar:"تصميم وتطوير المواقع",description:"Modern, high-performing websites built around your business goals.",description_ar:"مواقع عصرية وعالية الأداء مصممة لتحقيق أهداف عملك."},
  {title:"E-commerce",title_ar:"المتاجر الإلكترونية",description:"Online stores designed to turn visitors into customers.",description_ar:"متاجر إلكترونية مصممة لتحويل الزوار إلى عملاء."},
  {title:"Digital Solutions",title_ar:"الحلول الرقمية",description:"Custom web applications, dashboards and booking systems.",description_ar:"تطبيقات ويب ولوحات تحكم وأنظمة حجز مخصصة."}
 ];
 const title=ar?(settings.hero_title_ar||"نحوّل الأفكار إلى تجارب رقمية مميزة."):(settings.hero_title||"We turn ideas into digital experiences.");
 const subtitle=ar?(settings.hero_subtitle_ar||"نصمم ونطوّر تجارب رقمية تساعد أعمالك على النمو والتميّز."):(settings.hero_subtitle||"We design and build thoughtful digital experiences that help ambitious businesses move forward.");
 return <main>
  <section style={{background:"linear-gradient(135deg,#f7faff 0%,#edf4ff 60%,#fff 100%)",padding:"105px 0 110px",overflow:"hidden"}}>
   <div className="container" style={{position:"relative"}}><div style={{maxWidth:880}}>
    <div className="eyebrow" style={{marginBottom:24}}>{ar?"استوديو رقمي مستقل · تصميم / تطوير / نمو":"Independent digital studio · Design / Build / Grow"}</div>
    <h1>{title.split(" ").slice(0,-2).join(" ")} <span style={{color:"#1746C8"}}>{title.split(" ").slice(-2).join(" ")}</span></h1>
    <p className="muted" style={{fontSize:18,maxWidth:590,margin:"28px 0 32px"}}>{subtitle}</p>
    <div style={{display:"flex",gap:12,flexWrap:"wrap"}}><a className="btn" href="#contact">{ar?"ابدأ مشروعك ↗":"Start a project ↗"}</a><a className="btn btn-outline" href="#work">{ar?"اكتشف أعمالنا ↓":"Explore our work ↓"}</a></div>
   </div><div style={{position:"absolute",right:0,bottom:-45,width:230,height:230,borderRadius:48,background:"#1746C8",opacity:.08,transform:"rotate(22deg)"}}/></div>
  </section>
  <section className="section" id="services"><div className="container">
   <div className="eyebrow">{ar?"ماذا نقدم":"What we do"}</div><h2 style={{maxWidth:700,marginTop:16}}>{ar?"حلول رقمية تدفع أعمالك إلى الأمام.":"Digital solutions for the next stage of your business."}</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18,marginTop:42}}>
    {(services.length?services:defaults).map((s:any,i:number)=><div className="card" key={s.id||i} style={{padding:27}}><div style={{color:"#1746C8",fontWeight:800,fontSize:13,marginBottom:30}}>0{i+1} / SERVICE</div><h3 style={{fontSize:22}}>{ar?(s.title_ar||s.title):s.title}</h3><p className="muted" style={{fontSize:14,marginBottom:0}}>{ar?(s.description_ar||s.description):s.description}</p></div>)}
   </div>
  </div></section>
  <section className="section" id="work" style={{background:"#f7f9fc"}}><div className="container">
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:20,flexWrap:"wrap"}}><div><div className="eyebrow">{ar?"أعمال مختارة":"Selected work"}</div><h2 style={{marginTop:14,marginBottom:0}}>{ar?"أفكار تحولت إلى واقع.":"Ideas made real."}</h2></div><p className="muted" style={{maxWidth:350,marginBottom:4}}>{ar?"مجموعة من التجارب والمنصات الرقمية التي نفذناها.":"A selection of digital experiences, products and platforms."}</p></div>
   {projects.length?<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,460px),1fr))",gap:22,marginTop:36}}>{projects.map(p=><div className="card" key={p.id}>
    <a href={`/work/${p.slug}`} style={{display:"block"}}>
     <div style={{height:170,background:"#f3f6fc",overflow:"hidden",display:"grid",placeItems:"center",padding:10}}>{p.cover_url?<img src={p.cover_url} alt={p.title} style={{width:"100%",height:"100%",objectFit:"contain"}}/>:<div style={{height:"100%",display:"grid",placeItems:"center",fontSize:28,fontWeight:900,color:"#1746C8"}}>NOVEX / {p.category}</div>}</div>
     <div style={{padding:16}}><div className="eyebrow">{ar?(p.category_ar||p.category):p.category}</div><h3 style={{fontSize:19,margin:"7px 0"}}>{ar?(p.title_ar||p.title):p.title}</h3><p className="muted" style={{fontSize:13,margin:0}}>{ar?(p.summary_ar||p.summary):p.summary}</p></div>
    </a>
    {p.cover_url&&<button type="button" onClick={()=>setPreviewImage(p.cover_url)} style={{margin:"0 16px 15px",padding:"7px 12px",border:"1px solid #d8e2f2",borderRadius:9,background:"#fff",color:"#1746C8",fontWeight:700,cursor:"zoom-in"}}>{ar?"عرض الصورة مكبّرة ↗":"Open image ↗"}</button>}
   </div>)}</div>:<div className="card" style={{padding:42,marginTop:38}}><h3>{ar?"معرض أعمالنا قيد التجهيز.":"Our portfolio is taking shape."}</h3><p className="muted">{ar?"ستظهر المشاريع الجديدة هنا.":"New projects will appear here as they are published."}</p></div>}
  </div></section>
  <section className="section" id="about"><div className="container" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:60,alignItems:"center"}}>
   <div><div className="eyebrow">{ar?"لماذا NOVEX":"Why NOVEX"}</div><h2 style={{marginTop:15}}>{ar?(settings.about_title_ar||"نبني بهدف. ونصمم لنصنع فرقاً."):(settings.about_title||"Built with purpose. Designed to make an impact.")}</h2></div>
   <p className="muted" style={{fontSize:17}}>{ar?(settings.about_text_ar||"نجمع بين الاستراتيجية والتصميم والتقنية لصناعة تجارب رقمية واضحة ومفيدة ولا تُنسى."):(settings.about_text||"We bring strategy, design and technology together to create digital experiences that are clear, useful and memorable. From a first idea to a complete digital product, we focus on the details that move your business forward.")}</p>
  </div></section>
  <section className="section" id="contact" style={{background:"#f5f8ff"}}><div className="container" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:55}}>
   <div><div className="eyebrow">{ar?"لنتحدث":"Let's talk"}</div><h2 style={{marginTop:15}}>{ar?"هل لديك مشروع في ذهنك؟":"Have a project in mind?"}</h2><p className="muted">{ar?"أخبرنا قليلاً عما تريد تنفيذه وسنعود إليك قريباً.":"Tell us a little about what you are building. We will get back to you."}</p>
    {settings.contact_email&&<p><b>Email:</b> <a style={{color:"#1746C8"}} href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a></p>}
    {settings.whatsapp&&<p><a className="btn" href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g,"")}`} target="_blank">{ar?"تواصل عبر واتساب":"Chat on WhatsApp"} ↗</a></p>}
    <div style={{display:"flex",gap:16,flexWrap:"wrap",fontSize:13,fontWeight:700,color:"#1746C8"}}>{settings.instagram&&<a href={settings.instagram} target="_blank">Instagram ↗</a>}{settings.linkedin&&<a href={settings.linkedin} target="_blank">LinkedIn ↗</a>}{settings.facebook&&<a href={settings.facebook} target="_blank">Facebook ↗</a>}</div>
   </div><ContactForm/>
  </div></section>
  {previewImage&&<div role="dialog" aria-modal="true" onClick={()=>setPreviewImage(null)} style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(10,20,40,.9)",display:"grid",placeItems:"center",padding:24,cursor:"zoom-out"}}><button type="button" aria-label="Close image" onClick={()=>setPreviewImage(null)} style={{position:"absolute",top:20,right:24,border:0,borderRadius:999,width:42,height:42,fontSize:26,background:"#fff",color:"#142B52",cursor:"pointer"}}>×</button><img src={previewImage} alt="Project preview" onClick={e=>e.stopPropagation()} style={{maxWidth:"min(1100px,95vw)",maxHeight:"88vh",width:"auto",height:"auto",objectFit:"contain",borderRadius:12}}/></div>}
 </main>
}

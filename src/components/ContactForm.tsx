"use client";
import {useState} from "react";
import {supabase} from "@/lib/supabase";
import {useLanguage} from "./LanguageProvider";
export default function ContactForm(){
 const [busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState("");
 const {lang}=useLanguage(),ar=lang==="ar";
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError("");const f=new FormData(e.currentTarget);
  const payload={name:String(f.get("name")),email:String(f.get("email")),company:String(f.get("company")||""),service:String(f.get("service")||""),budget:String(f.get("budget")||""),message:String(f.get("message")),status:"new"};
  const {error}=await supabase.from("inquiries").insert(payload);setBusy(false);
  if(error){setError(ar?"تعذر إرسال الطلب. حاول مجدداً أو تواصل معنا مباشرة.":"Could not send your request. Please try again or contact us directly.");return;}
  setDone(true);
 }
 if(done)return <div className="card" style={{padding:30}}><h3>{ar?"شكراً لك!":"Thank you!"}</h3><p className="muted">{ar?"تم استلام طلبك وسنتواصل معك قريباً.":"Your project inquiry has been received."}</p></div>;
 return <form onSubmit={submit} className="card" style={{padding:28,display:"grid",gap:15}}>
  <div className="grid-2"><div className="field"><label>{ar?"الاسم *":"Name *"}</label><input name="name" required placeholder={ar?"اسمك":"Your name"}/></div><div className="field"><label>{ar?"البريد الإلكتروني *":"Email *"}</label><input name="email" type="email" required placeholder="you@example.com"/></div></div>
  <div className="field"><label>{ar?"الشركة":"Company"}</label><input name="company" placeholder={ar?"اسم الشركة (اختياري)":"Company name (optional)"}/></div>
  <div className="grid-2"><div className="field"><label>{ar?"الخدمة المطلوبة":"Service"}</label><select name="service"><option value="">{ar?"اختر الخدمة":"Select a service"}</option><option>Website</option><option>E-commerce</option><option>Web application</option><option>UI/UX design</option><option>Other</option></select></div><div className="field"><label>{ar?"الميزانية المتوقعة":"Estimated budget"}</label><select name="budget"><option value="">{ar?"اختر الميزانية":"Select budget"}</option><option>Under $500</option><option>$500–$1,500</option><option>$1,500–$5,000</option><option>$5,000+</option><option>Not sure yet</option></select></div></div>
  <div className="field"><label>{ar?"أخبرنا عن مشروعك *":"Tell us about your project *"}</label><textarea name="message" rows={5} required placeholder={ar?"ما الذي ترغب ببنائه؟":"What would you like to build?"}/></div>
  {error&&<p style={{color:"#b42318",fontSize:13}}>{error}</p>}
  <button className="btn" disabled={busy}>{busy?(ar?"جارٍ الإرسال…":"Sending…"):(ar?"إرسال طلب المشروع ↗":"Send project inquiry ↗")}</button>
 </form>
}

"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";
import type {Project,Service,Inquiry} from "@/lib/types";
type Tab="projects"|"services"|"inquiries"|"settings";
const emptyProject={title:"",title_ar:"",slug:"",category:"Website",category_ar:"موقع إلكتروني",summary:"",summary_ar:"",description:"",description_ar:"",cover_url:"",gallery:[] as string[],featured:false,published:true};
const emptyService={title:"",title_ar:"",slug:"",description:"",description_ar:"",icon:"globe",published:true,sort_order:0};
const settingLabels:Record<string,string>={hero_title:"Hero title (EN)",hero_title_ar:"Hero title (AR)",hero_subtitle:"Hero subtitle (EN)",hero_subtitle_ar:"Hero subtitle (AR)",about_title:"About heading (EN)",about_title_ar:"About heading (AR)",about_text:"About text (EN)",about_text_ar:"About text (AR)",contact_email:"Contact email",whatsapp:"WhatsApp number (international format)",instagram:"Instagram URL",linkedin:"LinkedIn URL",facebook:"Facebook URL"};
export default function AdminPanel({email,onLogout}:{email:string;onLogout:()=>void}){
 const [tab,setTab]=useState<Tab>("projects"),[projects,setProjects]=useState<Project[]>([]),[services,setServices]=useState<Service[]>([]),[inquiries,setInquiries]=useState<Inquiry[]>([]),[settings,setSettings]=useState<Record<string,string>>({}),[show,setShow]=useState(false),[editing,setEditing]=useState<any>(null),[busy,setBusy]=useState(false),[uploading,setUploading]=useState(false),[notice,setNotice]=useState("");
 const [pf,setPf]=useState<any>(emptyProject),[sf,setSf]=useState<any>(emptyService);
 async function load(){
  const [p,s,i,c]=await Promise.all([
   supabase.from("projects").select("*").order("created_at",{ascending:false}),
   supabase.from("services").select("*").order("sort_order"),
   supabase.from("inquiries").select("*").order("created_at",{ascending:false}),
   supabase.from("site_settings").select("key,value")
  ]);
  if(p.error||s.error||i.error||c.error){setNotice([p.error,s.error,i.error,c.error].filter(Boolean).map(x=>x!.message).join(" · "));}
  setProjects((p.data||[]) as Project[]);setServices((s.data||[]) as Service[]);setInquiries((i.data||[]) as Inquiry[]);
  const values:Record<string,string>={};(c.data||[]).forEach((x:any)=>values[x.key]=x.value);setSettings(values);
 }
 useEffect(()=>{load()},[]);
 function projectModal(p?:Project){setEditing(p||null);setPf(p?{...p,cover_url:p.cover_url||"",gallery:p.gallery||[]}: {...emptyProject});setShow(true)}
 function serviceModal(s?:Service){setEditing(s||null);setSf(s?{...s}:{...emptyService});setShow(true)}
 async function saveProject(e:React.FormEvent){
  e.preventDefault();
  if(uploading){setNotice("Please wait until all images finish uploading.");return;}
  setBusy(true);setNotice("");
  const payload={...pf,slug:pf.slug||pf.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")||("project-"+Date.now()),cover_url:pf.cover_url?.trim()||null,gallery:Array.isArray(pf.gallery)?pf.gallery.filter(Boolean):[]};
  const r=editing?await supabase.from("projects").update(payload).eq("id",editing.id).select("*").maybeSingle():await supabase.from("projects").insert(payload).select("*").single();
  setBusy(false);
  if(r.error){setNotice("Could not save project: "+r.error.message);return;}
  if(!r.data){setNotice("No project row was updated. Check admin permissions (RLS) and try again.");return;}
  setShow(false);setNotice("Project saved. Cover: "+(r.data.cover_url?"yes":"no")+" · Gallery images: "+(r.data.gallery?.length||0));
  await load();
 }
 async function saveService(e:React.FormEvent){e.preventDefault();setBusy(true);const payload={...sf,slug:sf.slug||sf.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")||`service-${Date.now()}`};const r=editing?await supabase.from("services").update(payload).eq("id",editing.id):await supabase.from("services").insert(payload);setBusy(false);if(r.error){setNotice(r.error.message);return;}setShow(false);setNotice("Service saved.");load()}
 async function remove(table:"projects"|"services",id:string){if(!confirm("Delete this item?"))return;const {error}=await supabase.from(table).delete().eq("id",id);setNotice(error?.message||"Deleted.");load()}
 async function changeStatus(id:string,status:Inquiry["status"]){const {error}=await supabase.from("inquiries").update({status}).eq("id",id);if(error)setNotice(error.message);load()}
 async function saveSettings(e:React.FormEvent){e.preventDefault();setBusy(true);const rows=Object.entries(settings).map(([key,value])=>({key,value}));const {error}=await supabase.from("site_settings").upsert(rows,{onConflict:"key"});setBusy(false);setNotice(error?.message||"Website settings saved.");}
 async function upload(file:File,kind:"cover"|"gallery"){
  if(!file.type.startsWith("image/")){setNotice("Please choose an image file.");return;}
  if(file.size>10*1024*1024){setNotice("Image is larger than 10 MB. Please compress it and try again.");return;}
  setUploading(true);setNotice("Uploading "+file.name+"…");
  try{
   const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
   const path=Date.now()+"-"+Math.random().toString(36).slice(2)+"."+ext;
   const {data:stored,error}=await supabase.storage.from("portfolio").upload(path,file,{upsert:false,contentType:file.type});
   if(error)throw error;
   const url=supabase.storage.from("portfolio").getPublicUrl(stored.path).data.publicUrl;
   if(!url)throw new Error("Supabase did not return a public image URL.");
   if(kind==="cover")setPf((v:any)=>({...v,cover_url:url}));else setPf((v:any)=>({...v,gallery:[...(v.gallery||[]),url]}));
   setNotice("Uploaded: "+file.name+". Click Save changes to attach it to the project.");
  }catch(err:any){setNotice("Upload failed ("+file.name+"): "+(err?.message||"Unknown storage error"));}
  finally{setUploading(false);}
 }
 async function uploadGallery(files:FileList|null){
  if(!files?.length)return;
  setUploading(true);const selected=Array.from(files);const urls:string[]=[];
  for(const file of selected){
   if(!file.type.startsWith("image/")){setNotice("Skipped "+file.name+": not an image.");continue;}
   if(file.size>10*1024*1024){setNotice("Skipped "+file.name+": larger than 10 MB.");continue;}
   try{
    const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
    const path=Date.now()+"-"+Math.random().toString(36).slice(2)+"."+ext;
    const {data:stored,error}=await supabase.storage.from("portfolio").upload(path,file,{upsert:false,contentType:file.type});
    if(error)throw error;
    urls.push(supabase.storage.from("portfolio").getPublicUrl(stored.path).data.publicUrl);
   }catch(err:any){setNotice("Upload failed ("+file.name+"): "+(err?.message||"Storage error"));}
  }
  if(urls.length)setPf((v:any)=>({...v,gallery:[...(v.gallery||[]),...urls]}));
  setNotice(urls.length?"Uploaded "+urls.length+" gallery image(s). Click Save changes to save them to the project.":"No gallery images were uploaded.");
  setUploading(false);
 }
 const input=(label:string,value:string,onChange:(v:string)=>void,placeholder="")=><div className="field"><label>{label}</label><input value={value||""} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></div>;
 return <main className="admin-shell">
  <header className="admin-top"><div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:15}}><a href="/" style={{fontSize:23,fontWeight:900,color:"#1746C8"}}>NOVEX <span style={{fontSize:11,color:"#142B52"}}>ADMIN</span></a><div style={{display:"flex",gap:14,alignItems:"center",fontSize:13}}><span>{email}</span><button className="btn btn-outline" onClick={onLogout} style={{padding:"9px 14px"}}>Log out</button></div></div></header>
  <div className="admin-content"><div className="eyebrow">Workspace</div><h2 style={{fontSize:38,marginTop:10}}>Dashboard</h2><p className="muted">Manage every key part of your NOVEX website.</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginTop:24}}>
    {[["Projects",projects.length],["Services",services.length],["New inquiries",inquiries.filter(i=>i.status==="new").length],["Total inquiries",inquiries.length]].map(([k,v])=><div className="card" key={String(k)} style={{padding:18}}><div className="muted" style={{fontSize:12}}>{k}</div><div style={{fontSize:30,fontWeight:800,color:"#1746C8"}}>{v}</div></div>)}
   </div>
   <div className="admin-tabs">{(["projects","services","inquiries","settings"] as Tab[]).map(t=><button key={t} className={`admin-tab ${tab===t?"active":""}`} onClick={()=>{setTab(t);setShow(false)}}>{t[0].toUpperCase()+t.slice(1)}</button>)}</div>
   {notice&&<p className="notice" style={{marginBottom:16}}>{notice}</p>}
   {tab==="projects"&&<><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:16}}><h3>Portfolio projects</h3><button className="btn" onClick={()=>projectModal()}>+ Add project</button></div><div style={{display:"grid",gap:10}}>{projects.map(p=><div className="admin-row" key={p.id}><div style={{display:"flex",alignItems:"center",gap:13}}>{p.cover_url&&<img src={p.cover_url} style={{width:58,height:48,objectFit:"cover",borderRadius:8}}/>}<div><b>{p.title}</b><div className="muted" style={{fontSize:12,marginTop:4}}>{p.category} · {p.published?"Published":"Draft"} · /work/{p.slug}</div></div></div><div style={{display:"flex",gap:8}}><button className="btn btn-outline" onClick={()=>projectModal(p)} style={{padding:"8px 13px"}}>Edit</button><button className="btn btn-outline" onClick={()=>remove("projects",p.id)} style={{padding:"8px 13px",color:"#b42318"}}>Delete</button></div></div>)}{!projects.length&&<p className="muted">No projects yet. Add your first portfolio item.</p>}</div></>}
   {tab==="services"&&<><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:16}}><h3>Services</h3><button className="btn" onClick={()=>serviceModal()}>+ Add service</button></div><div style={{display:"grid",gap:10}}>{services.map(s=><div className="admin-row" key={s.id}><div><b>{s.title}</b><div className="muted" style={{fontSize:12}}>{s.title_ar} · {s.published?"Published":"Hidden"}</div></div><div style={{display:"flex",gap:8}}><button className="btn btn-outline" onClick={()=>serviceModal(s)} style={{padding:"8px 13px"}}>Edit</button><button className="btn btn-outline" onClick={()=>remove("services",s.id)} style={{padding:"8px 13px",color:"#b42318"}}>Delete</button></div></div>)}{!services.length&&<p className="muted">No services yet. The public website displays default services until you add yours.</p>}</div></>}
   {tab==="inquiries"&&<div className="card" style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13,minWidth:750}}><thead><tr>{["Client","Service / Budget","Message","Status","Received"].map(x=><th key={x} style={{textAlign:"left",padding:14,borderBottom:"1px solid #e7ecf3"}}>{x}</th>)}</tr></thead><tbody>{inquiries.map(i=><tr key={i.id}><td style={{padding:14,borderBottom:"1px solid #edf0f5"}}><b>{i.name}</b><br/><a href={`mailto:${i.email}`} style={{color:"#1746C8"}}>{i.email}</a><br/>{i.company}</td><td style={{padding:14,borderBottom:"1px solid #edf0f5"}}>{i.service||"—"}<br/>{i.budget||"—"}</td><td style={{padding:14,borderBottom:"1px solid #edf0f5",maxWidth:280,whiteSpace:"pre-wrap"}}>{i.message}</td><td style={{padding:14,borderBottom:"1px solid #edf0f5"}}><select value={i.status} onChange={e=>changeStatus(i.id,e.target.value as Inquiry["status"])}>{["new","contacted","in_progress","closed"].map(s=><option key={s} value={s}>{s.replace("_"," ")}</option>)}</select></td><td style={{padding:14,borderBottom:"1px solid #edf0f5"}}>{new Date(i.created_at).toLocaleDateString()}</td></tr>)}</tbody></table>{!inquiries.length&&<p className="muted" style={{padding:20}}>No inquiries received yet.</p>}</div>}
   {tab==="settings"&&<form onSubmit={saveSettings} className="card" style={{padding:24,display:"grid",gap:16}}><div><h3>Website content & contact details</h3><p className="muted" style={{fontSize:13}}>Edit the homepage text and public contact links.</p></div><div className="grid-2">{Object.entries(settingLabels).map(([key,label])=><div key={key} className="field"><label>{label}</label>{key.includes("text")||key.includes("subtitle")||key.includes("title")?<textarea rows={key.includes("text")?4:2} value={settings[key]||""} onChange={e=>setSettings(v=>({...v,[key]:e.target.value}))}/>:<input value={settings[key]||""} onChange={e=>setSettings(v=>({...v,[key]:e.target.value}))} placeholder={key==="whatsapp"?"e.g. 9639XXXXXXXX":""}/>}</div>)}</div><button className="btn" disabled={busy}>{busy?"Saving…":"Save website settings"}</button></form>}
  </div>
  {show&&<div style={{position:"fixed",inset:0,background:"#0b183b88",zIndex:50,display:"grid",placeItems:"center",padding:14,overflowY:"auto"}}><form onSubmit={tab==="projects"?saveProject:saveService} className="card" style={{width:"min(760px,100%)",padding:25,display:"grid",gap:13,maxHeight:"94vh",overflowY:"auto"}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>{editing?"Edit":"Add"} {tab==="projects"?"project":"service"}</h3><button type="button" onClick={()=>setShow(false)}>✕</button></div>
   {tab==="projects"?<>
    <div className="grid-2">{input("Title (EN)",pf.title,v=>setPf((x:any)=>({...x,title:v})))}{input("العنوان (AR)",pf.title_ar,v=>setPf((x:any)=>({...x,title_ar:v})))}</div>
    <div className="grid-2">{input("Slug",pf.slug,v=>setPf((x:any)=>({...x,slug:v})))}<div className="field"><label>Category</label><select value={pf.category} onChange={e=>setPf((x:any)=>({...x,category:e.target.value}))}>{["Website","E-commerce","Web Application","UI/UX","Healthcare","Restaurant","Real Estate","Other"].map(x=><option key={x}>{x}</option>)}</select></div></div>
    <div className="grid-2">{input("Category (AR)",pf.category_ar,v=>setPf((x:any)=>({...x,category_ar:v}))) }{input("Summary (EN)",pf.summary,v=>setPf((x:any)=>({...x,summary:v})))}</div>
    {input("الملخص (AR)",pf.summary_ar,v=>setPf((x:any)=>({...x,summary_ar:v})))}
    <div className="grid-2"><div className="field"><label>Description (EN)</label><textarea rows={4} value={pf.description} onChange={e=>setPf((x:any)=>({...x,description:e.target.value}))}/></div><div className="field"><label>الوصف (AR)</label><textarea rows={4} value={pf.description_ar} onChange={e=>setPf((x:any)=>({...x,description_ar:e.target.value}))}/></div></div>
    <div className="field"><label>Cover image URL</label><input value={pf.cover_url} onChange={e=>setPf((x:any)=>({...x,cover_url:e.target.value}))} placeholder="https://..."/></div>
    <div className="field"><label>Or upload cover image</label><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading||busy} onChange={e=>{const file=e.target.files?.[0];if(file)upload(file,"cover");e.currentTarget.value="";}}/></div>
    {pf.cover_url&&<img src={pf.cover_url} alt="Cover preview" style={{width:130,height:90,objectFit:"cover",borderRadius:10}}/>}
    <div className="field"><label>Project gallery images</label><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple disabled={uploading||busy} onChange={e=>{uploadGallery(e.target.files);e.currentTarget.value="";}}/><div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{pf.gallery.map((u:string,i:number)=><div key={i} style={{position:"relative"}}><img src={u} style={{width:85,height:65,objectFit:"cover",borderRadius:8}}/><button type="button" onClick={()=>setPf((x:any)=>({...x,gallery:x.gallery.filter((_:string,j:number)=>j!==i)}))} style={{position:"absolute",top:2,right:2}}>×</button></div>)}</div></div>
    <label style={{display:"flex",gap:8,alignItems:"center"}}><input type="checkbox" checked={pf.featured} onChange={e=>setPf((x:any)=>({...x,featured:e.target.checked}))} style={{width:16}}/> Featured project</label>
    <label style={{display:"flex",gap:8,alignItems:"center"}}><input type="checkbox" checked={pf.published} onChange={e=>setPf((x:any)=>({...x,published:e.target.checked}))} style={{width:16}}/> Publish on website</label>
   </>:<>
    <div className="grid-2">{input("Service title (EN)",sf.title,v=>setSf((x:any)=>({...x,title:v})))}{input("اسم الخدمة (AR)",sf.title_ar,v=>setSf((x:any)=>({...x,title_ar:v})))}</div>
    {input("Slug",sf.slug,v=>setSf((x:any)=>({...x,slug:v})))}
    <div className="grid-2"><div className="field"><label>Description (EN)</label><textarea rows={4} value={sf.description} onChange={e=>setSf((x:any)=>({...x,description:e.target.value}))}/></div><div className="field"><label>الوصف (AR)</label><textarea rows={4} value={sf.description_ar} onChange={e=>setSf((x:any)=>({...x,description_ar:e.target.value}))}/></div></div>
    <div className="grid-2">{input("Icon name",sf.icon,v=>setSf((x:any)=>({...x,icon:v})))}{input("Sort order",String(sf.sort_order),v=>setSf((x:any)=>({...x,sort_order:Number(v)||0})))}</div>
    <label style={{display:"flex",gap:8,alignItems:"center"}}><input type="checkbox" checked={sf.published} onChange={e=>setSf((x:any)=>({...x,published:e.target.checked}))} style={{width:16}}/> Publish on website</label>
   </>}
   <button className="btn" disabled={busy||uploading}>{uploading?"Uploading images…":busy?"Saving…":"Save changes"}</button>
  </form></div>}
 </main>
}

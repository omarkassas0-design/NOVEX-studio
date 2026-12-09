"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";
import AdminPanel from "./AdminPanel";
export default function AdminLogin(){
 const [session,setSession]=useState<any>(null),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),[loading,setLoading]=useState(true);
 function acceptSession(s:any){if(s?.user?.app_metadata?.role==="admin"){setSession(s);setError("")}else{setSession(null);if(s)setError("This account does not have administrator access.")}}
 useEffect(()=>{
  supabase.auth.getSession().then(({data})=>{acceptSession(data.session);setLoading(false)});
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>acceptSession(s));
  return()=>subscription.unsubscribe();
 },[]);
 async function login(e:React.FormEvent){e.preventDefault();setError("");const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)setError("Invalid login credentials.");else if(data.session?.user?.app_metadata?.role!=="admin"){await supabase.auth.signOut();setError("This account does not have administrator access.");}else setSession(data.session)}
 if(loading)return <div className="container section">Loading…</div>;
 if(session)return <AdminPanel email={session.user.email||""} onLogout={async()=>{await supabase.auth.signOut();setSession(null)}}/>;
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#f4f7fc",padding:20}}>
  <form onSubmit={login} className="card" style={{width:"min(430px,100%)",padding:35,display:"grid",gap:18}}>
   <a href="/" style={{fontSize:25,fontWeight:900,color:"#1746C8"}}>NOVEX <span style={{fontSize:11,color:"#142B52"}}>ADMIN</span></a>
   <div><h2 style={{fontSize:30,marginBottom:8}}>Welcome back.</h2><p className="muted">Sign in to manage your website.</p></div>
   <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></div>
   <div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></div>
   {error&&<p style={{color:"#b42318",fontSize:13}}>{error}</p>}
   <button className="btn">Sign in →</button><a href="/" className="muted" style={{fontSize:13}}>← Back to website</a>
  </form>
 </main>
}

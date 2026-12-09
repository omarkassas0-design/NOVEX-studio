import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {supabase} from "@/lib/supabase";
import type {Project,Service} from "@/lib/types";
import HomeContent from "@/components/HomeContent";
export const dynamic="force-dynamic";
export default async function Home(){
 let projects:Project[]=[],services:Service[]=[],settings:Record<string,string>={};
 if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){
  const [p,s,c]=await Promise.all([
   supabase.from("projects").select("*").eq("published",true).order("created_at",{ascending:false}).limit(9),
   supabase.from("services").select("*").eq("published",true).order("sort_order"),
   supabase.from("site_settings").select("key,value")
  ]);
  projects=(p.data||[]) as Project[];services=(s.data||[]) as Service[];
  for(const item of c.data||[])settings[item.key]=item.value;
 }
 return <><Header/><HomeContent projects={projects} services={services} settings={settings}/><Footer/></>;
}

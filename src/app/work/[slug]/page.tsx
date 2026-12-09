import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetails from "@/components/ProjectDetails";
import {supabase} from "@/lib/supabase";
import {notFound} from "next/navigation";
export const dynamic="force-dynamic";
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)notFound();
 const {data:p}=await supabase.from("projects").select("*").eq("slug",slug).eq("published",true).single();
 if(!p)notFound();
 return <><Header/><ProjectDetails project={p}/><Footer/></>;
}

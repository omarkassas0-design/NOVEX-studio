import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

type Project = { slug:string; title:string; category:string|null; description:string|null; cover_image:string|null; live_url:string|null; content:string|null };
async function getProject(slug:string):Promise<Project|null>{
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key)return null;
  const endpoint=new URL("/rest/v1/projects",url);
  endpoint.searchParams.set("select","slug,title,category,description,cover_image,live_url,content");
  endpoint.searchParams.set("slug",`eq.${slug}`);endpoint.searchParams.set("published","eq.true");endpoint.searchParams.set("limit","1");
  try{const response=await fetch(endpoint,{headers:{apikey:key,Authorization:`Bearer ${key}`},next:{revalidate:60}});if(!response.ok)return null;const rows=(await response.json()) as Project[];return rows[0]??null;}catch{return null;}
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const project=await getProject(slug);return{title:project?`${project.title} — NOVEX Studio`:"Project — NOVEX Studio",description:project?.description??"Selected work by NOVEX Studio."};}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const project=await getProject(slug);if(!project)notFound();return <main className="project-page"><header className="project-page-header"><Link href="/" className="brand"><img src="/novex-approved-logo.jpg" alt="NOVEX Studio"/></Link><Link href="/#work" className="project-back"><ArrowLeft size={16}/> Back to selected work</Link></header><section className="project-page-main"><span className="section-tag">{project.category||"SELECTED PROJECT"}</span><h1>{project.title}</h1>{project.description&&<p className="project-lead">{project.description}</p>}{project.cover_image&&<img className="project-cover" src={project.cover_image} alt={project.title}/ >}{project.content&&<article className="project-content">{project.content}</article>}{project.live_url&&<a className="under-link" href={project.live_url} target="_blank" rel="noopener noreferrer">Visit live project <ArrowUpRight size={17}/></a>}<Link className="under-link" href="/#contact">Have a project in mind? <ArrowUpRight size={17}/></Link></section><footer className="project-page-footer">© {new Date().getFullYear()} NOVEX STUDIO</footer></main>;}

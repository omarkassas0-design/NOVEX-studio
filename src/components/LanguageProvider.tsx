"use client";
import {createContext,useContext,useEffect,useState} from "react";
type Lang="en"|"ar";
const Ctx=createContext<{lang:Lang;setLang:(v:Lang)=>void}>({lang:"en",setLang:()=>{}});
export function LanguageProvider({children}:{children:React.ReactNode}){
 const [lang,setLangState]=useState<Lang>("en");
 useEffect(()=>{const saved=localStorage.getItem("novex-language") as Lang|null;if(saved==="ar"||saved==="en")setLangState(saved)},[]);
 function setLang(v:Lang){setLangState(v);localStorage.setItem("novex-language",v);document.documentElement.lang=v;document.documentElement.dir=v==="ar"?"rtl":"ltr";document.body.dir=v==="ar"?"rtl":"ltr"}
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.dir=lang==="ar"?"rtl":"ltr"},[lang]);
 return <Ctx.Provider value={{lang,setLang}}>{children}</Ctx.Provider>
}
export const useLanguage=()=>useContext(Ctx);

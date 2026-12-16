"use client";
import {useState} from "react";
import type {Project,Service} from "@/lib/types";
import {useLanguage} from "./LanguageProvider";
import ContactForm from "./ContactForm";
import {ArrowUpRight,ArrowDownRight,ArrowRight,ArrowUpRight as Arrow,MoveUpRight,Code2,Layers3,ShoppingBag,Smartphone,Workflow,Sparkles,Globe2,Check,Plus,Minus} from "lucide-react";

export default function HomeContent({projects,services,settings}:{projects:Project[];services:Service[];settings:Record<string,string>}){
 const {lang,setLang}=useLanguage(),ar=lang==="ar";
 const [active,setActive]=useState(0);
 const copy=ar?{
  kicker:"استوديو رقمي مستقل — سوريا والعالم",
  headline:"نصنع\nالفرق الرقمي.",
  intro:"نحوّل الأفكار الطموحة إلى علامات رقمية ومنتجات وتجارب تبقى في الذاكرة. استراتيجية ذكية، تصميم جريء، وتنفيذ هندسي متقن.",
  start:"ابدأ مشروعك",work:"شاهد أعمالنا",scroll:"اكتشف NOVEX",
  selected:"مختارات من أعمالنا",workTitle:"أفكار جريئة.\nنتائج ملموسة.",workDesc:"نبني تجارب رقمية تجمع بين الجمال والوظيفة وتدفع الأعمال إلى الأمام.",
  services:"ماذا نصنع",servicesTitle:"كل ما تحتاجه\nلتكبر رقمياً.",servicesDesc:"من أول فكرة إلى إطلاق منتجك — شريك واحد يجمع الرؤية والتصميم والتقنية.",
  about:"من نحن",aboutTitle:"لسنا مجرد منفذين.\nنحن شركاء في النمو.",aboutDesc:"نؤمن أن التجربة الرقمية القوية تبدأ بفهم عميق للعمل، ثم تتحول إلى تصميم واضح، وكود نظيف، ومنتج يؤدي مهمته بكفاءة. نعمل بعقلية المنتج، لا بعقلية تسليم الملفات.",
  stack:"الأدوات التي نبني بها",stackTitle:"تقنيات حديثة.\nأساس متين.",stackDesc:"نختار أدوات موثوقة وقابلة للتوسع لنقدم منتجات سريعة، آمنة، وسهلة التطوير.",
  process:"كيف نعمل",processTitle:"من الفكرة إلى\nإطلاق يليق بك.",contact:"لنبنِ شيئاً مميزاً",contactTitle:"مشروعك القادم\nيبدأ بمحادثة.",contactDesc:"أخبرنا عن فكرتك. سنساعدك على تحويلها إلى خطة واضحة وتجربة رقمية تستحق الظهور.",
  cta:"لديك فكرة؟ دعنا نحولها إلى واقع.",talk:"تحدث معنا",more:"اكتشف التفاصيل",view:"عرض المشروع",
  steps:[["01","نفهم","نبدأ بأهدافك وجمهورك والتحدي الحقيقي."],["02","نخطط","نرسم تجربة واضحة ونحدد الأولويات."],["03","نبني","نصمم ونطور ونختبر كل تفصيلة."],["04","نطلق","نطلق بثقة ونبقى بجانبك للتطوير."]],
  serviceNames:["المواقع والمنصات الرقمية","التجارة الإلكترونية","التطبيقات والحلول المخصصة","الهوية وتجربة المستخدم"],
  serviceDesc:["مواقع سريعة ومصممة لتحويل الزوار إلى عملاء.","متاجر إلكترونية سهلة الاستخدام وجاهزة للنمو.","لوحات تحكم وأنظمة حجز ومنتجات ويب حسب احتياجك.","هوية بصرية وتجارب استخدام تجعل علامتك واضحة ومختلفة."]
 }:{
  kicker:"INDEPENDENT DIGITAL STUDIO — SYRIA & BEYOND",
  headline:"MAKE YOUR\nDIGITAL MOVE.",
  intro:"We turn ambitious ideas into distinctive brands, digital products and experiences people remember. Sharp strategy, bold design and thoughtful engineering.",
  start:"Start a project",work:"Explore our work",scroll:"SCROLL TO EXPLORE",
  selected:"A selection of what we do",workTitle:"BOLD IDEAS.\nBUILT TO MATTER.",workDesc:"We create digital experiences where considered design meets purposeful technology — moving businesses forward.",
  services:"What we make",servicesTitle:"Everything you need\nto move forward.",servicesDesc:"From the first spark to a product launch — one partner bringing vision, design and technology together.",
  about:"The NOVEX mindset",aboutTitle:"More than a studio.\nA partner in progress.",aboutDesc:"Great digital work starts with understanding the business behind it. We combine product thinking, clear design and reliable engineering to build experiences that look exceptional and work beautifully.",
  stack:"Our digital toolkit",stackTitle:"Modern tools.\nBuilt on solid ground.",stackDesc:"We use proven, scalable technologies to create fast, secure and maintainable digital products.",
  process:"Our approach",processTitle:"A clear path from\nidea to impact.",contact:"Let's make it happen",contactTitle:"Your next big thing\nstarts with a hello.",contactDesc:"Tell us what you're imagining. We'll help shape it into a clear plan and a digital experience worth noticing.",
  cta:"Have an idea? Let's make it real.",talk:"Let's talk",more:"Discover more",view:"View project",
  steps:[["01","Discover","We learn your goals, audience and the real challenge."],["02","Define","We shape the experience and set clear priorities."],["03","Build","We design, develop and test every detail."],["04","Launch","We launch with confidence and keep improving."]],
  serviceNames:["Websites & Platforms","E-commerce Experiences","Custom Digital Products","Brand & Experience Design"],
  serviceDesc:["Fast, thoughtful websites designed to turn visits into action.","Commerce experiences that make buying feel effortless.","Dashboards, booking systems and custom web applications.","Distinctive visual identities and intuitive user experiences."]
 };
 const cards=[
  {icon:Globe2,n:copy.serviceNames[0],d:copy.serviceDesc[0],num:"01"},
  {icon:ShoppingBag,n:copy.serviceNames[1],d:copy.serviceDesc[1],num:"02"},
  {icon:Workflow,n:copy.serviceNames[2],d:copy.serviceDesc[2],num:"03"},
  {icon:Layers3,n:copy.serviceNames[3],d:copy.serviceDesc[3],num:"04"}
 ];
 const stack=[["NEXT.JS","Frontend"],["REACT","Interface"],["TYPESCRIPT","Engineering"],["TAILWIND CSS","Design system"],["SUPABASE","Backend"],["POSTGRESQL","Database"],["CLOUDFLARE","Infrastructure"],["WRANGLER","Deployment"],["GITHUB","Workflow"],["FIGMA","Product design"],["21ST.DEV","UI building"],["ASTRYX","Creative tooling"]];
 const shown=services.length?services:cards;
 return <main className={ar?"site ar":"site"}>
  <section className="hero-v2" id="top">
   <nav className="nav-v2"><a className="nav-brand" href="#top">NOVEX<span>®</span></a><div className="nav-links"><a href="#services">SERVICES</a><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#contact">CONTACT ↗</a></div><button className="lang-toggle" onClick={()=>setLang(ar?"en":"ar")}>{ar?"EN":"عربي"}</button></nav><div className="hero-noise"/><div className="hero-grid"/>
   <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
   <div className="hero-inner">
    <div className="hero-copy">
     <div className="eyebrow-light"><span className="live-dot"/>{copy.kicker}</div>
     <h1>{copy.headline.split("\n").map((line,i)=><span key={i} className={i===1?"outline-line":""}>{line}<br/></span>)}</h1>
     <p className="hero-intro">{copy.intro}</p>
     <div className="hero-actions"><a className="button-light" href="#contact">{copy.start}<ArrowUpRight size={17}/></a><a className="text-link-light" href="#work">{copy.work}<ArrowDownRight size={16}/></a></div>
    </div>
    <div className="hero-art" aria-hidden="true">
     <div className="art-ring ring-a"/><div className="art-ring ring-b"/>
     <div className="art-card card-back"><span>NX / 01</span><div className="mini-bars"><i/><i/><i/><i/></div></div>
     <div className="art-card card-front"><div className="art-top"><span>NOVEX®</span><span>STUDIO / 2026</span></div><div className="art-symbol">N<span>.</span></div><div className="art-bottom"><span>IDEAS INTO<br/>EXPERIENCES</span><MoveUpRight size={28}/></div></div>
     <div className="art-sticker"><Sparkles size={17}/><span>DESIGN<br/>FORWARD</span></div>
     <div className="art-caption">STRATEGY / DESIGN / ENGINEERING</div>
    </div>
   </div>
   <div className="hero-foot"><span>{copy.scroll}</span><span>35° 55' N — 36° 38' E</span><span>SCROLL ↓</span></div>
  </section>
  <section className="intro-strip"><div className="container-v2 strip-inner"><span>01 / NOVEX STUDIO</span><p>{copy.cta}</p><a href="#contact"><ArrowUpRight/></a></div></section>
  <section className="section-v2 work-section" id="work"><div className="container-v2">
   <div className="section-head"><div><span className="eyebrow">{copy.selected}</span><h2>{copy.workTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2></div><p>{copy.workDesc}</p></div>
   {projects.length?<div className="work-grid">{projects.slice(0,6).map((p,i)=><a href={`/work/${p.slug}`} className={`work-card work-${i%2}`} key={p.id}><div className="work-image">{p.cover_url?<img src={p.cover_url} alt={p.title}/>:<div className="project-placeholder"><span>NOVEX / PROJECT {String(i+1).padStart(2,"0")}</span><b>{p.title}</b><i>{p.category}</i></div>}<span className="work-open"><ArrowUpRight/></span></div><div className="work-meta"><div><span>{p.category}</span><h3>{ar?(p.title_ar||p.title):p.title}</h3></div><ArrowUpRight size={20}/></div></a>)}</div>:<div className="portfolio-empty"><span>PORTFOLIO / 2026</span><h3>{ar?"نعمل على مشاريع تستحق أن تُعرض هنا.":"We’re creating work worth showing here."}</h3><p>{ar?"كن أحد المشاريع القادمة في معرضنا.":"Make your project one of the next stories in our portfolio."}</p><a href="#contact">{copy.start}<ArrowUpRight size={16}/></a></div>}
  </div></section>
  <section className="section-v2 services-section" id="services"><div className="container-v2"><div className="section-head"><div><span className="eyebrow">{copy.services}</span><h2>{copy.servicesTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2></div><p>{copy.servicesDesc}</p></div>
   <div className="service-list">{cards.map((s,i)=>{const Icon=s.icon;const actual=services[i];return <div className="service-row" key={i}><span className="service-num">{s.num}</span><div className="service-icon"><Icon size={24}/></div><div className="service-text"><h3>{actual?(ar?(actual.title_ar||actual.title):actual.title):s.n}</h3><p>{actual?(ar?(actual.description_ar||actual.description):actual.description):s.d}</p></div><ArrowUpRight className="service-arrow"/></div>})}</div>
  </div></section>
  <section className="manifesto-section" id="about"><div className="manifesto-glow"/><div className="container-v2 manifesto-grid"><div><span className="eyebrow eyebrow-light">{copy.about}</span><h2>{copy.aboutTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2></div><div className="manifesto-right"><div className="manifesto-mark">N<span>×</span></div><p>{settings.about_text?(ar?(settings.about_text_ar||settings.about_text):(settings.about_text)):copy.aboutDesc}</p><a className="text-link-light" href="#contact">{copy.more}<ArrowUpRight size={17}/></a></div></div></section>
  <section className="section-v2 stack-section"><div className="container-v2"><div className="section-head"><div><span className="eyebrow">{copy.stack}</span><h2>{copy.stackTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2></div><p>{copy.stackDesc}</p></div><div className="stack-grid">{stack.map(([name,desc],i)=><div className="stack-item" key={name}><span className="stack-index">{String(i+1).padStart(2,"0")}</span><div><b>{name}</b><small>{desc}</small></div><Check size={16}/></div>)}</div></div></section>
  <section className="process-section"><div className="container-v2"><div className="section-head"><div><span className="eyebrow">{copy.process}</span><h2>{copy.processTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2></div></div><div className="process-grid">{copy.steps.map(([n,t,d],i)=><div className={active===i?"process-card active":"process-card"} key={n} onMouseEnter={()=>setActive(i)}><span>{n}</span><h3>{t}</h3><p>{d}</p><div className="process-plus">{active===i?<Minus size={18}/>:<Plus size={18}/>}</div></div>)}</div></div></section>
  <section className="contact-v2" id="contact"><div className="container-v2 contact-grid"><div className="contact-copy"><span className="eyebrow eyebrow-light">{copy.contact}</span><h2>{copy.contactTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h2><p>{copy.contactDesc}</p><div className="contact-direct">{settings.contact_email&&<a href={`mailto:${settings.contact_email}`}>{settings.contact_email}<ArrowUpRight size={15}/></a>}{settings.whatsapp&&<a href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g,"")}`} target="_blank">WHATSAPP<ArrowUpRight size={15}/></a>}</div></div><div className="contact-form-v2"><ContactForm/></div></div></section>
  <footer className="footer-v2"><div className="container-v2 footer-top"><a className="footer-logo" href="#top">NOVEX<span>®</span></a><span>INDEPENDENT BY NATURE. DIGITAL BY DESIGN.</span><a href="#top">BACK TO TOP ↑</a></div><div className="container-v2 footer-bottom"><span>© 2026 NOVEX STUDIO. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENTION.</span></div></footer>
 </main>
}
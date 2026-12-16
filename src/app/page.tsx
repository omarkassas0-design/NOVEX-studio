"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ArrowRight, ArrowLeft, Plus, Minus, Menu, X, Globe2, Code2, Layers3, Database, Cloud, Sparkles, Github, Workflow } from "lucide-react";
import { services as defaultServices } from "@/lib/content";
import { supabase, type Project, type Service } from "@/lib/supabase";

type Language = "en" | "ar";
const copy = {
  en: {
    eyebrow:"Independent digital studio",availability:"Taking on selected projects",nav:["Work","Services","Studio","Stack","FAQ"],cta:"Start a project",
    heroA:"Digital work",heroB:"with",heroC:"a point of view.",intro:"We shape ambitious ideas into distinctive websites, digital products and business systems — with strategy, design and technology working as one.",explore:"Explore selected work",scroll:"Scroll to discover",index:"Independent studio · Working worldwide",
    workLabel:"01 / Selected work",workTitle:"Built with intent.",workText:"A growing collection of digital experiences made to solve real problems and move businesses forward.",empty:"Our next case studies are being prepared. No imaginary projects, just work worth showing.",
    servicesLabel:"02 / What we do",servicesTitle:"From first thought to final interaction.",servicesText:"A connected set of capabilities, shaped around what your business actually needs.",
    studioLabel:"03 / The studio",studioTitle:"Clarity first. Craft always.",studioText:"NOVEX is an independent digital studio for businesses ready to make their next move. We bring strategy, thoughtful design and dependable engineering together — creating digital experiences that feel considered, work beautifully and make business sense.",principles:["Think before pixels","Make every detail earn its place","Build for people, not trends"],
    stackLabel:"04 / Our technology stack",stackTitle:"The right tools. Used with purpose.",stackText:"Our stack is chosen to keep experiences fast, flexible and maintainable — from the first interface to the infrastructure behind it.",stackNote:"Technology is never the strategy. It is how we deliver it.",
    faqLabel:"05 / Good questions",faqTitle:"A few things worth knowing.",faqs:[["What kind of projects do you take on?","Websites, e-commerce experiences, custom web applications and digital business solutions."],["Can you work with businesses outside your country?","Yes. Our process is built for remote collaboration and projects across different markets."],["How does a project begin?","With a conversation about your goals, audience and constraints. We then define the scope, direction and delivery plan."],["Can you improve an existing website or platform?","Yes. We can review, redesign, optimise or extend an existing digital product."],["Will I be able to manage my website after launch?","Where the project calls for it, we build a content management area so your team can update key content without editing code."]],
    contactLabel:"06 / Start a conversation",contactTitle:"Have something in mind?",contactText:"Tell us what you want to make better. We’ll come back with the right questions and a clear next step.",name:"Your name",email:"Email address",company:"Company / brand",message:"Tell us about your project",send:"Send enquiry",sending:"Sending…",sent:"Thanks — your enquiry has been received.",failed:"We couldn't send that just now. Please try again.",config:"The contact form needs its Supabase connection configured.",
    footer:"Independent by design.",back:"Back to top",servicesFallback:["Website Design & Development","E-commerce Experiences","UI/UX Design","Web Applications","Business Solutions"]
  },
  ar: {
    eyebrow:"استوديو رقمي مستقل",availability:"نستقبل مشاريع مختارة",nav:["أعمالنا","خدماتنا","الاستوديو","التقنيات","الأسئلة"],cta:"ابدأ مشروعك",
    heroA:"نصنع تجارب",heroB:"رقمية",heroC:"لها أثرها.",intro:"نحوّل الأفكار الطموحة إلى مواقع ومنتجات رقمية وأنظمة أعمال مميزة، من خلال استراتيجية وتصميم وتقنية تعمل معاً.",explore:"اكتشف أعمالنا",scroll:"اكتشف المزيد",index:"استوديو مستقل · نعمل مع العالم",
    workLabel:"01 / أعمال مختارة",workTitle:"كل تفصيل له هدف.",workText:"مجموعة متنامية من التجارب الرقمية المصممة لحل مشكلات حقيقية ودفع الأعمال إلى الأمام.",empty:"نجهّز دراسات مشاريعنا القادمة. لن نعرض مشاريع وهمية؛ سنعرض أعمالاً تستحق المشاهدة.",
    servicesLabel:"02 / خدماتنا",servicesTitle:"من أول فكرة إلى آخر تفاعل.",servicesText:"مجموعة مترابطة من القدرات، نصممها وفق احتياجات عملك الفعلية.",
    studioLabel:"03 / الاستوديو",studioTitle:"وضوح في التفكير. وإتقان في التنفيذ.",studioText:"NOVEX استوديو رقمي مستقل للشركات التي تستعد لخطوتها القادمة. نجمع الاستراتيجية والتصميم المدروس والهندسة البرمجية الموثوقة لصناعة تجارب رقمية متقنة، سهلة الاستخدام، وتحقق قيمة حقيقية للأعمال.",principles:["نفكر قبل أن نبدأ التصميم","كل تفصيل يجب أن يؤدي غرضاً","نبني للناس، لا لمجرد اتباع الترند"],
    stackLabel:"04 / التقنيات التي نستخدمها",stackTitle:"أدوات مناسبة. واستخدام مدروس.",stackText:"نختار تقنياتنا لنقدم تجارب سريعة ومرنة وسهلة التطوير والصيانة، من الواجهة التي يراها المستخدم إلى البنية التي تعمل خلفها.",stackNote:"التقنية ليست الاستراتيجية؛ بل وسيلتنا لتنفيذها.",
    faqLabel:"05 / أسئلة مهمة",faqTitle:"أمور من المفيد معرفتها.",faqs:[["ما نوع المشاريع التي تعملون عليها؟","المواقع الإلكترونية والمتاجر الرقمية وتطبيقات الويب المخصصة وحلول الأعمال الرقمية."],["هل تعملون مع شركات خارج بلدكم؟","نعم، نعتمد أسلوب تعاون مرناً يناسب العملاء والمشاريع في مختلف الأسواق."],["كيف يبدأ المشروع؟","بمحادثة نفهم فيها أهدافك والجمهور واحتياجاتك، ثم نحدد نطاق العمل والاتجاه وخطة التنفيذ."],["هل يمكنكم تطوير موقع أو منصة موجودة؟","بالتأكيد. يمكننا تقييم المنتج الرقمي الحالي وإعادة تصميمه أو تحسينه أو توسيع وظائفه."],["هل أستطيع إدارة الموقع بعد إطلاقه؟","عندما يحتاج المشروع لذلك، ننشئ لوحة إدارة تتيح لفريقك تحديث المحتوى الأساسي دون تعديل الكود."]],
    contactLabel:"06 / لنتحدث عن مشروعك",contactTitle:"عندك فكرة لنطورها؟",contactText:"احكيلنا شو حابب تطور أو تبني. منرجعلك بالأسئلة المناسبة والخطوة التالية بوضوح.",name:"اسمك",email:"بريدك الإلكتروني",company:"الشركة أو العلامة",message:"احكيلنا عن مشروعك",send:"إرسال الاستفسار",sending:"جارٍ الإرسال…",sent:"وصلنا استفسارك، شكراً لثقتك.",failed:"ما قدرنا نرسل الرسالة حالياً. حاول مرة ثانية.",config:"نموذج التواصل يحتاج إلى إعداد اتصال Supabase.",
    footer:"استقلالية في التفكير والتنفيذ.",back:"العودة للأعلى",servicesFallback:["تصميم وتطوير المواقع","المتاجر الإلكترونية","تصميم تجربة وواجهة المستخدم","تطبيقات الويب","حلول الأعمال الرقمية"]
  }
};
const stack = [
  {name:"Next.js",group:"Framework",desc:"The foundation for fast, structured and search-friendly web experiences.",icon:Layers3},
  {name:"React",group:"Frontend",desc:"Flexible, component-driven interfaces with rich interactions.",icon:Code2},
  {name:"TypeScript",group:"Engineering",desc:"More reliable code through clear types and safer development.",icon:Code2},
  {name:"Tailwind CSS",group:"Styling",desc:"A consistent design system and responsive visual implementation.",icon:Sparkles},
  {name:"Supabase",group:"Backend",desc:"Database, authentication and storage for connected products.",icon:Database},
  {name:"Cloudflare",group:"Infrastructure",desc:"Edge delivery and deployment for fast, resilient applications.",icon:Cloud},
  {name:"Framer Motion",group:"Motion",desc:"Purposeful transitions and interface motion that support the story.",icon:Workflow},
  {name:"GitHub",group:"Workflow",desc:"Version control, collaboration and a dependable development history.",icon:Github}
];
const reveal = {hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1] as const}}};
function NovexLogo(){return <svg className="novex-logo" viewBox="0 0 430 112" role="img" aria-label="NOVEX Studio" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="novexMark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#10b8f4"/><stop offset=".48" stopColor="#0875f9"/><stop offset="1" stopColor="#1746c8"/></linearGradient></defs><path d="M5 100C24 100 32 94 42 74L72 18C78 7 88 2 101 2H126L96 59C91 69 96 78 106 78C115 78 121 72 126 62L151 14C157 4 165 0 178 0H201L167 77C154 105 137 111 108 111C84 111 68 100 58 82L43 54L28 83C21 96 15 100 5 100Z" fill="url(#novexMark)"/><text x="211" y="61" fill="#142b52" fontFamily="Arial, Helvetica, sans-serif" fontSize="57" fontWeight="800" letterSpacing="-3">OVEX</text><text x="216" y="91" fill="#1746c8" fontFamily="Arial, Helvetica, sans-serif" fontSize="17" fontWeight="600" letterSpacing="13">STUDIO</text></svg>}
export default function Home(){
  const [lang,setLang]=useState<Language>("en"),[menu,setMenu]=useState(false),[projects,setProjects]=useState<Project[]>([]),[items,setItems]=useState<Service[]>(defaultServices as Service[]),[faqRows,setFaqRows]=useState<any[]>([]),[faq,setFaq]=useState(-1),[sending,setSending]=useState(false),[notice,setNotice]=useState("");
  const rtl=lang==="ar",c=copy[lang],reduceMotion=useReducedMotion();
  const {scrollYProgress}=useScroll();const visualY=useTransform(scrollYProgress,[0,1],[0,reduceMotion?0:100]);
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?"rtl":"ltr"},[lang,rtl]);
  useEffect(()=>{const db=supabase();if(!db)return;let active=true;
    Promise.all([
      db.from("projects").select("id,slug,title,category,description,cover_image,live_url,content,featured,sort_order").eq("published",true).order("sort_order"),
      db.from("services").select("id,name,name_ar,description,description_ar,active,sort_order").eq("active",true).order("sort_order"),
      db.from("faqs").select("id,question,answer,question_ar,answer_ar,active,sort_order").eq("active",true).order("sort_order")
    ]).then(([p,s,f])=>{if(!active)return;if(p.data)setProjects(p.data as Project[]);if(s.data?.length)setItems(s.data as Service[]);if(f.data)setFaqRows(f.data)});
    return()=>{active=false};
  },[]);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();if(sending)return;setSending(true);setNotice("");
    const db=supabase();if(!db){setNotice(c.config);setSending(false);return}
    const form=e.currentTarget,fd=new FormData(form);
    const {error}=await db.from("inquiries").insert({name:String(fd.get("name")||"").trim(),email:String(fd.get("email")||"").trim(),company:String(fd.get("company")||"").trim()||null,message:String(fd.get("message")||"").trim(),status:"new"});
    if(error)setNotice(c.failed);else{setNotice(c.sent);form.reset()}setSending(false);
  }
  const serviceNames=items.length?items.map((s)=>rtl?s.name_ar||s.name:s.name):c.servicesFallback;
  const faqItems=faqRows.length?faqRows.map((row:any)=>[rtl?row.question_ar||row.question:row.question,rtl?row.answer_ar||row.answer:row.answer]):c.faqs;
  const navIds=["work","services","studio","stack","faq"];
  return <main className={rtl?"site rtl":"site"} dir={rtl?"rtl":"ltr"}>
    <motion.div className="scroll-progress" style={{scaleX:scrollYProgress,transformOrigin:rtl?"right":"left"}}/>
    <div className="topline"><span>{c.eyebrow}<i>✳</i>{rtl?"من سوريا إلى العالم":"From Syria to everywhere"}</span><span className="top-availability"><i/>{c.availability}</span></div>
    <header className="header shell"><a className="brand" href="#home" aria-label="NOVEX Studio home"><NovexLogo/></a>
      <nav className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">{c.nav.map((n,i)=><a key={n} href={"#"+navIds[i]} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
      <div className="header-right"><button className="lang-switch" onClick={()=>setLang(rtl?"en":"ar")} aria-label="Switch language"><Globe2 size={15}/>{rtl?"EN":"عربي"}</button><a className="nav-cta" href="#contact">{c.cta}<ArrowUpRight size={15}/></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    <section className="hero shell" id="home"><div className="hero-grid">
      <motion.div className="hero-text" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.13}}}}>
        <motion.span className="micro-label" variants={reveal}><b>01</b> — {c.eyebrow}</motion.span>
        <motion.h1 variants={reveal}>{c.heroA}<br/><span>{c.heroB}</span><br/>{c.heroC}</motion.h1>
        <motion.p className="hero-intro" variants={reveal}>{c.intro}</motion.p>
        <motion.div className="hero-actions" variants={reveal}><a className="primary-btn" href="#contact">{c.cta}<ArrowUpRight size={17}/></a><a className="text-link" href="#work">{c.explore}<ArrowDownRight size={16}/></a></motion.div>
      </motion.div>
      <motion.div className="hero-art" style={{y:visualY}} initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,ease:[.2,.8,.2,1]}}>
        <div className="art-grid"/><div className="art-halo"/><div className="art-frame frame-a"/><div className="art-frame frame-b"/>
        <div className="art-word">N<span>O</span>VEX</div><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-spark">✳</div>
        <span className="art-caption">STRATEGY / DESIGN / TECHNOLOGY</span><span className="art-number">N° 001 — 026</span>
      </motion.div>
    </div><div className="hero-bottomline"><span>{c.index}</span><span>{c.scroll} ↓</span></div></section>
    <section className="marquee" aria-label="Studio capabilities"><div className="marquee-track">{Array.from({length:4}).map((_,i)=><span key={i}>THINK CLEAR <b>✳</b> DESIGN WITH INTENT <b>✳</b> BUILD WHAT MATTERS <b>✳</b></span>)}</div></section>
    <section className="work-section shell section-pad" id="work"><motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="show" viewport={{once:true,amount:.25}}><div><span className="section-kicker">{c.workLabel}</span><h2>{c.workTitle}<em>✳</em></h2></div><p>{c.workText}</p></motion.div>
      {projects.length?<div className="work-grid">{projects.map((p,i)=><motion.a href={"/work/"+p.slug} className={"work-card work-card-"+i%3} key={p.id} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}} variants={reveal}>
        <div className="work-visual" style={p.cover_image?{backgroundImage:"linear-gradient(135deg,#102b6640,#1746c840),url("+p.cover_image+")",backgroundSize:"cover",backgroundPosition:"center"}:{}}><span className="work-index">0{i+1} / CASE STUDY</span><div className="work-art-shape"><span>{p.title.slice(0,1)}</span><i/></div><span className="work-open"><ArrowUpRight/></span><span className="work-bottom-label">NOVEX / SELECTED WORK</span></div>
        <div className="work-meta"><div><span>{p.category||"Digital experience"}</span><h3>{p.title}</h3><p>{p.description}</p></div><ArrowUpRight className="work-arrow"/></div>
      </motion.a>)}</div>:<div className="work-empty"><span>✳</span>{c.empty}</div>}
    </section>
    <section className="services-section section-pad" id="services"><div className="shell"><motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><div><span className="section-kicker">{c.servicesLabel}</span><h2>{c.servicesTitle}</h2></div><p>{c.servicesText}</p></motion.div>
      <div className="services-list">{serviceNames.map((name,i)=><motion.a href="#contact" className="service-row" key={name+"-"+i} initial={{opacity:0,x:rtl?24:-24}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.35}} transition={{duration:.55,delay:i*.07}}><span className="service-num">0{i+1}</span><h3>{name}</h3><span className="service-hint">{rtl?"اكتشف كيف يمكننا مساعدتك":"Explore how we can help"}</span><ArrowUpRight className="service-arrow"/></motion.a>)}</div>
    </div></section>
    <section className="studio-section shell section-pad" id="studio"><motion.div className="studio-art" initial={{opacity:0,scale:.97}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:.8}}><div className="studio-grid-lines"/><div className="studio-big-n">N<span>.</span></div><div className="studio-orbit"/><span className="studio-art-label">NOVEX STUDIO / INDEPENDENT BY DESIGN</span></motion.div>
      <motion.div className="studio-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={{show:{transition:{staggerChildren:.12}}}}><motion.span className="section-kicker" variants={reveal}>{c.studioLabel}</motion.span><motion.h2 variants={reveal}>{c.studioTitle}</motion.h2><motion.p variants={reveal}>{c.studioText}</motion.p><motion.ul variants={reveal}>{c.principles.map((p)=><li key={p}><span>✳</span>{p}</li>)}</motion.ul><motion.a className="underlined-link" href="#contact" variants={reveal}>{c.cta}<ArrowUpRight size={17}/></motion.a></motion.div>
    </section>
    <section className="stack-section section-pad" id="stack"><div className="shell"><motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><div><span className="section-kicker">{c.stackLabel}</span><h2>{c.stackTitle}</h2></div><p>{c.stackText}</p></motion.div>
      <div className="stack-grid">{stack.map((item,i)=>{const Icon=item.icon;return <motion.article className="stack-item" key={item.name} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={reveal} transition={{delay:i*.04}}><div className="stack-top"><Icon size={20}/><span>0{i+1}</span></div><span className="stack-group">{item.group}</span><h3>{item.name}</h3><p>{rtl?({
        "Next.js":"إطار عمل لبناء مواقع سريعة ومنظمة ومتوافقة مع محركات البحث.","React":"بناء واجهات مرنة وتفاعلية من مكونات قابلة لإعادة الاستخدام.","TypeScript":"رفع موثوقية الكود وتقليل الأخطاء أثناء التطوير.","Tailwind CSS":"نظام تنسيق متناسق ومتجاوب لواجهات المستخدم.","Supabase":"قاعدة بيانات ومصادقة وتخزين للمنتجات الرقمية.","Cloudflare":"استضافة وتوزيع التطبيقات على شبكة الحافة.","Framer Motion":"حركات وانتقالات مدروسة تدعم تجربة الاستخدام.","GitHub":"إدارة نسخ الكود والتعاون وسجل تطوير موثوق."
      } as Record<string,string>)[item.name]:item.desc}</p></motion.article>})}</div><p className="stack-note"><span>✳</span>{c.stackNote}</p>
    </div></section>
    <section className="faq-section section-pad" id="faq"><div className="shell faq-layout"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><span className="section-kicker">{c.faqLabel}</span><h2>{c.faqTitle}</h2></motion.div><div className="faq-list">{faqItems.map(([q,a],i)=><div className={"faq-item "+(faq===i?"active":"")} key={q}><button onClick={()=>setFaq(faq===i?-1:i)} aria-expanded={faq===i}><span>{q}</span>{faq===i?<Minus/>:<Plus/>}</button><motion.div className="faq-answer" initial={false} animate={{height:faq===i?"auto":0,opacity:faq===i?1:0}} transition={{duration:.28}}><p>{a}</p></motion.div></div>)}</div></div></section>
    <section className="contact-section" id="contact"><div className="shell contact-layout"><motion.div className="contact-copy" variants={{show:{transition:{staggerChildren:.12}}}} initial="hidden" whileInView="show" viewport={{once:true}}><motion.span className="section-kicker" variants={reveal}>{c.contactLabel}</motion.span><motion.h2 variants={reveal}>{c.contactTitle}</motion.h2><motion.p variants={reveal}>{c.contactText}</motion.p><motion.div className="contact-stamp" variants={reveal}>GOOD IDEAS<br/><b>DESERVE BETTER.</b></motion.div></motion.div>
      <motion.form className="contact-form" onSubmit={submit} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.65}}><label>{c.name}<input name="name" required maxLength={120} autoComplete="name"/></label><label>{c.email}<input name="email" type="email" required maxLength={254} autoComplete="email"/></label><label>{c.company}<input name="company" maxLength={160} autoComplete="organization"/></label><label>{c.message}<textarea name="message" rows={3} required maxLength={5000}/></label><button className="send-btn" disabled={sending}>{sending?c.sending:c.send}<ArrowUpRight size={18}/></button>{notice&&<p className="form-notice" role="status">{notice}</p>}</motion.form>
    </div></section>
    <footer className="footer shell"><a className="footer-logo" href="#home"><NovexLogo/></a><span>© {new Date().getFullYear()} NOVEX STUDIO</span><span>{c.footer}</span><a className="to-top" href="#home" aria-label={c.back}>↑</a></footer>
  </main>;
}

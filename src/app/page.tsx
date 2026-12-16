"use client";
import {useState} from "react";
import {ArrowUpRight, ArrowRight, Menu, X} from "lucide-react";

const data={
 en:{
  nav:["Services","Our work","About"],contact:"Let's talk",eyebrow:"CREATIVE DIGITAL STUDIO · SYRIA & BEYOND",
  titleA:"WE MAKE",titleB:"DIGITAL",titleC:"MATTER.",
  intro:"We build memorable brands, thoughtful websites and digital products that help ambitious businesses move forward.",
  start:"Start a project",discover:"Discover our work",scroll:"SCROLL TO EXPLORE",
  strip:"01 / NOVEX STUDIO",stripText:"Have an idea? Let's make it real.",
  workLabel:"A SELECTION OF WHAT WE DO",workTitle:"GOOD IDEAS.",workSub:"BUILT TO MAKE",workSub2:"A DIFFERENCE.",
  workIntro:"We bring strategy, design and technology together to create digital experiences with purpose.",
  projects:[
   ["MONIZA YACHT","Luxury yacht website","WEBSITE","A refined digital presence for a premium yacht experience."],
   ["AURADENTAL CLOUD","Dental practice platform","SAAS PLATFORM","A connected workspace for modern dental clinics."]
  ],
  servicesLabel:"02 / WHAT WE DO",servicesTitle:"From first thought",servicesTitle2:"to final experience.",
  services:[["01","Brand identity","Distinctive visual identities built around your story."],["02","Websites & platforms","Fast, elegant websites and useful digital products."],["03","Creative & growth","Content and campaigns that give your brand momentum."]],
  aboutLabel:"03 / A BETTER WAY TO BUILD",aboutTitle:"CLEAR THINKING.",aboutTitle2:"BOLD EXECUTION.",
  aboutText:"No clutter. No off-the-shelf thinking. Just a clear process, considered design and technology that serves a real purpose.",
  contactLabel:"HAVE A PROJECT IN MIND?",contactTitle:"LET'S MAKE",contactTitle2:"IT HAPPEN.",
  contactText:"Tell us what you want to build. We would love to hear about it.",
  email:"Your email",message:"Tell us about your project",send:"Send an enquiry",
  foot:"Independent ideas. Exceptional digital experiences.",rights:"© 2026 NOVEX Studio. All rights reserved."
 },
 ar:{
  nav:["خدماتنا","أعمالنا","من نحن"],contact:"تواصل معنا",eyebrow:"استوديو إبداعي رقمي · سوريا وحول العالم",
  titleA:"نصنع",titleB:"تجارب",titleC:"رقمية.",
  intro:"نبني علامات تجارية مميزة ومواقع ومنتجات رقمية تساعد الأعمال الطموحة على التقدم.",
  start:"ابدأ مشروعك",discover:"اكتشف أعمالنا",scroll:"اكتشف المزيد",
  strip:"01 / NOVEX STUDIO",stripText:"لديك فكرة؟ لنحوّلها إلى واقع.",
  workLabel:"نماذج من أعمالنا",workTitle:"أفكار مميزة.",workSub:"تنفيذ يصنع",workSub2:"الفرق.",
  workIntro:"نجمع بين الاستراتيجية والتصميم والتقنية لنصنع تجارب رقمية لها قيمة حقيقية.",
  projects:[
   ["MONIZA YACHT","موقع يخوت فاخر","موقع إلكتروني","حضور رقمي راقٍ لتجربة يخوت فاخرة."],
   ["AURADENTAL CLOUD","منصة لإدارة العيادات","منصة SaaS","مساحة عمل متكاملة لعيادات الأسنان الحديثة."]
  ],
  servicesLabel:"02 / خدماتنا",servicesTitle:"من أول فكرة",servicesTitle2:"حتى التجربة الأخيرة.",
  services:[["01","الهوية البصرية","هويات مميزة تنطلق من قصة علامتك التجارية."],["02","المواقع والمنصات","مواقع سريعة وأنيقة ومنتجات رقمية عملية."],["03","الإبداع والنمو","محتوى وحملات تمنح علامتك حضوراً وتأثيراً."]],
  aboutLabel:"03 / طريقتنا في العمل",aboutTitle:"تفكير واضح.",aboutTitle2:"تنفيذ جريء.",
  aboutText:"بلا ازدحام أو قوالب مكررة. عملية واضحة وتصميم مدروس وتقنية تخدم هدفاً حقيقياً.",
  contactLabel:"هل لديك مشروع؟",contactTitle:"لنصنع",contactTitle2:"شيئاً مميزاً.",
  contactText:"أخبرنا بما تريد بناءه، يسعدنا أن نسمع فكرتك.",
  email:"بريدك الإلكتروني",message:"حدثنا عن مشروعك",send:"أرسل استفسارك",
  foot:"أفكار مستقلة. تجارب رقمية استثنائية.",rights:"© 2026 NOVEX Studio. جميع الحقوق محفوظة."
 }
};
function ProjectArt({kind}:{kind:number}){return <div className={"project-art art-"+kind}>
 {kind===0?<><div className="sea-sun"/><div className="yacht-hull"/><div className="yacht-sail"/><div className="art-label">MONIZA <span>YACHT</span></div><div className="art-stamp">ISTANBUL<br/>BOSPHORUS</div></>:<><div className="dash-top"><b>AuraDental</b><span>Overview</span></div><div className="dash-body"><aside><i/><i/><i/><i/></aside><div className="dash-main"><strong>Good afternoon, Doctor</strong><div className="dash-stats"><i/><i/><i/></div><div className="dash-chart"><b/><b/><b/><b/><b/><b/><b/><b/></div></div></div><div className="art-label">AURA<span>DENTAL CLOUD</span></div></>}
 </div>}
export default function Home(){
 const [ar,setAr]=useState(false),[menu,setMenu]=useState(false);const t=ar?data.ar:data.en;
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent("Project enquiry — NOVEX Studio");const body=encodeURIComponent("Email: "+f.get("email")+"\n\nProject: "+f.get("message"));window.location.href="mailto:?subject="+subject+"&body="+body;}
 return <main className={ar?"site rtl":"site"} dir={ar?"rtl":"ltr"}>
  <header className="header"><a href="#" className="brand"><img src="/novex-logo.svg" alt="NOVEX Studio"/></a><nav className={menu?"nav-links open":"nav-links"}>{t.nav.map((n,i)=><a key={n} href={["#services","#work","#about"][i]} onClick={()=>setMenu(false)}>{n}</a>)}</nav><div className="header-actions"><button className="lang" onClick={()=>setAr(!ar)}>{ar?"EN":"عربي"}</button><a className="nav-cta" href="#contact">{t.contact}<ArrowUpRight size={16}/></a><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div></header>
  <section className="hero"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><i/>{t.eyebrow}</div><h1>{t.titleA}<br/><span>{t.titleB}</span><br/>{t.titleC}</h1><p>{t.intro}</p><div className="hero-actions"><a className="primary" href="#contact">{t.start}<ArrowUpRight size={17}/></a><a className="secondary" href="#work">{t.discover}<ArrowRight size={16}/></a></div></div><div className="hero-visual"><div className="blue-disc"/><div className="logo-card"><img src="/novex-logo.svg" alt="NOVEX Studio logo"/></div><div className="floating-tag">DESIGN<br/>WITH PURPOSE</div><div className="visual-caption">STRATEGY / DESIGN / DIGITAL</div></div></div><div className="hero-foot"><span>{t.scroll}</span><span>36°12' N — 37°09' E</span><span>SCROLL ↓</span></div></section>
  <a className="statement" href="#contact"><span>{t.strip}</span><strong>{t.stripText}</strong><span className="round-arrow"><ArrowUpRight/></span></a>
  <section className="work section" id="work"><div className="section-head"><div><small>{t.workLabel}</small><h2>{t.workTitle}<br/><span>{t.workSub} {t.workSub2}</span></h2></div><p>{t.workIntro}</p></div><div className="projects">{t.projects.map((p,i)=><a className="project" href="#contact" key={p[0]}><ProjectArt kind={i}/><div className="project-meta"><div><small>{p[2]}</small><h3>{p[0]}</h3><p>{p[1]} — {p[3]}</p></div><span className="project-arrow"><ArrowUpRight/></span></div></a>)}</div></section>
  <section className="services section" id="services"><div className="section-kicker">{t.servicesLabel}</div><h2>{t.servicesTitle}<br/><span>{t.servicesTitle2}</span></h2><div className="service-list">{t.services.map(s=><article key={s[0]}><small>{s[0]}</small><h3>{s[1]}</h3><p>{s[2]}</p><ArrowUpRight/></article>)}</div></section>
  <section className="about" id="about"><div className="about-symbol"><img src="/novex-logo.svg" alt="NOVEX"/></div><div><small>{t.aboutLabel}</small><h2>{t.aboutTitle}<br/><span>{t.aboutTitle2}</span></h2><p>{t.aboutText}</p></div></section>
  <section className="contact" id="contact"><div className="contact-top"><small>{t.contactLabel}</small><div>N / X</div></div><div className="contact-grid"><div><h2>{t.contactTitle}<br/><span>{t.contactTitle2}</span></h2><p>{t.contactText}</p></div><form onSubmit={submit}><label>{t.email}<input name="email" type="email" required placeholder="you@company.com"/></label><label>{t.message}<textarea name="message" rows={3} required/></label><button className="send" type="submit">{t.send}<ArrowUpRight size={17}/></button><small>Your email app will open with your message.</small></form></div></section>
  <footer><a className="footer-brand" href="#"><img src="/novex-logo.svg" alt="NOVEX Studio"/></a><p>{t.foot}</p><small>{t.rights}</small><a href="#">BACK TO TOP ↑</a></footer>
 </main>
}
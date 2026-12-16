"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, MoveUpRight, Plus } from "lucide-react";
import { services as defaultServices } from "@/lib/content";
import { supabase, type Project, type Service } from "@/lib/supabase";

type Language = "en" | "ar";
const copy = {
  en: {
    eyebrow: "Independent digital studio · Strategy / Design / Technology",
    nav: ["Work", "Capabilities", "Studio"], talk: "Start a project",
    overline: "A clearer kind of digital partner",
    heroA: "Make your next", heroB: "move matter.",
    intro: "We bring strategy, design and technology together to make digital experiences that give ambitious businesses a sharper edge.",
    workLabel: "A few things we've made", workTitle: "Selected work", workNote: "Real projects. Thoughtful execution. No filler.",
    emptyWork: "New work is being prepared. Check back soon.",
    servicesLabel: "What we bring to the table", servicesTitle: "Built around what you need.",
    studioLabel: "A small studio with a wide lens", studioTitle: "Good work starts with good questions.",
    studioBody: "NOVEX is an independent digital studio partnering with people who want to build something useful, distinctive and made to last. We stay close to the work, keep the process clear and care about what happens after launch.",
    contactLabel: "Have something in mind?", contactTitle: "Let's make it real.", contactBody: "Tell us what you're working towards. We'll take it from there.",
    name: "Your name", email: "Email address", company: "Company / brand", message: "Tell us about the project", send: "Send enquiry", sending: "Sending…", sent: "Thanks — your message is with us.", failed: "We couldn't send that just now. Please try again or email us.", config: "Contact form is not configured yet.", footer: "Independent by design.",
  },
  ar: {
    eyebrow: "استوديو رقمي مستقل · سوريا وجميع أنحاء العالم",
    nav: ["أعمالنا", "خدماتنا", "الاستوديو"], talk: "ابدأ مشروعك",
    overline: "شريك رقمي برؤية أوضح",
    heroA: "خلّي خطوتك", heroB: "القادمة تفرق.",
    intro: "نجمع الاستراتيجية والتصميم والتقنية لصناعة تجارب رقمية تمنح المشاريع الطموحة حضوراً أقوى وفرصاً أكبر.",
    workLabel: "نماذج من أعمالنا", workTitle: "أعمال مختارة", workNote: "مشاريع حقيقية. تنفيذ مدروس. بلا حشو.",
    emptyWork: "نعمل حالياً على تجهيز أعمال جديدة. تابعنا قريباً.",
    servicesLabel: "ما الذي نقدمه؟", servicesTitle: "حلول تبدأ من احتياجك.",
    studioLabel: "استوديو صغير برؤية واسعة", studioTitle: "العمل الجيد يبدأ بالأسئلة الصحيحة.",
    studioBody: "NOVEX استوديو رقمي مستقل يتعاون مع أشخاص وشركات يريدون بناء شيء عملي ومميز ويستمر. نبقى قريبين من تفاصيل العمل، ونحافظ على وضوح خطوات التنفيذ، ونهتم بما يحدث بعد الإطلاق.",
    contactLabel: "عندك فكرة؟", contactTitle: "خلينا نحولها لواقع.", contactBody: "احكيلنا شو عم تخطط، ومنكمل معك من هون.",
    name: "الاسم", email: "البريد الإلكتروني", company: "الشركة أو العلامة", message: "احكيلنا عن المشروع", send: "إرسال الطلب", sending: "جارٍ الإرسال…", sent: "شكراً، وصلتنا رسالتك.", failed: "ما قدرنا نرسل الرسالة حالياً. حاول مرة ثانية أو راسلنا عبر البريد.", config: "نموذج التواصل غير مهيأ حالياً.",
    footer: "استقلالية في التفكير والتنفيذ.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [serviceItems, setServiceItems] = useState<Service[]>(defaultServices as Service[]);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const c = copy[lang];
  const rtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);

  useEffect(() => {
    const db = supabase();
    if (!db) return;
    let alive = true;
    Promise.all([
      db.from("projects").select("id,slug,title,category,description,cover_image,live_url,content,featured,sort_order").eq("published", true).order("sort_order", { ascending: true }),
      db.from("services").select("id,name,name_ar,description,description_ar,active,sort_order").eq("active", true).order("sort_order", { ascending: true }),
    ]).then(([projectResult, serviceResult]) => {
      if (!alive) return;
      if (!projectResult.error && projectResult.data) setProjects(projectResult.data as Project[]);
      if (!serviceResult.error && serviceResult.data?.length) setServiceItems(serviceResult.data as Service[]);
    });
    return () => { alive = false; };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true); setNotice("");
    const db = supabase();
    if (!db) { setNotice(c.config); setSending(false); return; }
    const form = event.currentTarget;
    const values = new FormData(form);
    const { error } = await db.from("inquiries").insert({
      name: String(values.get("name") || "").trim(),
      email: String(values.get("email") || "").trim(),
      company: String(values.get("company") || "").trim() || null,
      message: String(values.get("message") || "").trim(),
      status: "new",
    });
    if (error) setNotice(c.failed);
    else { setNotice(c.sent); form.reset(); }
    setSending(false);
  }

  return (
    <main className={rtl ? "site rtl" : "site"} dir={rtl ? "rtl" : "ltr"}>
      <div className="announcement"><span>{c.eyebrow}</span><span className="availability"><i /> {rtl ? "استراتيجية · تصميم · تقنية" : "Available for select projects"}</span></div>
      <header className="header shell">
        <a className="brand" href="#top" aria-label="NOVEX Studio"><img src="/novex-logo.jpg" alt="NOVEX Studio" /></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>{c.nav[0]}</a><a href="#capabilities" onClick={() => setMenuOpen(false)}>{c.nav[1]}</a><a href="#studio" onClick={() => setMenuOpen(false)}>{c.nav[2]}</a>
        </nav>
        <div className="header-actions"><button className="language" onClick={() => setLang(rtl ? "en" : "ar")} aria-label="Change language">{rtl ? "EN" : "عربي"}</button><a className="header-cta" href="#contact">{c.talk}<MoveUpRight size={15}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy"><span className="eyebrow"><b>01</b> / {c.overline}</span><h1>{c.heroA}<br/><span>{c.heroB}</span></h1><div className="hero-bottom"><p>{c.intro}</p><a className="round-link" href="#work" aria-label="Explore work"><ArrowDown/></a></div></div>
        <div className="hero-mark" aria-hidden="true"><div className="mark-frame"><span className="mark-small">N / X</span><span className="mark-main">N<span>.</span></span><span className="mark-caption">IDEAS INTO<br/>MOMENTUM</span><div className="mark-cross"/><div className="mark-orbit"/></div><span className="mark-index">NOVEX — 001</span></div>
        <div className="hero-foot"><span>STRATEGY&nbsp; / &nbsp;DESIGN&nbsp; / &nbsp;TECHNOLOGY</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="statement"><div className="shell statement-inner"><span className="section-tag">THE NOVEX POINT OF VIEW</span><p>Digital should do<br/><em>more than look good.</em></p><span className="statement-aside">Clarity in thinking.<br/>Intent in every detail.</span></div></section>

      <section className="work-section shell section-space" id="work"><div className="section-head"><div><span className="section-tag">02 / {c.workLabel}</span><h2>{c.workTitle}<span className="blue-period">.</span></h2></div><p>{c.workNote}</p></div>
        {projects.length ? <div className="projects-grid">{projects.map((project, index) => <a className={`project-card project-${index % 3}`} href={`/work/${project.slug}`} key={project.id}><div className="project-art" style={project.cover_image ? { backgroundImage: `linear-gradient(#102d68aa, #102d68aa), url("${project.cover_image}")` } : undefined}><span className="project-count">0{index + 1}</span><span className="project-symbol">{project.title?.slice(0, 1) || "N"}<i>.</i></span><span className="project-open"><ArrowUpRight/></span><span className="project-art-caption">NOVEX SELECTED / {String(index + 1).padStart(2, "0")}</span></div><div className="project-info"><div><span>{project.category || "Digital experience"}</span><h3>{project.title}</h3><p>{project.description}</p></div><ArrowUpRight className="project-arrow"/></div></a>)}</div> : <div className="empty-work"><span>↗</span><p>{c.emptyWork}</p></div>}
      </section>

      <section className="capabilities section-space" id="capabilities"><div className="shell"><div className="section-head capabilities-head"><div><span className="section-tag">03 / {c.servicesLabel}</span><h2>{c.servicesTitle}</h2></div><span className="capabilities-note">01 — 04<br/>THINK / MAKE / BUILD</span></div><div className="capability-list">{serviceItems.map((service, index) => <article className="capability" key={service.id}><span className="capability-no">0{index + 1}</span><div><h3>{rtl ? service.name_ar || service.name : service.name}</h3><p>{rtl ? service.description_ar || service.description : service.description}</p></div><Plus className="capability-plus"/></article>)}</div></div></section>

      <section className="studio shell section-space" id="studio"><div className="studio-graphic"><div className="studio-graphic-grid"/><span className="studio-graphic-word">N<span>.</span></span><span className="studio-graphic-label">MAKE IT<br/>MEAN SOMETHING</span><span className="studio-graphic-coord">NOVEX / STUDIO / 2026</span></div><div className="studio-content"><span className="section-tag">04 / {c.studioLabel}</span><h2>{c.studioTitle}</h2><p>{c.studioBody}</p><a className="under-link" href="#contact">{rtl ? "احكيلنا عن فكرتك" : "Tell us what you're thinking"}<ArrowUpRight size={17}/></a></div></section>

      <section className="contact-section" id="contact"><div className="shell contact-layout"><div className="contact-intro"><span className="section-tag">05 / {c.contactLabel}</span><h2>{c.contactTitle}</h2><p>{c.contactBody}</p><a className="email-link" href="mailto:hello@novex.studio">hello@novex.studio <ArrowUpRight size={18}/></a><div className="contact-index">NOVEX STUDIO<br/>INDEPENDENT BY DESIGN.</div></div><form className="contact-form" onSubmit={submit}><label>{c.name}<input name="name" autoComplete="name" required maxLength={120}/></label><label>{c.email}<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>{c.company}<input name="company" autoComplete="organization" maxLength={160}/></label><label>{c.message}<textarea name="message" required rows={3} maxLength={5000}/></label><button className="send-button" type="submit" disabled={sending}>{sending ? c.sending : c.send}<ArrowUpRight size={18}/></button>{notice && <p className="form-notice" role="status">{notice}</p>}</form></div></section>
      <footer className="footer shell"><a className="brand" href="#top"><img src="/novex-logo.jpg" alt="NOVEX Studio"/></a><span>© {new Date().getFullYear()} NOVEX STUDIO</span><span>{c.footer}</span><a className="back-top" href="#top">↑</a></footer>
    </main>
  );
}

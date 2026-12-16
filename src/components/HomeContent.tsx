"use client";

import { useMemo } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Layers3, Palette, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import type { Project, Service } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import ContactForm from "./ContactForm";

type Props = { projects: Project[]; services: Service[]; settings: Record<string, string> };

const stack = [
  { name: "Next.js", group: "Frontend", detail: "Production-ready web experiences", mark: "N", tone: "ink" },
  { name: "React", group: "Frontend", detail: "Reusable, interactive interfaces", mark: "R", tone: "blue" },
  { name: "TypeScript", group: "Engineering", detail: "Safer, more maintainable code", mark: "TS", tone: "blue" },
  { name: "Tailwind CSS", group: "Frontend", detail: "Consistent responsive systems", mark: "T", tone: "cyan" },
  { name: "Supabase", group: "Backend", detail: "Database, auth and storage", mark: "S", tone: "green" },
  { name: "PostgreSQL", group: "Database", detail: "Reliable relational data", mark: "P", tone: "navy" },
  { name: "Cloudflare", group: "Infrastructure", detail: "Edge delivery and deployment", mark: "C", tone: "orange" },
  { name: "GitHub", group: "Workflow", detail: "Version control and collaboration", mark: "GH", tone: "ink" },
  { name: "Wrangler", group: "Infrastructure", detail: "Cloudflare developer tooling", mark: "W", tone: "orange" },
  { name: "Figma", group: "Design", detail: "Interface design and prototyping", mark: "F", tone: "pink" },
  { name: "21st.dev", group: "UI workflow", detail: "Component discovery and refinement", mark: "21", tone: "violet" },
  { name: "Astryx", group: "Design system", detail: "Reusable interface patterns, when compatible", mark: "A", tone: "violet" },
];

export default function HomeContent({ projects, services, settings }: Props) {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const copy = useMemo(() => ar ? {
    eyebrow: "استوديو رقمي مستقل · تصميم · هندسة · نمو",
    heroA: "نصنع تجارب",
    heroB: "رقمية تترك أثراً.",
    intro: "نحوّل الأفكار الطموحة إلى مواقع ومنتجات رقمية مدروسة، تجمع بين التصميم المميز والهندسة التي يمكنك الاعتماد عليها.",
    start: "ابدأ مشروعك",
    explore: "اكتشف أعمالنا",
    note: "من الفكرة الأولى إلى الإطلاق وما بعده.",
    servicesK: "ما الذي نصنعه",
    servicesH: "كل تفصيل له هدف. وكل تجربة لها أثر.",
    servicesP: "نمزج التفكير الاستراتيجي والتصميم والهندسة لبناء حلول تخدم أهداف عملك فعلاً.",
    workK: "مختارات من أعمالنا",
    workH: "أفكار تحولت إلى واقع.",
    workP: "منتجات وتجارب رقمية نبنيها بعناية، من أول سطر إلى آخر تفصيل.",
    stackK: "الأدوات التي نبني بها",
    stackH: "تقنيات حديثة. قرارات هندسية واعية.",
    stackP: "نختار الأدوات وفق احتياجات كل مشروع، ونستخدم تقنيات موثوقة لبناء منتجات قابلة للتوسع والصيانة.",
    stackFoot: "الأدوات ليست استعراضاً للأسماء؛ بل منظومة نختار منها ما يخدم المشروع.",
    processK: "كيف نعمل",
    processH: "من الوضوح إلى الإطلاق.",
    processP: "عملية واضحة تبقيك على اطلاع، وتحافظ على جودة كل مرحلة.",
    aboutK: "فلسفتنا",
    aboutH: "التصميم يجذب الانتباه. والهندسة تكسب الثقة.",
    aboutP: "في NOVEX، لا نتعامل مع الموقع كواجهة جميلة فقط. نفكر في الأداء، وسهولة الاستخدام، والأمان، وقابلية التطوير منذ البداية.",
    contactK: "لنبنِ شيئاً يستحق.",
    contactH: "لديك فكرة؟ لنحوّلها إلى واقع.",
    contactP: "أخبرنا عن مشروعك، وسنناقش أفضل طريقة للانطلاق.",
    contactBtn: "أرسل تفاصيل مشروعك",
    steps: [
      ["01", "نفهم الهدف", "نحدد الجمهور والمشكلة والنتيجة التي نريد الوصول إليها."],
      ["02", "نرسم التجربة", "نضع الهيكل، ونصمم الواجهات، ونراجع التفاصيل قبل التطوير."],
      ["03", "نبني باحتراف", "نكتب كوداً منظماً، ونختبر الوظائف والأداء والأمان."],
      ["04", "نطلق ونطوّر", "نجهز الإطلاق ونبقى مستعدين للتحسين مع نمو المشروع."]
    ],
    services: [
      ["01", "المواقع الرقمية", "مواقع سريعة ومتجاوبة تعكس قيمة علامتك وتحول الزيارات إلى فرص."],
      ["02", "المتاجر الإلكترونية", "تجارب تسوق واضحة وآمنة، مصممة لتسهيل قرار الشراء."],
      ["03", "تطبيقات الويب", "لوحات تحكم ومنصات وأنظمة مخصصة لاحتياجات عملك."],
      ["04", "التصميم وتجربة المستخدم", "واجهات أنيقة وسهلة الاستخدام، مبنية حول احتياجات الناس."]
    ],
    empty: "نعمل على تجهيز معرض الأعمال. قريباً ستجد هنا مشاريعنا المنشورة.",
    view: "عرض المشروع",
    inquiry: "تواصل معنا",
    badge: "هندسة أولاً",
    badgeText: "لا نكتفي بأن يبدو المنتج جيداً. يجب أن يعمل جيداً أيضاً."
  } : {
    eyebrow: "Independent digital studio · Design · Engineering · Growth",
    heroA: "We build digital",
    heroB: "experiences that matter.",
    intro: "We turn ambitious ideas into thoughtful websites and digital products — bringing distinctive design together with engineering you can rely on.",
    start: "Start a project",
    explore: "Explore our work",
    note: "From the first idea to launch — and beyond.",
    servicesK: "What we create",
    servicesH: "Every detail has a purpose. Every experience makes an impact.",
    servicesP: "We bring strategy, design and engineering together to build solutions that move your business forward.",
    workK: "Selected work",
    workH: "Ideas made real.",
    workP: "Digital products and experiences, crafted with care from the first line of code to the final detail.",
    stackK: "Our technology stack",
    stackH: "Modern tools. Thoughtful engineering.",
    stackP: "We choose the right tools for each project, combining proven technologies to create products that are scalable, secure and maintainable.",
    stackFoot: "Tools are not a checklist. We select the right combination for the needs of each project.",
    processK: "Our approach",
    processH: "From clarity to launch.",
    processP: "A transparent process that keeps you involved and quality at the centre of every stage.",
    aboutK: "What we believe",
    aboutH: "Design earns attention. Engineering earns trust.",
    aboutP: "At NOVEX, a website is more than a beautiful interface. Performance, usability, security and maintainability are part of the product from day one.",
    contactK: "Let's build something meaningful.",
    contactH: "Have an idea? Let's make it real.",
    contactP: "Tell us what you are planning. We'll help you find the right way forward.",
    contactBtn: "Tell us about your project",
    steps: [
      ["01", "Understand", "We define the audience, the challenge and what success should look like."],
      ["02", "Design", "We shape the structure, design the interface and review the details."],
      ["03", "Engineer", "We write maintainable code and verify functionality, performance and security."],
      ["04", "Launch & evolve", "We prepare for launch and keep improving as your business grows."]
    ],
    services: [
      ["01", "Websites", "Fast, responsive websites that express your brand and turn visits into opportunities."],
      ["02", "E-commerce", "Clear, secure shopping experiences designed to make buying effortless."],
      ["03", "Web applications", "Custom platforms, dashboards and systems built around your workflow."],
      ["04", "UI/UX design", "Thoughtful interfaces that feel intuitive, useful and unmistakably yours."]
    ],
    empty: "Our portfolio is being prepared. Published projects will appear here soon.",
    view: "View project",
    inquiry: "Get in touch",
    badge: "Engineering first",
    badgeText: "Looking good is not enough. It has to work beautifully, too."
  }, [ar]);

  const defaultServices = copy.services;
  const serviceItems = services.length ? services : defaultServices.map(([n, title, desc]) => ({ id: n, title, title_ar: title, description: desc, description_ar: desc }));
  const title = ar ? (settings.hero_title_ar || "") : (settings.hero_title || "");
  const subtitle = ar ? (settings.hero_subtitle_ar || "") : (settings.hero_subtitle || "");

  return (
    <main>
      <section className="hero-nx">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="live-dot" />{copy.eyebrow}</div>
            <h1>{title || <>{copy.heroA}<br /><span>{copy.heroB}</span></>}</h1>
            <p className="hero-lead">{subtitle || copy.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">{copy.start}<ArrowUpRight size={17} /></a>
              <a className="btn btn-ghost" href="#work">{copy.explore}<ArrowDown size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" />{copy.note}</div>
          </div>
          <div className="hero-art" aria-label="Abstract digital product interface illustration">
            <div className="art-glow" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="art-card art-back"><div className="art-back-top"><span /><span /><span /></div><div className="art-back-lines"><i /><i /><i /><i /></div></div>
            <div className="art-card art-front">
              <div className="art-window"><div className="window-brand"><span className="brand-mark">N</span><span>NOVEX<span className="brand-sub"> / STUDIO</span></span><span className="window-menu">•••</span></div>
                <div className="window-content"><span className="window-label">DIGITAL / 001</span><strong>Ideas into<br /><em>impact.</em></strong><div className="window-bottom"><span>DESIGN<br />ENGINEER<br />DELIVER</span><span className="window-arrow">↗</span></div></div>
              </div>
            </div>
            <div className="art-chip chip-top"><Sparkles size={14} /> Thoughtful by design</div>
            <div className="art-chip chip-bottom"><ShieldCheck size={15} /> Built to perform</div>
            <div className="art-index">01 — 04 <span>CREATIVE TECHNOLOGY</span></div>
          </div>
        </div>
        <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><span className="hero-bottom-rule" /><span>EST. FOR WHAT'S NEXT</span></div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner"><span className="strip-label">NOVEX / STUDIO</span><p>{ar ? "نحوّل الرؤية إلى منتج رقمي واضح، فعّال، وقابل للنمو." : "Turning vision into digital products that are clear, effective and ready to grow."}</p><span className="strip-symbol">✳</span></div>
      </section>

      <section className="section-nx" id="services">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">{copy.servicesK}</div><h2>{copy.servicesH}</h2></div><p>{copy.servicesP}</p></div>
          <div className="services-grid">
            {serviceItems.map((s: any, i: number) => <article className="service-card" key={s.id || i}><div className="service-top"><span>0{i + 1}</span><span className="service-icon">{[<Code2 key="a" />, <Layers3 key="b" />, <Workflow key="c" />, <Palette key="d" />][i % 4]}</span></div><h3>{ar ? (s.title_ar || s.title) : s.title}</h3><p>{ar ? (s.description_ar || s.description) : s.description}</p><span className="service-line" /></article>)}
          </div>
        </div>
      </section>

      <section className="work-section section-nx" id="work">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">{copy.workK}</div><h2>{copy.workH}</h2></div><p>{copy.workP}</p></div>
          {projects.length ? <div className="work-grid">{projects.map((p: Project, i: number) => <a className="work-card" href={`/work/${p.slug}`} key={p.id}><div className={`work-visual work-visual-${i % 3}`}>{p.cover_url ? <img src={p.cover_url} alt={ar ? (p.title_ar || p.title) : p.title} /> : <div className="work-placeholder"><span>NOVEX / SELECTED</span><strong>{ar ? (p.title_ar || p.title) : p.title}</strong><i>↗</i></div>}<span className="work-open"><ArrowUpRight size={20} /></span></div><div className="work-meta"><div><span className="work-category">{ar ? (p.category_ar || p.category) : p.category}</span><h3>{ar ? (p.title_ar || p.title) : p.title}</h3><p>{ar ? (p.summary_ar || p.summary) : p.summary}</p></div><span className="work-number">0{i + 1}</span></div></a>)}</div> : <div className="portfolio-empty"><span className="empty-mark">N.</span><p>{copy.empty}</p></div>}
        </div>
      </section>

      <section className="stack-section section-nx" id="technology">
        <div className="container">
          <div className="section-head stack-head"><div><div className="eyebrow">{copy.stackK}</div><h2>{copy.stackH}</h2></div><p>{copy.stackP}</p></div>
          <div className="stack-grid">{stack.map((item) => <div className="stack-item" key={item.name}><span className={`stack-mark ${item.tone}`}>{item.mark}</span><span className="stack-copy"><strong>{item.name}</strong><small>{item.detail}</small></span><ArrowUpRight className="stack-arrow" size={15} /></div>)}</div>
          <div className="stack-foot"><span><Zap size={15} /> {copy.stackFoot}</span><span>12+ TOOLS / ONE STANDARD</span></div>
          <div className="engineering-note"><div className="engineering-icon"><Braces size={23} /></div><div><strong>{ar ? "الهندسة ليست مرحلة أخيرة." : "Engineering is not an afterthought."}</strong><p>{ar ? "نعتمد TypeScript، مراجعة الكود، اختبارات الوظائف، فحوصات الأمان والأداء، ومراجعة التجاوب قبل الإطلاق." : "We build around TypeScript, code review, functional testing, security and performance checks, and responsive QA before launch."}</p></div><ShieldCheck size={25} className="engineering-shield" /></div>
        </div>
      </section>

      <section className="process-section section-nx" id="about">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">{copy.processK}</div><h2>{copy.processH}</h2></div><p>{copy.processP}</p></div>
          <div className="process-grid">{copy.steps.map(([num, title, desc]) => <div className="process-step" key={num}><span className="process-num">{num}</span><div className="process-rule" /><h3>{title}</h3><p>{desc}</p></div>)}</div>
          <div className="belief-panel"><div className="belief-mark">“</div><div><div className="eyebrow">{copy.aboutK}</div><h2>{copy.aboutH}</h2><p>{ar ? (settings.about_text_ar || copy.aboutP) : (settings.about_text || copy.aboutP)}</p></div><div className="belief-stamp">N<span> / </span>X</div></div>
        </div>
      </section>

      <section className="contact-section section-nx" id="contact">
        <div className="container">
          <div className="contact-banner"><div className="contact-orb" /><div className="contact-copy"><div className="eyebrow">{copy.contactK}</div><h2>{copy.contactH}</h2><p>{copy.contactP}</p><a className="btn btn-light" href="#contact-form">{copy.contactBtn}<ArrowUpRight size={17} /></a></div><div className="contact-side">NOVEX<br /><span>STUDIO</span><i>✳</i></div></div>
          <div className="contact-form-wrap" id="contact-form"><div><div className="eyebrow">{copy.inquiry}</div><h3>{ar ? "ابدأ المحادثة." : "Start the conversation."}</h3><p>{ar ? "كل مشروع مميز يبدأ بسؤال جيد." : "Every great project starts with a good conversation."}</p></div><ContactForm /></div>
        </div>
      </section>
    </main>
  );
}

"use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const copy = {
  en: {
    nav: ["What we do", "Selected focus", "Contact"],
    eyebrow: "Independent creative & digital studio",
    line1: "Make your",
    line2: "mark.",
    intro: "We build distinctive brands and digital experiences for businesses ready to move forward.",
    work: "Let’s talk",
    explore: "Explore what we do",
    note: "CLARITY OVER NOISE. ALWAYS.",
    servicesLabel: "01 — WHAT WE DO",
    servicesTitle: "Good ideas deserve",
    servicesAccent: "great execution.",
    services: [
      ["01", "Brand identity", "A clear identity people recognise, remember and trust."],
      ["02", "Web design", "Beautiful, purposeful websites that turn visits into action."],
      ["03", "Digital growth", "Creative content and campaigns built to move your business."],
    ],
    focusLabel: "02 — OUR POINT OF VIEW",
    focusTitle: "Less noise.",
    focusAccent: "More meaning.",
    focusText: "No templates. No unnecessary complexity. Just thoughtful strategy, sharp design and digital work made to do its job.",
    contactLabel: "03 — START SOMETHING",
    contactTitle: "Have a project",
    contactAccent: "in mind?",
    contactText: "Tell us what you’re planning. We’ll take it from there.",
    email: "Your email address",
    brief: "A few words about your project",
    send: "Send an enquiry",
    footer: "Independent thinking. Intentional design.",
    rights: "© 2026 NOVEX Studio",
    back: "BACK TO TOP ↑",
    mailNote: "Your email app will open with your message.",
  },
  ar: {
    nav: ["ماذا نقدم", "رؤيتنا", "تواصل معنا"],
    eyebrow: "استوديو إبداعي ورقمي مستقل",
    line1: "اترك",
    line2: "بصمتك.",
    intro: "نبني هويات مميزة وتجارب رقمية للشركات التي تطمح إلى التقدم والاختلاف.",
    work: "لنبدأ الحديث",
    explore: "اكتشف خدماتنا",
    note: "وضوح أكثر. ضجيج أقل.",
    servicesLabel: "01 — ماذا نقدم",
    servicesTitle: "الأفكار الجيدة تستحق",
    servicesAccent: "تنفيذاً استثنائياً.",
    services: [
      ["01", "الهوية البصرية", "هوية واضحة يتعرف عليها الناس ويتذكرونها ويثقون بها."],
      ["02", "تصميم المواقع", "مواقع جميلة وعملية تحوّل الزيارات إلى فرص حقيقية."],
      ["03", "النمو الرقمي", "محتوى وحملات إبداعية تساعد عملك على التقدم."],
    ],
    focusLabel: "02 — رؤيتنا",
    focusTitle: "ضجيج أقل.",
    focusAccent: "قيمة أكبر.",
    focusText: "لا قوالب مكررة ولا تعقيد بلا داعٍ. استراتيجية مدروسة، تصميم متقن، وعمل رقمي يؤدي غايته.",
    contactLabel: "03 — لنبدأ شيئاً جديداً",
    contactTitle: "هل لديك مشروع",
    contactAccent: "في ذهنك؟",
    contactText: "أخبرنا بما تخطط له، ودع الباقي علينا.",
    email: "بريدك الإلكتروني",
    brief: "حدثنا باختصار عن مشروعك",
    send: "إرسال الاستفسار",
    footer: "تفكير مستقل. تصميم له هدف.",
    rights: "© 2026 NOVEX Studio",
    back: "العودة للأعلى ↑",
    mailNote: "سيفتح تطبيق البريد الإلكتروني مع رسالتك.",
  },
};

export default function Home() {
  const [ar, setAr] = useState(false);
  const [menu, setMenu] = useState(false);
  const t = ar ? copy.ar : copy.en;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Project enquiry — NOVEX Studio");
    const body = encodeURIComponent("Email: " + data.get("email") + "\n\nProject: " + data.get("brief"));
    window.location.href = "mailto:?subject=" + subject + "&body=" + body;
  }

  return (
    <main className={ar ? "site rtl" : "site"} dir={ar ? "rtl" : "ltr"}>
      <header className="header">
        <a className="wordmark" href="#" aria-label="NOVEX Studio">NOVEX<span>®</span></a>
        <nav className={menu ? "nav-links open" : "nav-links"}>
          {t.nav.map((item, i) => <a key={item} href={["#services", "#focus", "#contact"][i]} onClick={() => setMenu(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setAr(!ar)}>{ar ? "EN" : "عربي"}</button>
          <a className="header-cta" href="#contact">{t.work}<ArrowUpRight size={16}/></a>
          <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-top"><span className="eyebrow"><i/> {t.eyebrow}</span><span className="index">N / 026</span></div>
        <div className="hero-main">
          <div className="hero-copy">
            <h1>{t.line1}<br/><span>{t.line2}</span></h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#contact">{t.work}<ArrowUpRight size={18}/></a>
              <a className="text-link" href="#services">{t.explore}<span>↓</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="NOVEX abstract brand artwork">
            <div className="art-grid"/>
            <div className="art-orbit orbit-one"/>
            <div className="art-orbit orbit-two"/>
            <div className="art-block"><span>N</span><i/></div>
            <div className="art-caption">IDEAS<br/>IN MOTION</div>
            <div className="art-number">01 — 03</div>
          </div>
        </div>
        <div className="hero-bottom"><span>{t.note}</span><span>BRAND&nbsp; / &nbsp;DIGITAL&nbsp; / &nbsp;GROWTH</span></div>
      </section>

      <section className="services section" id="services">
        <div className="section-kicker"><span>{t.servicesLabel}</span><span>01 — 03</span></div>
        <h2>{t.servicesTitle}<br/><em>{t.servicesAccent}</em></h2>
        <div className="service-list">
          {t.services.map((s) => <article className="service-row" key={s[0]}>
            <span className="service-no">{s[0]}</span>
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
            <span className="service-arrow"><ArrowUpRight size={21}/></span>
          </article>)}
        </div>
      </section>

      <section className="focus" id="focus">
        <div className="focus-mark">N<span>.</span></div>
        <div className="focus-content">
          <div className="section-kicker"><span>{t.focusLabel}</span></div>
          <h2>{t.focusTitle}<br/><span>{t.focusAccent}</span></h2>
          <p>{t.focusText}</p>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-kicker"><span>{t.contactLabel}</span><span>LET’S CREATE WHAT’S NEXT</span></div>
        <div className="contact-layout">
          <div><h2>{t.contactTitle}<br/><em>{t.contactAccent}</em></h2><p>{t.contactText}</p></div>
          <form onSubmit={submit}>
            <label>{t.email}<input name="email" type="email" placeholder="you@company.com" required/></label>
            <label>{t.brief}<textarea name="brief" rows={3} required/></label>
            <button className="button-dark" type="submit">{t.send}<ArrowUpRight size={18}/></button>
            <small>{t.mailNote}</small>
          </form>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#">NOVEX<span>®</span></a>
        <p>{t.footer}</p>
        <small>{t.rights}</small>
        <a className="back-top" href="#">{t.back}</a>
      </footer>
    </main>
  );
}

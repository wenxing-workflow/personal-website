import { useState } from "react";
import SocialIcons from "../components/SocialIcons.jsx";
import { useLang } from "../i18n.jsx";
import { socials } from "../data/profile.js";
import { contactText, references, referencesHeading } from "../data/contact.js";

const EMAIL = socials.find((s) => s.type === "email")?.url.replace("mailto:", "") || "";

export default function Contacts() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", website: "", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nWebsite: ${form.website}\n\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contacts-page container">
      <div className="contacts-split">
        <div className="contacts-form-section">
          <form className="contact-form" onSubmit={submit}>
            <input className="form-input" type="text" placeholder={t({ en: "Your name", zh: "你的名字" })} value={form.name} onChange={update("name")} />
            <input className="form-input" type="email" placeholder={t({ en: "Email", zh: "邮箱" })} value={form.email} onChange={update("email")} />
            <input className="form-input" type="text" placeholder={t({ en: "Your website (if any)", zh: "你的网站（如果有）" })} value={form.website} onChange={update("website")} />
            <textarea className="form-textarea" placeholder={t({ en: "Your message*", zh: "想说的话*" })} value={form.message} onChange={update("message")} required rows={4} />
            <div className="form-actions">
              <button type="submit" className="btn-submit">{t({ en: "Get In Touch", zh: "发送" })}</button>
              <SocialIcons links={socials} variant="squares" />
            </div>
          </form>

        </div>

        <div className="contacts-text-section">
          <h1 className="contacts-heading">
            {t(contactText.headingA)} <span className="outline-text">{t(contactText.headingB)}</span>
          </h1>
          <p className="contacts-description">{t(contactText.description)}</p>
        </div>
      </div>

      <section className="references-section">
        <div className="references-heading-row"><h2>{t(referencesHeading)}</h2><span>03</span></div>
        <div className="reference-list">{references.map((r, i) => (
          <article className="reference-card" key={r.email}>
            <span className="reference-index">0{i + 1}</span>
            <div className="reference-name">{r.name}</div>
            <div className="reference-role">{t(r.role)}</div>
            <a className="scholar-link" href={`mailto:${r.email}`}>{r.email}</a>
          </article>
        ))}</div>
      </section>
    </div>
  );
}

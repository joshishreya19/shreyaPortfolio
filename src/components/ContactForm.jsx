import { useState } from "react";
import "./ContactForm.css";

/*
  Contact form with no backend.

  Messages are posted to Web3Forms (https://web3forms.com), which emails
  them to the address you registered. Setup:
    1. Go to https://web3forms.com, enter joshishreya10011@gmail.com and
       create an access key. It arrives by email.
    2. Paste it into ACCESS_KEY below. The key is safe to keep in
       front-end code.
*/
const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";
const TO_EMAIL = "joshishreya10011@gmail.com";

const TOPICS = ["Full-time role", "Contract project", "Just saying hi"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  return {
    name: name.trim() ? "" : "Please add your name.",
    email: EMAIL_RE.test(email.trim()) ? "" : "Please add a valid email address.",
    message: message.trim().length >= 10 ? "" : "Please write at least a sentence.",
  };
}

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [fields, setFields] = useState({ name: "", email: "", company: "", message: "" });
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const errors = validate(fields);
  const hasErrors = Object.values(errors).some(Boolean);
  const update = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const mailtoHref =
    `mailto:${TO_EMAIL}?subject=${encodeURIComponent(`Portfolio enquiry: ${topic}`)}` +
    `&body=${encodeURIComponent(
      [fields.message.trim(), [fields.name.trim(), fields.company.trim()].filter(Boolean).join(", ")]
        .filter(Boolean)
        .join("\n\n")
    )}`;

  async function handleSubmit(e) {
    e.preventDefault();
    setTried(true);
    if (hasErrors || status === "sending") return;

    // No access key yet: hand the message to the visitor's email app instead.
    if (!ACCESS_KEY || ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      window.location.href = mailtoHref;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry: ${topic}`,
          from_name: "Shreya Joshi portfolio",
          topic,
          name: fields.name.trim(),
          email: fields.email.trim(),
          company: fields.company.trim(),
          message: fields.message.trim(),
        }),
      });
      const data = await response.json();
      setStatus(data.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setFields((f) => ({ ...f, message: "" }));
    setTried(false);
    setStatus("idle");
  }

  if (status === "sent") {
    const firstName = fields.name.trim().split(/\s+/)[0] || "there";
    return (
      <div className="cf cf--done" role="status">
        <span className="cf__tick" aria-hidden="true">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0E9F6E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="cf__title">Thanks, {firstName}!</h2>
        <p className="cf__lede">
          Your message has been sent. I'll reply to <b>{fields.email.trim()}</b> as soon as I can.
        </p>
        <button type="button" className="cf__ghost" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="cf" onSubmit={handleSubmit} noValidate>
      <div>
        <h2 className="cf__title">Send a message</h2>
        <p className="cf__hint">Fields marked * are required.</p>
      </div>

      <fieldset className="cf__topics">
        <legend className="cf__label">What's this about?</legend>
        <div className="cf__chips">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              className={`cf__chip${t === topic ? " is-on" : ""}`}
              aria-pressed={t === topic}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="cf__row">
        <div className="cf__field">
          <label className="cf__label" htmlFor="cf-name">Your name *</label>
          <input id="cf-name" type="text" autoComplete="name" placeholder="Priya Sharma"
            value={fields.name} onChange={update("name")} aria-invalid={tried && !!errors.name} />
          <div className="cf__err">{tried && errors.name}</div>
        </div>
        <div className="cf__field">
          <label className="cf__label" htmlFor="cf-email">Email *</label>
          <input id="cf-email" type="email" autoComplete="email" placeholder="priya@company.com"
            value={fields.email} onChange={update("email")} aria-invalid={tried && !!errors.email} />
          <div className="cf__err">{tried && errors.email}</div>
        </div>
      </div>

      <div className="cf__field">
        <label className="cf__label" htmlFor="cf-company">Company</label>
        <input id="cf-company" type="text" autoComplete="organization" placeholder="Where you work"
          value={fields.company} onChange={update("company")} />
      </div>

      <div className="cf__field">
        <label className="cf__label cf__label--split" htmlFor="cf-msg">
          <span>Message *</span>
          <span className="cf__count">{fields.message.length} / 1000</span>
        </label>
        <textarea id="cf-msg" maxLength={1000} placeholder="Tell me about the role or the product."
          value={fields.message} onChange={update("message")} aria-invalid={tried && !!errors.message} />
        <div className="cf__err">{tried && errors.message}</div>
      </div>

      {status === "error" && (
        <div className="cf__alert" role="alert">
          Something went wrong and your message wasn't sent. Please try again, or{" "}
          <a href={mailtoHref}>send it by email</a> instead.
        </div>
      )}

      <div className="cf__foot">
        <span className="cf__hint">
          Prefer email? Write to <a href={`mailto:${TO_EMAIL}`}>{TO_EMAIL}</a>
        </span>
        <button type="submit" className="cf__send" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
          </svg>
        </button>
      </div>
    </form>
  );
}

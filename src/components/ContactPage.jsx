import { url } from "../base.js";
import { useEffect, useState } from "react";
import ContactForm from "./ContactForm.jsx";
import { PROFILE, LINKS } from "./HomePage.jsx";
import "./ContactPage.css";

const STATUS = "Open to product design roles";

const GOOD_TO_INCLUDE = [
  "The role or project, and the product it's for",
  "Your team, and who I'd be working with",
  "Timeline, and whether it's remote",
];

const ICON_PATHS = {
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  arrowUpRight: <path d="M7 17L17 7M8 7h9v9" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
};

function Icon({ name, size = 20, strokeWidth = 2 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[name]}
    </svg>
  );
}

// Open profile links in a new tab once they're real URLs.
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

function BehanceMark() {
  return (
    <span className="cp-link__be" aria-hidden="true">
      Bē
    </span>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <button type="button" className="cp-copy" onClick={copy}>
      {copied ? "Copied" : "Copy"}
      <span className="cp-sr" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}

export default function ContactPage() {
  useEffect(() => {
    document.title = "Get in touch · Shreya Joshi";
  }, []);

  return (
    <div className="cp">
      <header className="cp-top">
        <a className="cp-back" href={url("/")}>
          <Icon name="arrowLeft" size={18} /> Back to home
        </a>
        <nav className="cp-nav" aria-label="Main">
          <a href={url("/")}>Work</a>
          <a href={LINKS.about}>About</a>
        </nav>
      </header>

      <main className="cp-main">
        <div className="cp-side">
          <section className="cp-card cp-intro">
            <div className="cp-person">
              <img className="cp-avatar" src={PROFILE.photo} alt="" />
              <div>
                <div className="cp-name">{PROFILE.name}</div>
                <span className="cp-status">
                  <span className="cp-status__dot" aria-hidden="true" />
                  {STATUS}
                </span>
              </div>
            </div>

            <h1 className="cp-title">
              Let's talk about <span>your next product.</span>
            </h1>
            <p className="cp-lede">
              Hiring for a product design role in fintech, payments or SaaS, or want to talk through a project?
              Send a note and I'll get back to you.
            </p>
          </section>

          <section className="cp-card cp-reach" aria-label="Other ways to reach me">
            <div className="cp-row">
              <span className="cp-row__icon">
                <Icon name="mail" />
              </span>
              <div className="cp-row__text">
                <div className="cp-row__label">Email</div>
                <a className="cp-row__value" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>
              </div>
              <CopyEmail />
            </div>

            <div className="cp-links">
              <a className="cp-link" href={LINKS.linkedin} {...external(LINKS.linkedin)}>
                <span className="cp-link__icon cp-link__icon--in">
                  <Icon name="linkedin" size={20} strokeWidth={1.8} />
                </span>
                LinkedIn
                <Icon name="arrowUpRight" size={16} />
              </a>
              <a className="cp-link" href={LINKS.behance} {...external(LINKS.behance)}>
                <BehanceMark />
                Behance
                <Icon name="arrowUpRight" size={16} />
              </a>
            </div>
          </section>

          <section className="cp-card cp-tips" aria-labelledby="cp-tips-title">
            <h2 className="cp-tips__title" id="cp-tips-title">
              Good to include
            </h2>
            <ol className="cp-tips__list">
              {GOOD_TO_INCLUDE.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ol>
          </section>
        </div>

        <ContactForm />
      </main>
    </div>
  );
}

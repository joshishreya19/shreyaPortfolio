import { url } from "../base.js";
import { useEffect } from "react";
import { PROFILE, LINKS } from "./HomePage.jsx";
import voomToday from "../assets/voom-today.webp";
import synrapayHome from "../assets/synrapay-cs/app-home-1.webp";
import synrapayInsights from "../assets/synrapay-cs/app-insights-1.webp";
import synrapayLink from "../assets/synrapay-cs/app-your-link-is-ready.webp";
import pelpayHome from "../assets/pelpay-cs/hub.webp";
import pelpayCards from "../assets/pelpay-cs/store.webp";
import pelpayAi from "../assets/pelpay-cs/ai1.webp";
import "./AboutPage.css";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/*  Edit the text here. In STORY, set `image` to an imported picture   */
/*  to replace a placeholder box.                                      */
/* ------------------------------------------------------------------ */

const FACTS = [
  ["Currently", "Product Designer at SynraPay"],
  ["Focus", "Fintech, SaaS, AI products"],
  ["Based in", "India · works remote"],
  ["Speaks", "English, Hindi, Marathi"],
];

// Each line is a list of [text, emphasised?] pieces.
const STORY = [
  {
    text: [
      ["I'm currently designing a payment infrastructure platform at "],
      ["SynraPay", true],
      [", covering "],
      ["dashboards, analytics, checkout, BNPL and instalments", true],
      [", and developer-facing experiences."],
    ],
    phones: [synrapayHome, synrapayInsights, synrapayLink],
    imageAlt: "SynraPay merchant app: home, insights and a ready payment link",
    link: { label: "Read the SynraPay case study", href: url("/work/synrapay") },
  },
  {
    text: [
      ["On "],
      ["Voom", true],
      [", an AI marketing workspace, I ran the research and designed "],
      ["71 screens in two themes", true],
      [", from onboarding to the AI assistant "],
      ["MARA", true],
      ["."],
    ],
    image: voomToday,
    imageAlt: "Voom Today dashboard",
    link: { label: "Read the Voom case study", href: url("/work/voom") },
  },
  {
    text: [
      ["For "],
      ["PelPay", true],
      [", a mobile wallet for money, crypto and cards, I designed "],
      ["66 screens in light and dark", true],
      [" for its "],
      ["iOS app", true],
      [", the Pulse design system, and the "],
      ["Ask PelPay", true],
      [" AI assistant."],
    ],
    phones: [pelpayHome, pelpayCards, pelpayAi],
    imageAlt: "PelPay iOS app: home, cards and Ask PelPay",
    link: { label: "Read the PelPay case study", href: url("/work/pelpay") },
  },
];

const JOURNEY = [
  {
    when: "Jun 2026 – Now",
    current: true,
    where: "SynraPay",
    role: "UI/UX Designer / Product Designer · Remote",
    body: "Designing nine product modules for a payment infrastructure platform, plus checkout, BNPL and developer experiences across desktop, tablet and mobile.",
  },
  {
    when: "Mar 2025 – May 2026",
    where: "ePay.me",
    role: "UI/UX Designer / UI/UX Developer · Remote",
    body: "Designed and built web and mobile interfaces for payment products: dashboards, transactions and business workflows, from wireframes to handoff.",
  },
  {
    when: "Jan 2024",
    where: "CDAC, Pune",
    role: "UI/UX / Technology Intern",
    body: "Created wireframes, UI screens and prototypes from functional requirements, and supported application design and development.",
  },
];

const SKILLS = [
  {
    title: "UX & Product",
    body: "Personas, user journeys, user flows, information architecture, wireframing, prototyping, usability testing, heuristic evaluation, UX audits, requirement analysis, UX strategy",
  },
  {
    title: "UI & Visual Design",
    body: "High-fidelity UI, typography, colour, grid and layout, visual hierarchy, micro-interactions, accessibility, responsive design, email design, video editing",
  },
  {
    title: "Design Systems",
    body: "Component libraries, variants, states, design tokens, reusable patterns, design QA, developer handoff",
  },
  {
    title: "SaaS & Product Thinking",
    body: "Dashboards, data-heavy interfaces, multi-module workflows, roles and permissions, navigation, edge cases and system states",
  },
  {
    title: "Education",
    body: [
      [["B.Tech", true], [", MGM's College of Engineering, Nanded"]],
      [["HSC (Science)", true], [", Science College, Nanded"]],
    ],
  },
  {
    title: "Languages",
    body: "English, Hindi, Marathi",
  },
];

const TOOLBOX = ["Figma", "FigJam", "Photoshop", "Canva", "Claude Design", "HTML5", "CSS3", "JavaScript", "React", "Video editing", "Email design"];

/* ------------------------------------------------------------------ */
/*  Pieces                                                             */
/* ------------------------------------------------------------------ */

const ICONS = {
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
};

function Icon({ name, size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

function Rich({ parts }) {
  return parts.map(([text, strong], i) => (strong ? <b key={i}>{text}</b> : <span key={i}>{text}</span>));
}

function StoryRow({ item, index }) {
  const MediaTag = item.link ? "a" : "div";
  const media = item.image || item.phones ? (
    <MediaTag className="ab-story__media ab-story__media--shot reveal" href={item.link?.href}>
      {item.phones ? (
        <span className="ab-phones" role="img" aria-label={item.imageAlt}>
          {item.phones.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" />
          ))}
        </span>
      ) : (
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
      )}
      {item.link ? (
        <span className="ab-story__link">
          {item.link.label} <Icon name="arrowRight" size={16} />
        </span>
      ) : (
        item.caption && <span className="ab-story__link">{item.caption}</span>
      )}
    </MediaTag>
  ) : (
    <div className="ab-story__media ab-story__media--empty reveal" style={{ background: item.tint }}>
      {item.placeholder}
    </div>
  );

  return (
    <div className={`ab-story__row${index % 2 ? " ab-story__row--flip" : ""}`}>
      {media}
      <p className="ab-story__text reveal">
        <Rich parts={item.text} />
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  useEffect(() => {
    document.title = "About · Shreya Joshi";

    // Fade sections up as they scroll into view.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".ab .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ab">
      <header className="ab-top">
        <a className="ab-back" href={url("/")}>
          <Icon name="arrowLeft" /> Back to home
        </a>
        <a className="ab-cta" href={LINKS.contact}>
          Get in touch
        </a>
      </header>

      <main>
        <section className="ab-hero">
          <div className="ab-hero__photo">
            <img src={PROFILE.photo} alt={PROFILE.name} />
            <span className="ab-badge">
              <span className="ab-badge__dot" aria-hidden="true" />
              Open to work
            </span>
          </div>
          <h1 className="ab-hero__title">About Me</h1>
          <p className="ab-hero__lede">
            UI/UX and Product Designer with <b>2+ years</b> in <b>fintech and payments</b>, SaaS, AI-powered products and
            mobile apps, designing with <b>developers in mind</b>
          </p>

          <dl className="ab-facts">
            {FACTS.map(([k, v]) => (
              <div key={k} className="ab-facts__item">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ab-story" aria-label="What I work on">
          <div className="ab-wrap">
            {STORY.map((item, i) => (
              <StoryRow key={i} item={item} index={i} />
            ))}
          </div>
        </section>

        <section className="ab-wrap ab-journey" aria-labelledby="ab-journey-title">
          <h2 className="ab-h2 reveal" id="ab-journey-title">
            My journey
          </h2>
          <p className="ab-sub reveal">From an internship building interfaces to designing whole payment platforms.</p>

          <ol className="ab-timeline">
            {JOURNEY.map((j) => (
              <li key={j.where} className={`ab-step reveal${j.current ? " is-current" : ""}`}>
                <div className="ab-step__when">{j.when}</div>
                <span className="ab-step__dot" aria-hidden="true" />
                <div className="ab-step__body">
                  <h3 className="ab-step__where">{j.where}</h3>
                  <div className="ab-step__role">{j.role}</div>
                  <p className="ab-step__text">{j.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-wrap ab-skills" aria-labelledby="ab-skills-title">
          <h2 className="ab-h2 reveal" id="ab-skills-title">
            What I bring
          </h2>

          <div className="ab-skills__grid">
            {SKILLS.map((s, i) => (
              <div key={s.title} className="ab-skill reveal" style={{ "--d": i % 3 }}>
                <h3 className="ab-skill__title">{s.title}</h3>
                {Array.isArray(s.body) ? (
                  s.body.map((line, j) => (
                    <p key={j} className="ab-skill__body">
                      <Rich parts={line} />
                    </p>
                  ))
                ) : (
                  <p className="ab-skill__body">{s.body}</p>
                )}
              </div>
            ))}
          </div>

          <div className="ab-tools reveal">
            <span className="ab-tools__label">Toolbox</span>
            <ul className="ab-tools__list">
              {TOOLBOX.map((t, i) => (
                <li key={t} className={`ab-tool${i === 0 ? " ab-tool--main" : ""}`}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ab-wrap">
          <div className="ab-close reveal">
            <img className="ab-close__photo" src={PROFILE.photo} alt="" />
            <div className="ab-close__text">
              <h2 className="ab-close__title">Let's work together</h2>
              <a className="ab-close__email" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>
            <div className="ab-close__actions">
              <a className="ab-btn ab-btn--primary" href={LINKS.contact}>
                Email me
              </a>
              <a className="ab-btn ab-btn--ghost" href={url("/")}>
                See my work <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

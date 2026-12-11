import { url } from "../base.js";
import "./HomePage.css";
import shreyaPhoto from "../assets/shreya-joshi.jpg";
import voomToday from "../assets/voom-today.webp";
import pelpayHome from "../assets/pelpay-cs/hub.webp";
import pelpayCards from "../assets/pelpay-cs/store.webp";
import pelpayAi from "../assets/pelpay-cs/ai1.webp";
import synrapayLogo from "../assets/synrapay-cs/logo.png";
import voomMark from "../assets/voom-cs/mark.png";
import pelpayIcon from "../assets/pelpay-cs/icon.png";
import synrapayHome from "../assets/synrapay-cs/app-home-1.webp";
import synrapayInsights from "../assets/synrapay-cs/app-insights-1.webp";
import synrapayLink from "../assets/synrapay-cs/app-your-link-is-ready.webp";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/*  Edit these objects to change what the page says.                   */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Shreya Joshi",
  role: "UI/UX Designer | Product Designer",
  location: "Based in India",
  email: "joshishreya10011@gmail.com",
  photo: shreyaPhoto,
  tagline: "UI/UX and Product Designer for fintech, payments and SaaS.",
};

export const LINKS = {
  about: url("/about"),
  contact: url("/contact"),
  linkedin: "https://www.linkedin.com/in/shreya-joshi-5b5458200",
  behance: "https://www.behance.net/shreyajoshi33",
};

const ABOUT = {
  intro: "I turn business requirements into clear user flows and developer-ready UI, mostly for fintech and SaaS teams.",
  facts: [
    ["briefcase", "Currently", "Designer at SynraPay"],
    ["pin", "Based in", "India · remote"],
    ["globe", "Speaks", "English, Hindi, Marathi"],
  ],
  tags: ["Figma", "FigJam", "Photoshop", "Canva", "Claude Design", "HTML5", "CSS3", "JavaScript", "React", "Video editing", "Email design"],
};

const PROJECTS = [
  {
    id: "synrapay",
    area: "t1",
    name: "SynraPay",
    meta: "Checkout, merchant app & dashboard · 118 screens",
    href: url("/work/synrapay"),
    icon: "card",
    logo: synrapayLogo, // full app icon, fills the square
    iconBg: "linear-gradient(135deg, #F51D15, #FA4D09)",
    tint: "#F6F4F1",
    phones: [synrapayHome, synrapayInsights, synrapayLink],
    imageAlt: "SynraPay merchant app: home, insights and a ready payment link",
  },
  {
    id: "voom",
    area: "t2",
    name: "Voom",
    meta: "AI marketing workspace · 71 screens",
    href: url("/work/voom"),
    icon: "sparkle",
    logo: voomMark,
    logoInset: true, // transparent mark, shown on the dark tile below
    iconBg: "#0B0D17",
    tint: "#080A12",
    image: voomToday,
    imageAlt: "Voom Today dashboard",
  },
  {
    id: "pelpay",
    area: "t3",
    name: "PelPay",
    meta: "Money, crypto & cards wallet · 66 screens",
    href: url("/work/pelpay"),
    icon: "wallet",
    logo: pelpayIcon,
    iconBg: "linear-gradient(135deg, #FFA318, #FF5A24)",
    tint: "#F4F3EF",
    phones: [pelpayHome, pelpayCards, pelpayAi],
    imageAlt: "PelPay iOS app: home, cards and Ask PelPay",
  },
];

/* ------------------------------------------------------------------ */
/*  Icons (inline SVG, stroke style)                                   */
/* ------------------------------------------------------------------ */

const ICON_PATHS = {
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
    </>
  ),
  wallet: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h13v4" />
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <path d="M16 13h2" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 5-6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17L17 7M8 7h9v9" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
};

// Open a link in a new tab when it goes to another site.
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

function Icon({ name, size = 22, color = "currentColor", strokeWidth = 2 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Pieces                                                             */
/* ------------------------------------------------------------------ */

function DottedGlobe() {
  return (
    <svg className="intro__deco" aria-hidden="true" viewBox="0 0 300 300">
      <defs>
        <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#1B1B1B" />
        </pattern>
        <radialGradient id="fade" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".9" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="148" fill="#F6F6F4" />
      <circle cx="150" cy="150" r="148" fill="url(#dots)" opacity=".55" />
      <circle cx="150" cy="150" r="148" fill="url(#fade)" />
    </svg>
  );
}

function IntroCard() {
  return (
    <div className="card intro" style={{ "--i": 0 }}>
      <div className="intro__person">
        <img className="intro__avatar" src={PROFILE.photo} alt={PROFILE.name} />
        <div>
          <div className="intro__name">{PROFILE.name}</div>
          <div className="intro__role">{PROFILE.role}</div>
        </div>
      </div>

      <p className="intro__statement">
        Product designer for <b>fintech and SaaS</b>. <b>2+ years</b> designing
        payment infrastructure, dashboards and AI-powered products, from the
        first user flow to <b>developer-ready UI</b>.
      </p>

      <div className="intro__location">{PROFILE.location}</div>
      <DottedGlobe />
    </div>
  );
}

function ProjectTile({ project, index }) {
  return (
    <a className="card tile" href={project.href} style={{ gridArea: project.area, "--i": index + 1 }}>
      <span className="tile__top">
        {project.logo ? (
          <span className={`tile__icon tile__icon--logo${project.logoInset ? " tile__icon--inset" : ""}`} style={project.logoInset ? { background: project.iconBg } : undefined}>
            <img src={project.logo} alt="" />
          </span>
        ) : (
          <span className="tile__icon" style={{ background: project.iconBg }}>
            <Icon name={project.icon} color="#FFFFFF" />
          </span>
        )}
        <span className="tile__go" aria-hidden="true">
          <Icon name="arrowUpRight" size={18} />
        </span>
      </span>

      <span className="tile__media" style={{ background: project.tint }}>
        {project.phones ? (
          <span className="tile__phones" role="img" aria-label={project.imageAlt}>
            {project.phones.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </span>
        ) : project.image ? (
          <img className="tile__screen" src={project.image} alt={project.imageAlt || `${project.name} screen`} />
        ) : (
          <span className="tile__screen tile__screen--empty">{project.name} screen</span>
        )}
      </span>

      <div className="tile__text">
        <div className="tile__name">{project.name}</div>
        <div className="tile__meta">{project.meta}</div>
      </div>
    </a>
  );
}

function ContactBar() {
  return (
    <div className="card contact" style={{ "--i": 5 }}>
      <a className="contact__email" href={`mailto:${PROFILE.email}`}>
        <Icon name="mail" size={24} color="#6B6B6B" strokeWidth={1.6} />
        {PROFILE.email}
      </a>
      <div className="contact__social">
        <a className="contact__icon contact__icon--in" href={LINKS.linkedin} {...external(LINKS.linkedin)} aria-label="LinkedIn">
          <Icon name="linkedin" size={20} strokeWidth={1.8} />
        </a>
        <a className="contact__icon contact__icon--be" href={LINKS.behance} {...external(LINKS.behance)} aria-label="Behance">
          <span aria-hidden="true">Bē</span>
        </a>
      </div>
    </div>
  );
}

function AboutCard() {
  return (
    <div className="card about" style={{ "--i": 6 }}>
      <a className="about__link" href={LINKS.about}>
        About me <Icon name="arrowRight" size={18} />
      </a>

      <img className="about__photo" src={PROFILE.photo} alt={PROFILE.name} />
      <div className="about__hi">Hi, I'm Shreya</div>
      <p className="about__intro">{ABOUT.intro}</p>

      <dl className="about__facts">
        {ABOUT.facts.map(([icon, label, value]) => (
          <div key={label} className="about__fact">
            <span className="about__fact-icon">
              <Icon name={icon} size={16} strokeWidth={1.8} />
            </span>
            <div>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <ul className="about__tags">
        {ABOUT.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <a className="about__story" href={LINKS.about}>
        Read my story <Icon name="arrowRight" size={18} />
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__name">{PROFILE.name}</div>
          <p className="footer__tagline">{PROFILE.tagline}</p>
        </div>

        <div className="footer__cols">
          <nav className="footer__col" aria-label="Work">
            <div className="footer__heading">Work</div>
            {PROJECTS.map((p) => (
              <a key={p.id} href={p.href}>
                {p.name}
              </a>
            ))}
          </nav>
          <nav className="footer__col" aria-label="Explore">
            <div className="footer__heading">Explore</div>
            <a href={LINKS.about}>About me</a>
            <a href={LINKS.linkedin} {...external(LINKS.linkedin)}>LinkedIn</a>
            <a href={LINKS.behance} {...external(LINKS.behance)}>Behance</a>
            <a href={LINKS.contact}>Contact</a>
          </nav>
        </div>
      </div>
      <div className="footer__copy">© {new Date().getFullYear()} {PROFILE.name}</div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div className="home">
      <main className="home__main">
        <section className="bento" aria-label="Introduction and selected work">
          <IntroCard />
          {PROJECTS.map((project, i) => (
            <ProjectTile key={project.id} project={project} index={i} />
          ))}
          <ContactBar />
          <AboutCard />
        </section>

        <div className="cta">
          <a className="cta__button" href={LINKS.contact}>
            Get in touch
            <Icon name="arrowRight" size={20} />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}

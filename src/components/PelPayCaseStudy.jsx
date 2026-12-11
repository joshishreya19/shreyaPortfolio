import { url } from "../base.js";
import { useEffect, useRef } from "react";
import "./PelPayCaseStudy.css";
import markup from "./PelPayCaseStudy.html?raw";

/* ------------------------------------------------------------------ */
/*  PelPay case study (/work/pelpay)                                    */
/*  The page text lives in PelPayCaseStudy.html; edit wording there.    */
/*  Screens live in src/assets/pelpay-cs/. Swap a file, keep its name.  */
/*  Every board is 1440px wide and scaled down to fit narrower screens, */
/*  exactly like the Behance-style design file.                         */
/* ------------------------------------------------------------------ */

const FILES = import.meta.glob("../assets/pelpay-cs/*.{webp,png}", { eager: true, import: "default" });
const ASSET = Object.fromEntries(Object.entries(FILES).map(([path, url]) => [path.split("/").pop(), url]));
const HTML = markup.replace(/(["'])img\/([\w.-]+)\1/g, (_, q, name) => `${q}${ASSET[name] || ""}${q}`);

export default function PelPayCaseStudy() {
  const root = useRef(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "PelPay case study · Shreya Joshi";

    // Scale the 1440px boards to the window width (never above 100%).
    const fit = () => root.current?.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1440));
    fit();
    window.addEventListener("resize", fit);

    // The markup arrives after the browser's own anchor jump, so honour #send-style links here.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });

    return () => {
      window.removeEventListener("resize", fit);
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="pcs" ref={root}>
      <a className="pcs-back" href={url("/")}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Back to work
      </a>
      <main className="stack" dangerouslySetInnerHTML={{ __html: HTML }} />
    </div>
  );
}

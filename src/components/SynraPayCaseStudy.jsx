import { url } from "../base.js";
import { useEffect, useRef } from "react";
import "./SynraPayCaseStudy.css";
import markup from "./SynraPayCaseStudy.html?raw";

/* ------------------------------------------------------------------ */
/*  SynraPay case study (/work/synrapay)                                */
/*  The page text lives in SynraPayCaseStudy.html; edit wording there.  */
/*  Screens live in src/assets/synrapay-cs/. Swap a file, keep its name.*/
/*  The page is a 1440px board scaled down to fit narrower screens.     */
/* ------------------------------------------------------------------ */

const FILES = import.meta.glob("../assets/synrapay-cs/*.{webp,png}", { eager: true, import: "default" });
const ASSET = Object.fromEntries(Object.entries(FILES).map(([path, url]) => [path.split("/").pop(), url]));
const HTML = markup.replace(/(["'])img\/([\w.-]+)\1/g, (_, q, name) => `${q}${ASSET[name] || ""}${q}`)
  .replace(/href="\/([^"]*)"/g, (_, p) => `href="${url("/" + p)}"`);

export default function SynraPayCaseStudy() {
  const root = useRef(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "SynraPay case study · Shreya Joshi";

    // Scale the 1440px board to the window width (never above 100%).
    const fit = () => root.current?.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1440));
    fit();
    window.addEventListener("resize", fit);

    // The markup arrives after the browser's own anchor jump, so honour /work/synrapay#demo here.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });

    return () => {
      window.removeEventListener("resize", fit);
      document.title = prevTitle;
    };
  }, []);

  // Links inside the dashboard mock-ups point to "#"; keep them from jumping to the top.
  // "#demo" style links glide to their section instead.
  const onClick = (e) => {
    const href = e.target.closest("a")?.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    const target = href.length > 1 && document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    }
  };

  return (
    <div className="scs" ref={root}>
      <a className="scs-back" href={url("/")}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Back to work
      </a>
      <div onClick={onClick} dangerouslySetInnerHTML={{ __html: HTML }} />
    </div>
  );
}

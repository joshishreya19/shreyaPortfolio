import { url } from "../base.js";
import { useEffect } from "react";
import "./VoomCaseStudy.css";
import markup from "./VoomCaseStudy.html?raw";

/* ------------------------------------------------------------------ */
/*  Voom case study (/work/voom)                                      */
/*  The page content lives in VoomCaseStudy.html, kept word for word  */
/*  from the design file. Screens live in src/assets/voom-cs/.        */
/* ------------------------------------------------------------------ */

// Every screen in src/assets/voom-cs, keyed by file name ("today.webp" → url).
const FILES = import.meta.glob("../assets/voom-cs/*.{webp,png}", { eager: true, import: "default" });
const ASSET = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split("/").pop(), url])
);
const shot = (name) => ASSET[name] || "";

// Point "assets/xyz.webp" in the markup at the bundled file.
const HTML = markup.replace(/(["'])assets\/([\w.-]+)\1/g, (_, q, name) => `${q}${shot(name)}${q}`);

/* ---------- Interactive flow map data (unchanged from the design) ---------- */
const LANES = ["Onboarding", "Daily loop", "Create & ship", "Supervise", "Prove & recover"];
// id, lane(1-5), col(1-12), actor, title, shot, body, user, mara, decision, fail
const N = [
  ["n1",1,1,"user","Sign up","setup-1","Email and workspace name. No credit card, no channel connection demanded before value is shown.","Creates the workspace","Nothing yet","Which workspace this is","Email already in use returns to sign in with the address kept"],
  ["n2",1,2,"user","Connect channels","setup-1","Each channel card states exactly what publishing to that platform will mean later. Connection is deferred, never demanded.","Picks channels, defers auth","Reads the channel mix","Plan now, connect later","Skipping leaves channels in Not connected; planning still works"],
  ["n3",1,3,"both","Set autonomy","setup-2","The pivotal question, asked in plain language: how much should MARA do on its own? Three positions, each stating its consequence.","Chooses a mode","Explains each consequence","Draft only, draft and schedule, or full autopilot","Reversible at any time from Automations"],
  ["n4",1,4,"user","Describe the brand","setup-8","The voice sample every future draft is measured against. The longest single field in the product, and the most load-bearing.","Writes the brief","Builds the voice profile","What the brand sounds like","Skipping falls back to a neutral voice and a banner on Today"],
  ["n5",1,5,"mara","Workspace ready","setup-done","The reward for nine minutes: a workspace that already has a week in it. The first thing the user sees is work, not an empty product.","Reviews the summary","Drafts the first week","Go to Today, or edit any answer","Nothing publishes until approval, stated on the screen"],

  ["n6",2,6,"mara","Today","today","The only screen designed to be opened without intent. Answers the Sunday question in the first two hundred pixels.","Scans the day","Briefs, flags gaps, reports","What needs me today","Channel problems surface here before they break the queue"],
  ["n7",2,7,"both","Marketing plan","plan-week","MARA&rsquo;s proposed week, editable before any of it becomes a post. The plan is the artefact; posts are its output.","Edits the week","Proposes cadence and themes","Accept, reshape or regenerate the week","Rejecting a slot teaches the voice profile, not just the calendar"],
  ["n8",2,8,"user","Calendar","calendar-day","Week and month views. Clicking a day card opens its schedule in place rather than navigating away.","Moves and reschedules","Keeps conflicts out","When each piece goes out","Double-booked slots warn before saving, not after"],

  ["n9",3,7,"both","Compose","create-preview","Opened from a plan gap, pre-filled with MARA&rsquo;s idea for that slot, so planning and drafting are never separate tasks.","Writes or edits","Drafts, shortens, suggests","What this post actually says","Draft autosaves; offline edits are kept on the device"],
  ["n10",3,8,"user","Preview per channel","create-preview","One post rendered as each platform will actually show it, so the word approve means something concrete.","Checks each channel","Adapts per channel","Does this look right everywhere","Unsupported format for a channel is shown, not silently dropped"],
  ["n11",3,9,"user","Fix validation","create-errors","Per-channel rules checked before scheduling: caption length, aspect ratio, link policy. Every error names the channel it belongs to.","Fixes each issue","Offers a shorter version","Fix, or drop that channel","Scheduling stays disabled until the blocking errors clear"],
  ["n12",3,10,"both","Schedule","create-schedule","Time, channels and campaign confirmed in one step, with MARA&rsquo;s recommended slot pre-selected and overridable.","Confirms or overrides","Recommends the slot","When, and under whose approval","Expired token at send time pauses that channel and notifies"],

  ["n13",4,9,"user","Approvals","approvals","The product&rsquo;s highest-traffic screen. Batch review, per-channel preview, and a visible record of who approved what.","Approves, edits, rejects","Waits","Does this go out","Rejection returns the piece to drafts with the note attached"],
  ["n14",4,10,"mara","MARA hub","mara-hub","The AI&rsquo;s own page: what it did this week, what it is planning, and what it needs a decision on.","Reads and decides","Reports and asks","What to delegate next","Every entry links to the thing it changed"],
  ["n15",4,11,"both","Automations","automation","The autonomy dial from setup, now with a log of everything done under that permission. Pausing is one click and takes effect immediately.","Raises or pauses","Operates within the rules","How much rope MARA gets","Pausing holds the queue; nothing is cancelled"],

  ["n16",5,11,"user","Content library","content-all","One library, four states: drafts, scheduled, published, archived. Published means the platform confirmed it, not that Voom sent it.","Searches and reuses","Tags and files","What exists already","Failed items are listed with the reason, never hidden"],
  ["n17",5,12,"mara","Performance","performance","A read-back in plain language, with the chart underneath for anyone who wants it. Feeds next week&rsquo;s plan automatically.","Reads one sentence","Summarises and learns","What to do more of","Thin data is labelled thin rather than extrapolated"],
  ["n18",5,9,"mara","Channel failure","channels-failed","Names the platform, the cause and the fix. No generic error, no silent retry, no post lost without a trace.","Reconnects","Pauses that queue","Fix now or keep planning","Routes back into the connect step rather than a dead end"],

  ["n19",4,12,"user","Campaigns","campaigns","Longer-lived containers that group a season of posts, so performance can be read at the level decisions are actually made.","Groups and reviews","Attributes results","Did this campaign work","A campaign with no published posts reads as planned, not failed"],
  ["n20",3,11,"user","Mobile compose","mobile-compose","The companion does the two things people do away from a desk: approve, and post something in the moment.","Posts in the moment","Drafts on request","Ship it now","Offline posts queue and send when the device reconnects"],
  ["n21",1,6,"user","Settings","settings-mara","Every answer from setup lives here, editable, with the consequence of each change stated next to it.","Changes an answer","Re-reads the profile","Change the brand, not the plan","Changing voice does not rewrite already-approved content"],
  ["n22",5,10,"both","Plans & billing","plans","Credits, seats and limits, shown against what the workspace actually used rather than a feature matrix.","Upgrades or stays","Reports usage","Is this worth it","Hitting a limit pauses generation, never publishing"],
];
const E = [
  ["n1","n2"],["n2","n3"],["n3","n4"],["n4","n5"],["n5","n6"],
  ["n6","n7"],["n7","n8"],["n7","n9"],["n9","n10"],["n10","n11"],["n11","n12"],
  ["n12","n13"],["n13","n16"],["n16","n17"],["n6","n14"],["n14","n15"],["n15","n19"],
  ["n12","n20"],["n6","n21"],["n15","n22"],
  ["n6","n18","edge"],["n18","n2","edge"],
];

/** Builds the flow map and wires its controls. Returns a cleanup function. */
function mountFlowMap() {
  const $ = (id) => document.getElementById(id);
  const lanes = $("fxlanes"), wires = $("fxwires"), track = $("fxtrack"), gutter = $("fxgutter");
  if (!lanes) return () => {};
  const ctl = new AbortController();
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn, { signal: ctl.signal });

  const narrow = window.matchMedia("(max-width:700px)").matches;
  const COLW = narrow ? 148 : 182, LANEH = narrow ? 100 : 110, PAD = narrow ? 92 : 140;
  const byId = {}; N.forEach((n) => { byId[n[0]] = n; });
  const made = []; // everything we add, so cleanup can remove it

  lanes.style.setProperty("--colw", COLW + "px");
  lanes.style.setProperty("--laneh", LANEH + "px");
  lanes.style.width = (PAD + 12 * COLW) + "px";
  gutter.style.width = PAD + "px";
  const pos = (n) => ({ x: PAD + (n[2] - 0.5) * COLW, y: (n[1] - 0.5) * LANEH });

  // lane rules + labels
  LANES.forEach((l, i) => {
    const r = document.createElement("div");
    r.className = "fxlane-rule"; r.style.top = ((i + 1) * LANEH) + "px"; lanes.appendChild(r); made.push(r);
    if (i % 2 === 1) {
      const t = document.createElement("div"); t.className = "fxlane-tint";
      t.style.top = (i * LANEH) + "px"; t.style.height = LANEH + "px"; lanes.appendChild(t); made.push(t);
    }
    const lb = document.createElement("div");
    lb.className = "fxlane-label"; lb.style.top = ((i + 0.5) * LANEH) + "px"; lb.textContent = l;
    gutter.appendChild(lb); made.push(lb);
  });

  // wires
  const ns = "http://www.w3.org/2000/svg";
  wires.setAttribute("viewBox", "0 0 " + (PAD + 12 * COLW) + " " + (5 * LANEH));
  wires.setAttribute("preserveAspectRatio", "none");
  E.forEach((e) => {
    const a = pos(byId[e[0]]), b = pos(byId[e[1]]), back = b.x <= a.x;
    const p = document.createElementNS(ns, "path"); let d;
    if (back) {
      const midY = Math.min(a.y, b.y) - 54;
      d = "M " + a.x + " " + (a.y - 28) + " C " + a.x + " " + midY + ", " + b.x + " " + midY + ", " + b.x + " " + (b.y - 28);
    } else {
      const hw = narrow ? 67 : 75; const a1 = a.x + hw, b1 = b.x - hw, mx = (a1 + b1) / 2;
      d = "M " + a1 + " " + a.y + " C " + mx + " " + a.y + ", " + mx + " " + b.y + ", " + b1 + " " + b.y;
    }
    p.setAttribute("d", d); p.setAttribute("fill", "none");
    p.setAttribute("stroke", e[2] === "edge" ? "rgba(126,137,161,.75)" : "rgba(112,71,255,.42)");
    p.setAttribute("stroke-width", "1.6");
    if (e[2] === "edge") p.setAttribute("stroke-dasharray", "5 5");
    p.setAttribute("data-from", e[0]); p.setAttribute("data-to", e[1]);
    wires.appendChild(p); made.push(p);
  });

  // nodes
  const els = {};
  N.forEach((n, i) => {
    const b = document.createElement("button");
    b.className = "fxnode"; b.type = "button"; b.dataset.id = n[0]; b.dataset.i = i;
    const p = pos(n);
    b.style.left = p.x + "px"; b.style.top = p.y + "px";
    const col = n[3] === "user" ? "#21BDEA" : (n[3] === "mara" ? "#7047FF" : "#D940E9");
    b.innerHTML = '<span class="k"><i style="background:' + col + '"></i>' + String(i + 1).padStart(2, "0") + '</span><span class="t">' + n[4] + "</span>";
    on(b, "click", () => sel(i, true));
    lanes.appendChild(b); els[n[0]] = b; made.push(b);
  });

  let cur = -1, timer = null;
  const playBtn = document.querySelector('.vcs [data-act="play"]');

  function sel(i, scroll) {
    if (i < 0) i = N.length - 1; if (i >= N.length) i = 0;
    cur = i; const n = N[i];
    Object.keys(els).forEach((k) => els[k].classList.remove("on"));
    els[n[0]].classList.add("on");
    Array.prototype.forEach.call(wires.children, (p) => {
      const act = p.dataset.from === n[0] || p.dataset.to === n[0];
      p.setAttribute("stroke-width", act ? "2.6" : "1.6");
      p.setAttribute("stroke", act ? "#D940E9" : (p.getAttribute("stroke-dasharray") ? "rgba(126,137,161,.75)" : "rgba(112,71,255,.42)"));
    });
    $("fxImg").src = shot(n[5] + ".webp"); $("fxImg").alt = n[4] + " screen";
    $("fxPhase").textContent = LANES[n[1] - 1];
    $("fxIdx").textContent = String(i + 1).padStart(2, "0") + " / " + String(N.length).padStart(2, "0");
    $("fxTitle").textContent = n[4];
    $("fxBody").innerHTML = n[6];
    $("fxUser").textContent = n[7]; $("fxMara").textContent = n[8];
    $("fxDec").textContent = n[9]; $("fxFail").textContent = n[10];
    if (scroll !== false) {
      const p = pos(n);
      track.scrollTo({ left: Math.max(0, p.x - track.clientWidth / 2 - 40), behavior: "smooth" });
    }
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    playBtn.querySelector(".lb").textContent = "Walk the flow"; playBtn.querySelector(".ic").innerHTML = "&#9654;";
  }
  function play() {
    if (timer) { stop(); return; }
    playBtn.querySelector(".lb").textContent = "Pause"; playBtn.querySelector(".ic").innerHTML = "&#9612;&#9612;";
    sel(cur < 0 ? 0 : cur + 1);
    timer = setInterval(() => { if (cur >= N.length - 1) { stop(); return; } sel(cur + 1); }, 2600);
  }
  on(playBtn, "click", play);
  on(document.querySelector('.vcs [data-act="prev"]'), "click", () => { stop(); sel(cur - 1); });
  on(document.querySelector('.vcs [data-act="next"]'), "click", () => { stop(); sel(cur + 1); });
  on($("fx"), "keydown", (ev) => {
    if (ev.key === "ArrowRight") { ev.preventDefault(); stop(); sel(cur + 1); }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); stop(); sel(cur - 1); }
  });
  sel(0, false);
  track.scrollLeft = 0;

  return () => {
    ctl.abort();
    if (timer) clearInterval(timer);
    made.forEach((el) => el.remove());
  };
}

export default function VoomCaseStudy() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Voom case study · Shreya Joshi";
    const cleanup = mountFlowMap();
    // The markup arrives after the browser's own anchor jump, so honour #c10-style links here.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    return () => { cleanup(); document.title = prevTitle; };
  }, []);

  return (
    <div className="vcs">
      <a className="vcs-back" href={url("/")}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to work
      </a>
      <main dangerouslySetInnerHTML={{ __html: HTML }} />
    </div>
  );
}

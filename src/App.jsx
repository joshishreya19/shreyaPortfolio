import { BASE } from "./base.js";
import HomePage from "./components/HomePage.jsx";
import VoomCaseStudy from "./components/VoomCaseStudy.jsx";
import PelPayCaseStudy from "./components/PelPayCaseStudy.jsx";
import SynraPayCaseStudy from "./components/SynraPayCaseStudy.jsx";
import ContactPage from "./components/ContactPage.jsx";
import AboutPage from "./components/AboutPage.jsx";

// Simple path-based routing. Add a line here for each new page.
const ROUTES = {
  "/work/voom": VoomCaseStudy,
  "/work/pelpay": PelPayCaseStudy,
  "/work/synrapay": SynraPayCaseStudy,
  "/contact": ContactPage,
  "/about": AboutPage,
};

export default function App() {
  // Strip the deploy sub-folder (BASE) so routes match on any host.
  const path = ("/" + window.location.pathname.slice(BASE.length)).replace(/\/+$/, "") || "/";
  const Page = ROUTES[path] || HomePage;
  return <Page />;
}

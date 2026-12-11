// The site may be served from a sub-folder (e.g. GitHub Pages: /shreyaPortfolio/).
// Use url("/about") for every internal link so it works in both places.
export const BASE = import.meta.env.BASE_URL;
export const url = (path) => BASE + path.replace(/^\//, "");

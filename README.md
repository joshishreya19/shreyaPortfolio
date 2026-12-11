# Shreya Joshi portfolio: home page (React)

The bento-grid home page as a React component, set up with Vite.

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173). `npm run build` makes a production build in `dist/`.

## Files

- `src/components/HomePage.jsx`: the page. All the text, links and projects sit in the `PROFILE`, `LINKS` and `PROJECTS` objects at the top.
- `src/components/HomePage.css`: the styles. Colours and sizes are CSS variables on `.home`.
- `src/assets/`: Shreya's photo and the Voom screen.

## Voom case study (`/work/voom`)

- `src/components/VoomCaseStudy.html`: all the page text and layout, as plain HTML (22 chapters). Edit wording here. Images are written as `assets/<name>.webp` and resolve to files in `src/assets/voom-cs/`.
- `src/components/VoomCaseStudy.jsx`: loads that HTML, adds the "Back to work" link, and runs the interactive user-flow map (chapter 10). The map's stops and their text are in the `N` list.
- `src/components/VoomCaseStudy.css`: the styles, all scoped under `.vcs`. Fonts are Outfit and JetBrains Mono.
- `src/assets/voom-cs/`: the screens. To swap one, replace the file and keep its name.
- "Open the prototype" in chapter 19 links to the prototype artifact; change its `href` in the HTML to point to a Figma prototype instead.
- Routing is a small path lookup in `src/App.jsx`. When you deploy, set the host to serve `index.html` for every path (on Netlify, a `_redirects` file with `/* /index.html 200`; on Vercel, a rewrite to `/index.html`), or `/work/voom` will 404 on refresh.

## PelPay case study (`/work/pelpay`)

- `src/components/PelPayCaseStudy.html`: all the page text and layout (fixed 1440px boards, scaled down to fit smaller screens). Images are written as `img/<name>` and resolve to files in `src/assets/pelpay-cs/`.
- `src/components/PelPayCaseStudy.jsx`: loads that HTML, adds the "Back to work" link and does the scaling.
- `src/components/PelPayCaseStudy.css`: the styles, all scoped under `.pcs`. Fonts are Unbounded, Archivo and IBM Plex Mono.
- The "View the Figma prototype" button (board 22) points to `#`. Put your Figma link in its `href` in the HTML.

## Favicon

`public/favicon-32.png`, `public/favicon-192.png` and `public/apple-touch-icon.png` are cropped from `src/assets/shreya-joshi.jpg` and linked in `index.html`.

## Contact page (`/contact`)

- `src/components/ContactPage.jsx` and `ContactPage.css`: the page layout (intro, email with Copy, LinkedIn and Behance, tips).
- `src/components/ContactForm.jsx` and `ContactForm.css`: the form. To have messages emailed to you, get a free access key at https://web3forms.com and paste it into `ACCESS_KEY`. Until then, Send opens the visitor's email app with the message filled in.
- Every "Get in touch" and "Contact" link on the site points here. The phone number is not shown anywhere.

## About page (`/about`)

- `src/components/AboutPage.jsx` and `AboutPage.css`. All the text lives in the constants at the top of the file: `FACTS`, `STORY`, `JOURNEY`, `SKILLS` and `TOOLBOX`.
- Two of the three story images are placeholders. To add a photo, import it and set `image` on that row of `STORY`.
- The home page "About me" card reads from `ABOUT` in `HomePage.jsx`, and both its links go to `/about`.

## Things to fill in

- **Project screens:** SynraPay, PelPay and ePay.me show a placeholder box. Put a screenshot in `src/assets/`, import it at the top of `HomePage.jsx`, and set that project's `image` to it (as Voom does).
- **LinkedIn and Behance:** replace the `#` in `LINKS`.
- **Case study and About links:** the project tiles point to `/work/synrapay` and so on, and About points to `/about`. Change the `href` values to match your routes. If you use React Router, swap the `<a href>` tags for `<Link to>`.

## Using it in an existing React app

Copy `src/components/HomePage.jsx`, `src/components/HomePage.css` and `src/assets/` into your project, then render `<HomePage />`. Add the Plus Jakarta Sans font link from `index.html` to your page head.

## SynraPay case study

- Route: `/work/synrapay` → `src/components/SynraPayCaseStudy.jsx`.
- Wording lives in `src/components/SynraPayCaseStudy.html`; styles in `SynraPayCaseStudy.css` (every rule scoped to `.scs`).
- Screens live in `src/assets/synrapay-cs/`. To swap one, replace the file and keep its name.
- Product demo: YouTube video embedded in the `#demo` section (hero button links there). Change the video id `mgvJbpqWJYQ` in the HTML to swap it.
- Still to fill in: the Timeline value in the hero and the three Outcome metrics (`[YOUR TIMELINE]`, `[X%]`, `[X min]`).

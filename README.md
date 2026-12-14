# STOC General Meeting 2027

Website for the STOC General Meeting 2027 (28–30 July 2027, RBWH Education Centre, Brisbane). Plain HTML, CSS and JavaScript, no dependencies.

- Live site: https://genomicsmachinelearning.github.io/stoc-2027-website/
- Most content (agenda, speakers, committee, registration link) is in `content.json`.
- Run locally with `npm run dev`. Every push to `main` builds and deploys the site through GitHub Actions.
- Photo credits and licences: `docs/asset-sources.md`. Photos are not covered by a blanket licence for reuse.

The structure draws on the 2026 meeting website, https://www.stocgeneralmeeting.com/. The design keeps the green brand direction and is rebuilt around Brisbane photography, large headlines and a clear hierarchy.

## Confirmed facts and content limits

- Confirmed: the year 2027, Brisbane, and a new layout that keeps the green brand.
- Confirmed by the organisers (updated 2026-12-14): the dates, 28–30 July 2027 (Wednesday to Friday), and the venue, RBWH Education Centre, Brisbane. The earlier dates (19–21 July) and venue (Brisbane Convention and Exhibition Centre) no longer apply. Also confirmed: the preliminary agenda (six sessions over Days 1–2, closed-door workshops on Day 3), seven organising committee members with short bios, and six speakers.
- Still to be confirmed: daily times, recommended accommodation, the official theme, further speakers, a photo of Bicheng Yang, sponsors, ticket prices, the registration platform and an official contact email.
- The agenda is preliminary and shows "Time TBA". Committee members without a photo are shown as initials. To replace them, put the image path in `committee[].photo` in `content.json`, for example `assets/committee/quan-nguyen.jpg`.
- The Speakers section lists confirmed speakers and fills the remaining places with TBA cards.
- The 2026 website is an external reference only. This project has no access to that site or its domain.
- No separate domain has been bought, and the original meeting website has not been switched over.

## Hosting

The site is hosted on GitHub Pages: https://genomicsmachinelearning.github.io/stoc-2027-website/

After a push to `main`, `.github/workflows/pages.yml` builds and deploys the site, usually within a minute or two. The page still shows the preview bar and carries `noindex`, so search engines will not list it. `noindex` is not password protection: anyone with the link can open the site.

The earlier ChatGPT Sites review version is no longer updated.

## Updating the Claude artifact

Run `npm run build:artifact` to create `dist-artifact/`, with the CSS, fonts and scripts inlined and `content.json`, the logo and the photos alongside. Publish it to the same artifact link.

## Running locally

You need Node.js. There are no third-party dependencies, so `npm install` is not required.

```sh
npm run dev
```

Open http://127.0.0.1:4173. This is a local preview address that other people cannot use to reach your computer.

If port 4173 is taken, use `PORT=4174 npm run dev`. Refresh the browser after editing a file.

Open the site through the local server, not by double-clicking the HTML file. The agenda and people are loaded with a same-origin `fetch`, which does not work over `file://`.

## What to edit

| File | Contents |
|---|---|
| `index.html` | Page structure, hero text, Brisbane introduction, footer and static meeting details |
| `styles.css` | Colours, fonts, and desktop, tablet and mobile layouts |
| `content.json` | Event details, agenda, speakers, committee and registration settings |
| `app.js` | Agenda, people cards, pop-ups and their text, and mobile navigation |
| `assets/` | Local images, fonts, logo and favicon |
| `docs/launch-and-domain-guide.md` | Buying a domain, hosting, DNS, going live and later updates |
| `docs/asset-sources.md` | Image and font sources, and the permissions to confirm before the official launch |

There is no admin interface. If several non-technical people need to maintain the site later, a CMS can be added.

`event` in `content.json` records the current facts. Dates and venue also appear in `index.html` and in the pop-up text in `app.js`, so change them there too. Registration settings are in the `registration` object described below.

## Agenda and registration

- The agenda anchor is `#agenda`. The programme is in `programme.day1`, `day2` and `day3` in `content.json`. An item whose `kind` is `social` or `workshop` shows its `tag`. The committee anchor is `#committee` and the venue anchor is `#venue`.
- The Register button at the top of the page is the only one on the site. It currently jumps to the registration details at `#register`. Once `registration.status` is `open` and `externalUrl` holds an HTTPS address, the button opens the official registration platform directly. The site collects no information.
- The sponsors anchor is `#sponsors`. This was the Community section and now keeps only the partnership row.

Registration is set in `content.json`:

```json
"registration": {
  "status": "coming_soon",
  "externalUrl": null,
  "apiEndpoint": null
}
```

When the registration platform is confirmed, set `status` to `open` and `externalUrl` to its HTTPS address. If the address is missing or invalid, or registration is not open, the button keeps linking to the registration details on the page.

`apiEndpoint` is reserved for a possible custom form and makes no requests today. Add the fields, submission, success and error messages and any server logic once the interface is defined. Never put an API key in this public JSON file.

## Interactions

- Navigation and section anchors.
- Mobile navigation that opens and closes, and closes after a selection.
- Agenda day tabs for Days 1–3, with support for the arrow keys, Home and End.
- Agenda sessions that expand to show details and confirmed speakers.
- Speaker and committee cards that link to profile pages.
- Registration details, status and a connection point for an external registration link.
- Pop-ups for the agenda, travel, sponsorship, contact details, image credits and privacy.
- Keyboard focus handling and Escape to close, through the native dialog element.
- Support for the reduced-motion preference.

The site shows registration status only. It does not collect registrations or payments, and it has no analytics scripts, cookies, browser storage or submission forms. Images and fonts are stored in the project.

## Building for deployment

```sh
npm run build
```

This creates `dist/`, the static site. GitHub Actions runs the same command on every push to `main`. To host on Cloudflare Pages instead, use:

- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave empty

`dist/` is build output. Edit the source files, not this folder.

## Before the official launch

1. Finalise the content, and check every year, date, organisation name and affiliation.
2. Confirm permission to use the photos of people.
3. Add the confirmed registration link, and check registration, prices, deadlines and confirmation emails.
4. Settle the privacy notice, analytics approach and contact details.
5. Remove the preview bar and demo notes, or keep a "coming soon" status that matches the actual stage.
6. Remove `noindex` from the HTML, allow indexing in `robots.txt`, and delete the `X-Robots-Tag` line in `_headers`. Change all three together.
7. Add a canonical URL, full share-image URLs and a sitemap for the final domain, and add Event structured data.
8. Test on real phones, tablets and computers, including images, external links, HTTPS and the redirect between the root domain and `www`.

`noindex` only limits search indexing and does not replace access control. The site has no user accounts.

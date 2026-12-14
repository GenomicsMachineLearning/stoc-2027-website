# QA log

Date: 2026-10-27. This log covers the first demo. The site has changed since then, and later checks are not recorded here.

## Agenda and registration update

- Added clear Agenda and Register anchor links to the navigation.
- Replaced the agenda with Session / Time TBA placeholders. Switching to Day 02 and the four placeholder items were checked.
- The separate Register section states that registration is not open, and its button is disabled by default.
- No horizontal overflow at page widths of 1440px, 768px and 390px. The registration area was reviewed on desktop and mobile.
- No browser errors or warnings. The JavaScript syntax check and the static build passed.
- `content.json` reserves `registration.status`, `externalUrl` and `apiEndpoint`. No real registration or API request was made.
- Updated screenshots: `qa/agenda-1440.jpg`, `qa/register-1440.jpg` and `qa/register-390.jpg`.

The checks for the first version follow.

## Browser checks

| Item | Result |
|---|---|
| Desktop, 1440 × 1000 | Hero, agenda and speakers display correctly, with no horizontal overflow |
| Tablet, 768 × 1024 | Home page and responsive navigation display correctly, with no horizontal overflow |
| Mobile, 390 × 844 | Hero, navigation, agenda and pop-ups display correctly, with no horizontal overflow |
| Images | Loaded, with no broken files |
| Day 01 / Day 02 | The panel and selected state are correct after switching |
| Agenda details | Expand and show the matching content |
| Agenda keyboard control | ArrowRight switches to Day 02 |
| Mobile navigation | Opens and closes correctly. The close icon was fixed |
| Registration and information pop-ups | Checked: registration, consortium, agenda, committee, speakers, travel, sponsorship, contact, preview, assets and privacy |
| Escape and focus | Focus returns to the button that opened the pop-up |
| Console | No errors or warnings during the check |

## Build and server

- The local server returned HTTP 200.
- `node --check app.js` passed.
- `npm run build` passed and created the static `dist/` folder.
- Real registration, payment, domain purchase and public release were not tested.
- Real devices, networks in different regions and full cross-browser compatibility have not been tested.

## Screenshots

- `qa/desktop-1440.jpg`
- `qa/desktop-full.jpg`
- `qa/mobile-390.jpg`

The screenshots were used to check this version of the demo. They are kept locally and are not part of the repository or the deployed site.

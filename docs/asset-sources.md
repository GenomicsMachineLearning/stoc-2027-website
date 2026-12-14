# Asset and content sources

## Reference site

https://www.stocgeneralmeeting.com/

The 2026 meeting structure, research areas, and past speakers' names and affiliations come from this site. The 2027 Brisbane details were supplied by the organisers. Other 2027 copy is design placeholder text, not an official arrangement.

## Brisbane photographs (updated 2026-12-14)

All photos are cropped and resized. The "Image credits" pop-up on the site carries the credits and licence links and must stay in place after launch.

| Local file | Used for | Subject | Author | Licence | Original page |
|---|---|---|---|---|---|
| `assets/hero-river.jpg` | Hero background | Aerial view of a bend in the Brisbane River and the City Botanic Gardens | jimmy LIANG | Unsplash License | https://unsplash.com/photos/i_nhFN0OhlQ |
| `assets/southbank-promenade.jpg` | Venue section, lower left | Tree-lined riverside promenade at South Bank | Kgbo | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Promenade_along_the_river,_South_Bank_Parklands_,_Brisbane,_2020.jpg |
| `assets/rbwh-entrance.jpg` | Venue section, main image | Main entrance of the Royal Brisbane and Women's Hospital, February 2023 (Herston Health Precinct) | Kgbo | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Royal_Brisbane_and_Women%27s_Hospital_Main_Entrance,_2023.jpg |
| `assets/koala.jpg` | Venue section, lower right | Koala at Lone Pine Koala Sanctuary | Kgbo | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Koalas_at_Lone_Pine_Koala_Sanctuary,_January_2020,_01.jpg |

- On 2026-12-14 the venue changed to the RBWH Education Centre (Block 1, RBWH, Herston QLD 4029), and the convention centre photo was retired. The current photo shows the hospital's main entrance, not the Education Centre itself. For photos of the venue, contact RBWH-Education-Centre@health.qld.gov.au.
- The koala was photographed at Lone Pine Koala Sanctuary in Brisbane's south-west, not at South Bank.
- The Unsplash License allows free commercial use and does not require credit, but the site names the photographer anyway. CC BY-SA requires credit and a licence notice, and edited images keep the same licence.
- No longer used: the Unsplash city skyline (Brisbane Local Marketing), the Grand Arbour, the kangaroo and the convention centre.
- If the organisers have their own photos, or venue photos approved by RBWH, replace the files of the same name.

## Confirmed 2027 speakers (2026-11-13)

The organisers supplied the list. Photos come from public pages of the speakers' institutions, academies or past conferences, or from Wikimedia Commons, and are cropped to 4:5 portraits. Before the official launch, ask each speaker to confirm the photo or supply one. Speaker data is in `speakers` in `content.json`. The `session` field matches a session in the agenda, which then lists its speakers automatically.

| Speaker | Session | Institution | Photo source | Name links to |
|---|---|---|---|---|
| Dr Liang Wu | 01 STOC Cancer | BGI-Research | BGI interview (2023) https://en.genomics.cn/news-6590.html | Same page |
| Prof Rajeev Varshney | 02 STOC Plant | Murdoch University | Wikimedia Commons, by Comms1984, CC BY-SA 4.0 (credit required) https://commons.wikimedia.org/wiki/File:Rajeev_K_Varshney_Feb_2021.jpg | https://researchportal.murdoch.edu.au/esploro/profile/rajeev_varshney/overview?institution=61MUN_INST |
| Emeritus Prof Robert Henry | 02 STOC Plant | The University of Queensland | VinUniversity profile https://vinuni.edu.vn/people/robert-henry/ | https://about.uq.edu.au/experts/1005 |
| Dr Jan Mulder | 03 STOC Neuro | Karolinska Institutet | VIB Conferences speaker page (2019) https://www.vibconferences.be/speaker/jan-mulder | https://ki.se/en/people/jan-mulder |
| Prof George Fu Gao | 04 STOC Infection | Institute of Microbiology, CAS | Royal Society profile (351×351, white space added at the top) https://royalsociety.org/people/george-gao-9377 | https://www.hkias.cityu.edu.hk/en/our-people/senior-fellows/professor-george-fu-gao |
| Dr Piero Carninci | 05 HGP2 | Human Technopole | Human Technopole profile https://humantechnopole.it/en/people/piero-carninci/ | Same page |

- Liang Wu's title comes from a 2023 BGI interview and may have changed. Check it before launch.
- Robert Henry is Affiliate Faculty at VinUniversity. The site gives his institution as UQ.

## Committee photos and profile links (updated 2026-12-14)

Unless noted otherwise, photos come from members' official institutional pages and are used to introduce the organising committee. Before the official launch, ask each member to confirm the photo or supply one they prefer.

| Member | Photo | Source | Name links to |
|---|---|---|---|
| A/Prof Quan Nguyen | `assets/committee/quan-nguyen.jpg` | QIMR Berghofer lab page | https://www.qimrb.edu.au/about/our-people/associate-professor-quan-nguyen |
| Dr Bicheng Yang | None yet, shown as initials | No official photo found | https://global-mgitech.com/resources/customer-experience-centre/anz-cec/ (MGI ANZ Customer Experience Centre; no personal page found) |
| Dr Naga Bandari | `assets/committee/naga-bandari.jpg` | NCSTAR team page | https://www.qimrb.edu.au/ncstar/ncstar-our-team |
| Dr Lipin Loo | `assets/committee/lipin-loo.jpg` (the original is only 180×180, so it looks slightly soft) | University of Sydney profile | https://profiles.sydney.edu.au/lipin.loo |
| Dr Raymond Yip | `assets/committee/raymond-yip.jpg` | Official headshot, supplied by the organisers on 2026-12-14 | https://findaresearcher.wehi.edu.au/yip.r |
| Dr Chaoyi Li | `assets/committee/chaoyi-li.jpg` | NCSTAR team page | https://www.qimrb.edu.au/ncstar/ncstar-our-team |
| Dr Prakrithi Pavithra | `assets/committee/prakrithi-pavithra.jpg` | NCSTAR team page | https://www.qimrb.edu.au/ncstar/ncstar-our-team |

To add a photo, put it in `assets/committee/` and set the member's `photo` path in `content.json`. The build scripts include it automatically.

## 2026 reference material

These files come from the original site's Wix CDN and were only for a clearly labelled look back at past meetings. They are not used on the site or included in this repository. Confirm usage rights and personal details with the organisers before publishing any of them.

| Local file | Original URL |
|---|---|
| `assets/meeting-2026.jpg` | https://static.wixstatic.com/media/240533_10cfb7575a204af99fdd2108f8dcecdc~mv2.jpg |
| `assets/andreas-keller.png` | https://static.wixstatic.com/media/240533_02fc803cb6844d6492c9f24b7c20262e~mv2.png |
| `assets/florent-ginhoux.png` | https://static.wixstatic.com/media/240533_c1193278a34f4c6494b97ea0f6166dcb~mv2.png |
| `assets/jovan-tanevski.png` | https://static.wixstatic.com/media/240533_7d13a73c694e442495e08fb71071db14~mv2.png |
| `assets/mathias-uhlen.png` | https://static.wixstatic.com/media/240533_774c47d44d634e858eba785cd237f7d6~mv2.png |

`meeting-2026.jpg` was reduced to 1500px on its longest side to save bandwidth. The portrait PNGs keep the designed backgrounds of the originals.

## Fonts and logo

- Manrope: headings and main typography. https://fonts.google.com/specimen/Manrope
- DM Sans: body text and interface. https://fonts.google.com/specimen/DM+Sans
- Both fonts were downloaded from Google Fonts and are stored in `assets/`, so visitors make no requests to Google's font servers.
- The SIL Open Font License texts are stored alongside the fonts in `assets/`.
- The organisers supplied the official STOC logo on 2026-11-13 as a single-colour image with a transparent background. `assets/stoc-logo.png` is the original colour, #003f37, and `assets/stoc-logo-light.png` is a light version for dark backgrounds. `assets/favicon.png` and `assets/apple-touch-icon.png` use the striped O from the logo. The site's main colour, `--green`, was changed to #003f37 to match.

# Hosting and domain guide

Written 2026-10-27, updated 2026-12-14. The organisers cannot manage the existing `stocgeneralmeeting.com` domain, so this project plans to use a new one. The existing website stays as it is.

## Current status

The site is at https://stocgm3.com/, hosted on GitHub Pages, and deploys automatically from `main`. It became the official website on 2026-12-14: the preview notes and search-indexing limits were removed. The domain `stocgm3.com` was registered with GoDaddy on 2026-12-15 and connected to GitHub Pages: A and AAAA records for the root domain point to GitHub, and `www` is a CNAME to `genomicsmachinelearning.github.io`. Guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

The steps below describe the original plan, which uses Cloudflare Pages. It remains an alternative.

## Original plan

**New domain + GitHub source repository + static hosting on Cloudflare Pages.**

The site is plain HTML, CSS and JavaScript, with no paid template and no special runtime. It could also be hosted on Sites with a custom domain. In that case, check account permissions, costs and public access settings separately, because the free terms of Pages do not apply to Sites.

A domain is the website's address. Hosting is the service that stores and serves the website. Buying a domain does not put the site online by itself.

## Step 1: Choose a name, then buy it

Example names to discuss:

- `stoc2027.org`
- `stoc2027.com`
- `stoc2027brisbane.com`

These are naming examples only. Their availability has not been checked, and they do not imply that the organisers have approved the use of the name. If future meetings will use the same website, consider a domain without a year and keep this meeting's content under `/2027/`.

Search through [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/), or use a reliable registrar the organisers already have.

When buying:

1. Once the committee has agreed on the final name, check whether it is available.
2. Compare the first-year price, renewal price and registration period, and check whether it is a premium domain.
3. Register it with an account and contact email that the organisers control long term, so that it is not held only by a temporary contractor.
4. Have the owner complete the payment and any agreements and verify the email address. Record the expiry date and arrange renewal.

Cloudflare Registrar charges the registry and ICANN cost price. Domains registered there must use Cloudflare nameservers.

Official steps: https://developers.cloudflare.com/registrar/get-started/register-domain/

Official overview: https://developers.cloudflare.com/registrar/

## Step 2: Deploy a test version

Put the project in a GitHub repository that the committee can manage. Upload only this project, not unrelated research files from a parent folder or a whole personal workspace.

In the Cloudflare Workers & Pages dashboard, create a Pages project and connect the repository:

- Build command: `npm run build`
- Output directory: `dist`
- Root directory: set according to the repository layout

The build gives you a platform address. Check the images, mobile navigation, agenda, files and pop-ups there first.

By default, anyone who knows the address can open a Pages preview deployment, and `noindex` does not make it private. For an internal review, configure access control as well, or keep using the local version until you are ready to publish.

Official Git integration guide: https://developers.cloudflare.com/pages/get-started/git-integration/

Official preview guide: https://developers.cloudflare.com/pages/configuration/preview-deployments/

## Step 3: Connect the domain and HTTPS

In the Pages project, go to **Custom domains → Set up a domain**. Add the name you want to connect, then configure DNS as the platform instructs.

- `www.your-domain` usually uses a CNAME record that points to the project's `*.pages.dev` address.
- To use Pages on the root domain too, follow the official process to add the domain to the Cloudflare account and set its nameservers.
- Do not copy someone else's CNAME target or IP address. Use the records shown in this project's dashboard.
- Wait for domain verification and the HTTPS certificate. Choose either the root domain or `www` as the main address, and redirect the other to it.

The time needed for the domain, DNS and certificate varies, so do not promise a fixed number of minutes.

Official custom domain guide: https://developers.cloudflare.com/pages/configuration/custom-domains/

If you choose Sites, use the custom domain feature of the published site to get its A or CNAME records and verification records. After setting them, refresh the domain status until both the domain and SSL are active. A custom domain does not make a private site public, so confirm the intended access separately.

## Step 4: Switch to the official site

When the new domain is ready, follow the list in the README: confirm remaining content and photo permissions, connect registration, and update the site address in the files it names.

Check the following before sending out the meeting link:

- The domain and HTTPS work, and the root domain and `www` redirect consistently.
- Nothing overflows or is hidden on phones, tablets and computers.
- The committee has reviewed the dates, venue, affiliations and all other 2027 information.
- The registration link goes to the 2027 meeting, not to 2026 registration.
- The agenda and downloadable files are current.
- There is a record of who owns the project, the domain account and the hosting account, and of how to roll back.

## Step 5: Updating the site later

Edit the source → check it locally → build and review a preview → get committee approval → update the production branch → the host builds and deploys.

If non-technical members need to edit text and lists, add a CMS rather than building a new website. After the meeting, the domain can stay online as an archive or become the entry point for future meetings.

## Understanding the costs

| Item | Type of cost |
|---|---|
| Domain | Paid yearly. The amount depends on the name, extension, registration period and renewal terms |
| Static hosting on Cloudflare Pages | Static asset requests are currently free and unlimited. Limits such as build counts and file counts still apply |
| Registration and payment platform | Charged by plan, transaction or feature, depending on the service |
| CMS, email, database and similar | Only costs money if you connect these services |
| Ongoing maintenance | Depends on who maintains the site and how often it changes |

Do not buy a VPS in advance. This static meeting site does not need a server of its own.

Official pricing: https://developers.cloudflare.com/pages/functions/pricing/

Official limits: https://developers.cloudflare.com/pages/platform/limits/

## Access for attendees

If many attendees are in mainland China, test the site from different regions and networks before finalising it. Images and fonts are stored with the site to reduce third-party dependencies, but this does not guarantee access speed in any region.

Cloudflare notes that cross-border connections can vary in latency and reliability. Its China Network is a separate Enterprise service: https://developers.cloudflare.com/china-network/

/* Agenda and registration settings live in content.json. No visitor data is collected. */
'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let content;
const dialog = $('#info-dialog');
const dialogContent = $('#dialog-content');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const modalCopy = {
  consortium: {title: 'A shared spatial perspective.', tag: 'ABOUT STOC', paragraphs: ['The SpatioTemporal Omics Consortium brings together researchers working across spatial biology, technologies and data analysis.', 'This 2027 website preview draws on the structure and subject areas of the 2026 General Meeting. Visit the consortium for its official activities and information.'], link: ['Visit the consortium', 'https://sto-consortium.org/']},
  programme: {title: 'The agenda is taking shape.', tag: 'AGENDA TO BE ANNOUNCED', paragraphs: ['The day and session slots shown here are placeholders. The dates, meeting duration and scientific agenda have not yet been confirmed.', 'Session details, times, chairs, speakers and an agenda download will be added when available.']},
  committee: {title: 'The people behind the meeting.', tag: '2027 COMMITTEE TO BE ANNOUNCED', paragraphs: ['The organising and scientific committees for STOC General Meeting 2027 will be announced here.', 'Names, affiliations and organising roles will be added once confirmed.']},
  travel: {title: 'Brisbane is the beginning.', tag: 'HOST CITY CONFIRMED', paragraphs: ['STOC General Meeting 2027 is planned for Brisbane, Australia. The exact dates and meeting venue are still to be announced.', 'Venue directions, recommended accommodation, local transport and invitation-letter information will be published when arrangements are confirmed. Please wait for official meeting details before making event-specific bookings.'], link: ['View Brisbane on the map', 'https://www.google.com/maps/search/?api=1&query=Brisbane%2C+Australia']},
  sponsorship: {title: 'Make space for discovery.', tag: 'PARTNERSHIPS FOR 2027', paragraphs: ['The 2027 sponsorship prospectus, partnership packages and enquiry contact will be added when approved by the organisers.', 'No sponsorship commitments or payments are accepted through this preview. No companies are presented as confirmed 2027 sponsors.']},
  contact: {title: 'Stay connected.', tag: 'CONTACT DETAILS TO FOLLOW', paragraphs: ['The official 2027 meeting contact will be added once confirmed by the organisers.', 'For information about STOC itself, visit the consortium’s official website.'], link: ['Visit the consortium', 'https://sto-consortium.org/']},
  preview: {title: 'A preview of the next chapter.', tag: 'DESIGN DEMO · OCTOBER 2026', paragraphs: ['This is a working design demo for STOC General Meeting 2027. Brisbane is the confirmed host city supplied for this demo. Dates, venue, official theme, agenda, speakers, committee, sponsors and registration remain unconfirmed.', 'Agenda slots and speaker cards are placeholders. This preview is not an official announcement or an active registration service.']},
  credits: {title: 'A sense of place and community.', tag: 'IMAGE CREDITS', paragraphs: ['Brisbane skyline: Brisbane Local Marketing, via Unsplash. The photograph depicts the city and is not a confirmed meeting venue.', 'The STOC text treatment and dot motif are a concept wordmark for this demo, not a replacement for the official logo. Fonts: Manrope and DM Sans, distributed under the SIL Open Font License.'], links: [['Brisbane photograph', 'https://unsplash.com/photos/RJII3O7CTeo'], ['2026 meeting source', 'https://www.stocgeneralmeeting.com/']]},
  privacy: {title: 'Your visit, kept simple.', tag: 'PREVIEW PRIVACY', paragraphs: ['This website preview has no registration forms, payment collection or analytics scripts. It sets no application cookies and does not use browser storage.', 'The hosting service may process ordinary request information to deliver the website. External links take you to third-party websites with their own policies. A full meeting privacy notice will be added when registration services are confirmed.']}
};

function openInfo(key) {
  const item = modalCopy[key];
  if (!item) return;
  dialogContent.replaceChildren();
  dialogContent.append(element('span', 'dialog-tag', item.tag), element('h2', '', item.title));
  $('h2', dialogContent).id = 'dialog-title';
  item.paragraphs.forEach(text => dialogContent.append(element('p', '', text)));
  (item.links || (item.link ? [item.link] : [])).forEach(([label, href]) => {
    const link = element('a', 'text-link', `${label} ↗`);
    link.href = href;
    if (href.startsWith('https:')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    else link.addEventListener('click', () => dialog.close());
    dialogContent.append(link);
  });
  dialog.showModal();
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-modal]');
  if (trigger) openInfo(trigger.dataset.modal);
});
$$('.dialog-close, .dialog-done').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

const menuToggle = $('.menu-toggle');
const mobileNav = $('#mobile-nav');
function closeMenu() { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation'); mobileNav.hidden = true; }
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !open;
});
mobileNav.addEventListener('click', event => { if (event.target.closest('a, button')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

function activateDay(day, focus = false) {
  $$('.day-tab').forEach(tab => {
    const active = tab.dataset.day === day;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    $(`#${tab.dataset.day}-panel`).hidden = !active;
    if (active && focus) tab.focus();
  });
}
$$('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => activateDay(tab.dataset.day));
  tab.addEventListener('keydown', event => {
    if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const target = event.key === 'Home' ? 'day1' : event.key === 'End' ? 'day2' : tab.dataset.day === 'day1' ? 'day2' : 'day1';
      activateDay(target, true);
    }
  });
});

function renderProgramme() {
  Object.entries(content.programme).forEach(([day, sessions]) => {
    const panel = $(`#${day}-panel`);
    sessions.forEach(session => {
      const details = element('details', 'session');
      const summary = element('summary', 'session-summary');
      const text = element('div', 'session-text');
      text.append(element('span', 'session-type', session.type), element('h3', '', session.title));
      summary.append(element('span', 'session-period', session.period), text, element('span', 'session-expand', '+'));
      details.append(summary, element('p', 'session-description', session.description));
      panel.append(details);
    });
  });
}

function configureRegistration() {
  // A confirmed external booking URL can be enabled without changing the page.
  // apiEndpoint is reserved for a future form integration; no request is made here.
  const config = content.registration;
  const button = $('#registration-action');
  if (config?.status !== 'open' || !config.externalUrl) return;
  let destination;
  try {
    destination = new URL(config.externalUrl);
    if (destination.protocol !== 'https:') return;
  } catch { return; }
  $('#registration-label').textContent = 'REGISTRATION OPEN';
  $('#registration-status').textContent = 'Continue to the official registration platform for booking details and availability.';
  $('#registration-action-label').textContent = 'Register now';
  button.disabled = false;
  button.addEventListener('click', () => window.location.assign(destination.href));
}

async function start() {
  try {
    const response = await fetch('content.json');
    if (!response.ok) throw new Error('Content unavailable');
    content = await response.json();
    renderProgramme();
    configureRegistration();
    document.documentElement.dataset.ready = 'true';
  } catch (error) {
    $$('#day1-panel, #day2-panel').forEach(panel => panel.append(element('p', 'content-error', 'Agenda placeholders could not load. Please refresh the page.')));
    document.documentElement.dataset.ready = 'error';
    console.error('STOC preview content failed to load:', error);
  }
}
start();

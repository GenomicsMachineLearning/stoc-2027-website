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
  programme: {title: 'The agenda is taking shape.', tag: 'PRELIMINARY AGENDA', paragraphs: ['STOC General Meeting 2027 runs from 28 to 30 July 2027. Days 1 and 2 hold six scientific sessions, with a networking event on Day 1 and a closing session and gala dinner on Day 2. Day 3 is reserved for closed-door workshops.', 'Session times, chairs, speakers and an agenda download will be added when confirmed. The order of sessions may change.']},
  travel: {title: 'Brisbane is the beginning.', tag: 'VENUE CONFIRMED', paragraphs: ['STOC General Meeting 2027 takes place from 28 to 30 July 2027 at the RBWH Education Centre in Brisbane, Australia.', 'Recommended accommodation, local transport and invitation-letter information will be published when arrangements are confirmed.'], link: ['View the venue on the map', 'https://www.google.com/maps/search/?api=1&query=RBWH+Education+Centre+Herston+QLD']},
  sponsorship: {title: 'Make space for discovery.', tag: 'PARTNERSHIPS FOR 2027', paragraphs: ['The 2027 sponsorship prospectus, partnership packages and enquiry contact will be added when approved by the organisers.', 'No sponsorship commitments or payments are accepted through this preview. No companies are presented as confirmed 2027 sponsors.']},
  contact: {title: 'Stay connected.', tag: 'CONTACT DETAILS TO FOLLOW', paragraphs: ['The official 2027 meeting contact will be added once confirmed by the organisers.', 'For information about STOC itself, visit the consortium’s official website.'], link: ['Visit the consortium', 'https://sto-consortium.org/']},
  preview: {title: 'A preview of the next chapter.', tag: 'DESIGN DEMO · DECEMBER 2026', paragraphs: ['This is a working design demo for STOC General Meeting 2027. The dates (28–30 July 2027), venue (RBWH Education Centre), preliminary agenda and organising committee were supplied by the organisers. Six confirmed speakers are listed; session times, further speakers, accommodation, sponsors and registration remain unconfirmed.', 'Speaker and committee photos come from public institutional or conference pages. This preview is not an official announcement or an active registration service.']},
  credits: {title: 'A sense of place and community.', tag: 'IMAGE CREDITS', paragraphs: ['Aerial view of the Brisbane River: jimmy LIANG, via Unsplash (Unsplash License). Royal Brisbane and Women’s Hospital, South Bank riverside promenade and the koala: Kgbo, via Wikimedia Commons, CC BY-SA 4.0. Portrait of Rajeev Varshney: Comms1984, via Wikimedia Commons, CC BY-SA 4.0. Photographs are cropped and resized.', 'The STOC logo belongs to the Spatiotemporal Omics Consortium. Fonts: Manrope and DM Sans, distributed under the SIL Open Font License.'], links: [['Aerial river photograph', 'https://unsplash.com/photos/i_nhFN0OhlQ'], ['Riverside promenade photograph', 'https://commons.wikimedia.org/wiki/File:Promenade_along_the_river,_South_Bank_Parklands_,_Brisbane,_2020.jpg'], ['Hospital photograph', 'https://commons.wikimedia.org/wiki/File:Royal_Brisbane_and_Women%27s_Hospital_Main_Entrance,_2023.jpg'], ['Rajeev Varshney portrait', 'https://commons.wikimedia.org/wiki/File:Rajeev_K_Varshney_Feb_2021.jpg'], ['Koala photograph', 'https://commons.wikimedia.org/wiki/File:Koalas_at_Lone_Pine_Koala_Sanctuary,_January_2020,_01.jpg'], ['CC BY-SA 4.0 licence', 'https://creativecommons.org/licenses/by-sa/4.0/'], ['2026 meeting source', 'https://www.stocgeneralmeeting.com/']]},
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
      const tabs = $$('.day-tab');
      const index = tabs.indexOf(tab);
      const step = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + step + tabs.length) % tabs.length;
      activateDay(tabs[next].dataset.day, true);
    }
  });
});

function renderProgramme() {
  Object.entries(content.programme).forEach(([day, sessions]) => {
    const panel = $(`#${day}-panel`);
    if (!panel) return;
    sessions.forEach(session => {
      const details = element('details', session.kind ? `session is-${session.kind}` : 'session');
      const summary = element('summary', 'session-summary');
      const text = element('div', 'session-text');
      const heading = element('h3', '', session.title);
      if (session.tag) heading.append(element('span', 'session-tag', session.tag));
      text.append(element('span', 'session-type', session.type), heading);
      const speakers = (content.speakers || []).filter(speaker => speaker.session === session.type);
      if (speakers.length) text.append(element('span', 'session-speakers-inline', `With ${speakers.map(speaker => speaker.name).join(', ')}`));
      summary.append(element('span', 'session-period', session.period), text, element('span', 'session-expand', '+'));
      details.append(summary, element('p', 'session-description', session.description));
      if (speakers.length) {
        const list = element('ul', 'session-speakers');
        speakers.forEach(speaker => {
          const item = element('li');
          item.append(profileLink(speaker), element('span', '', speaker.organisation));
          list.append(item);
        });
        details.append(list);
      }
      panel.append(details);
    });
  });
}

function profileLink(person) {
  if (!person.url) return element('span', '', person.name);
  const link = element('a', 'member-link');
  link.href = person.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  // Keep the arrow on the same line as the last word of the name
  const words = person.name.split(' ');
  const last = words.pop();
  const tail = element('span', 'member-link-tail', last);
  const arrow = element('span', 'member-link-arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  tail.append(arrow);
  link.append(words.length ? `${words.join(' ')} ` : '', tail);
  return link;
}

function renderSpeakers() {
  const grid = $('#speaker-grid');
  const speakers = content.speakers || [];
  if (!grid || !speakers.length) return;
  const sessionTitles = Object.fromEntries(Object.values(content.programme).flat().map(session => [session.type, session.title]));
  grid.replaceChildren();
  speakers.forEach((speaker, index) => {
    const card = element('article', 'speaker-card');
    const photo = element('a', 'speaker-photo');
    photo.href = speaker.url;
    photo.target = '_blank';
    photo.rel = 'noopener noreferrer';
    photo.tabIndex = -1;
    photo.setAttribute('aria-hidden', 'true');
    const img = element('img');
    img.src = speaker.photo;
    img.alt = '';
    img.loading = 'lazy';
    photo.append(img, element('span', 'speaker-year', sessionTitles[speaker.session] || speaker.session), element('span', 'speaker-arrow', '↗'));
    const info = element('div', 'speaker-info');
    const heading = element('h3');
    heading.append(profileLink(speaker));
    info.append(element('span', 'speaker-index', String(index + 1).padStart(2, '0')), heading, element('p', '', speaker.role), element('p', 'speaker-org', speaker.organisation), element('span', 'speaker-country', speaker.country));
    card.append(photo, info);
    grid.append(card);
  });
  // Fill the last row with "to be announced" cards
  const columns = 4;
  const remainder = speakers.length % columns;
  for (let i = 0; remainder && i < columns - remainder; i += 1) {
    const placeholder = element('article', 'speaker-placeholder');
    const box = element('div', 'speaker-placeholder-photo');
    box.setAttribute('aria-hidden', 'true');
    box.append(element('span', '', 'STOC 2027'), element('strong', '', 'TBA'));
    placeholder.append(box, element('h3', '', 'More speakers'), element('p', '', 'To be announced'));
    grid.append(placeholder);
  }
}

function initials(name) {
  return name.replace(/^(A\/Prof|Prof|Dr)\.?\s+/i, '').split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
}

function renderCommittee() {
  const grid = $('#committee-grid');
  const members = content.committee || [];
  members.forEach((member, index) => {
    const card = element('article', 'member');
    const portrait = element('div', 'member-portrait');
    if (member.photo) {
      const img = element('img');
      img.src = member.photo;
      img.alt = `Portrait of ${member.name}`;
      img.loading = 'lazy';
      portrait.append(img);
    } else {
      portrait.classList.add('is-monogram');
      portrait.setAttribute('aria-hidden', 'true');
      portrait.append(element('span', 'member-initials', initials(member.name)));
    }
    portrait.append(element('span', 'member-index', String(index + 1).padStart(2, '0')));
    const info = element('div', 'member-info');
    const heading = element('h3');
    heading.append(profileLink(member));
    info.append(heading, element('p', 'member-role', member.role), element('span', 'member-org', member.organisation));
    card.append(portrait, info);
    grid.append(card);
  });
  const organisations = [...new Set(members.map(member => member.organisation))];
  if (!organisations.length) return;
  const summary = element('aside', 'committee-summary');
  summary.append(element('span', 'committee-summary-label', 'INSTITUTIONS REPRESENTED'));
  const list = element('ul');
  organisations.forEach(name => list.append(element('li', '', name)));
  summary.append(list);
  grid.append(summary);
}

function configureRegistration() {
  // A confirmed external booking URL can be enabled without changing the page.
  // apiEndpoint is reserved for a future form integration; no request is made here.
  // The header Register button is the only registration link on the page.
  const config = content.registration;
  const button = $('#register-button');
  if (config?.status !== 'open' || !config.externalUrl) return;
  let destination;
  try {
    destination = new URL(config.externalUrl);
    if (destination.protocol !== 'https:') return;
  } catch { return; }
  $('#registration-label').textContent = 'REGISTRATION OPEN';
  $('#registration-status').textContent = 'Registration is open. Use the Register button at the top of the page to continue to the official registration platform.';
  button.href = destination.href;
  button.target = '_blank';
  button.rel = 'noopener noreferrer';
}

async function start() {
  try {
    const response = await fetch('content.json');
    if (!response.ok) throw new Error('Content unavailable');
    content = await response.json();
    renderProgramme();
    renderSpeakers();
    renderCommittee();
    configureRegistration();
    document.documentElement.dataset.ready = 'true';
  } catch (error) {
    $$('[role=tabpanel]').forEach(panel => panel.append(element('p', 'content-error', 'The agenda could not load. Please refresh the page.')));
    $('#committee-grid').append(element('p', 'content-error', 'Committee details could not load. Please refresh the page.'));
    document.documentElement.dataset.ready = 'error';
    console.error('STOC preview content failed to load:', error);
  }
}
start();

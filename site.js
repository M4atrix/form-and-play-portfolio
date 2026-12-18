const projects = [
  {
    title: 'Wayfind', category: 'UX Design', type: 'Mobile navigation', theme: 'wayfind',
    summary: 'A transit app concept for comparing routes and following directions in an unfamiliar city.',
    screens: [
      {
        caption: 'Plan a trip',
        art: '<div class="wf-kicker">WAYFIND</div><strong>Where to?</strong><div class="wf-field">Search a destination</div><div class="wf-row"><b>Central Market</b><small>18 min · 1 transfer</small></div><div class="wf-row"><b>Riverfront</b><small>24 min · Step-free</small></div>'
      },
      {
        caption: 'Compare routes',
        art: '<div class="wf-kicker">CENTRAL MARKET</div><strong>Choose a route</strong><div class="wf-row wf-selected"><b>18 min · Fastest</b><small>Blue Line · 1 transfer</small></div><div class="wf-row"><b>22 min · Step-free</b><small>Green Line · Direct</small></div><div class="wf-action">Start route</div>'
      },
      {
        caption: 'Follow directions',
        art: '<div class="wf-kicker">WALK TO CENTRAL STATION</div><strong>Turn right</strong><div class="wf-map" aria-hidden="true"><span></span></div><div class="wf-row"><b>In 120 m · Oak Street</b><small>Blue Line departs at 10:42</small></div><div class="wf-action">Next stop · Central Station</div>'
      }
    ]
  },
  {
    title: 'Afterlight', category: 'Graphic Design', type: 'Visual identity', theme: 'afterlight',
    summary: 'A visual identity for a late-night arts festival.',
    brief: 'Create a recognizable identity for a fictional festival spanning music, moving image, and performance in several venues.',
    approach: 'Use a single off-register sun motif and condensed lettering to tie different formats together. Keep program information aligned to a fixed grid so dense lineups remain readable.',
    deliverables: 'Festival wordmark, street poster, social tiles, and a monochrome ticket treatment.',
    art: '<div class="poster"><small>ART / SOUND / MOVING IMAGE</small><span class="sun"></span><strong>AFTER<br>LIGHT</strong><small>AFTER DARK · ACROSS THE CITY</small></div><div class="ticket">AFTERLIGHT<br><small>FESTIVAL PASS</small></div>'
  },
  {
    title: 'Moss & Method', category: 'Graphic Design', type: 'Packaging system', theme: 'moss',
    summary: 'A modular packaging system for botanical tea.',
    brief: 'Give a fictional tea collection a family resemblance while making each blend easy to identify on a crowded shelf.',
    approach: 'Reserve a consistent area for the blend name and tasting notes. Use color as a second cue and vary the botanical motif across flavors.',
    deliverables: 'Wordmark, paired carton concepts, blend hierarchy, and packaging color palette.',
    art: '<div class="pack pack-one"><small>BOTANICAL TEA</small><strong>Moss &amp;<br>Method</strong><span>❧</span><small>01 · CITRUS LEAF</small></div><div class="pack pack-two"><small>BOTANICAL TEA</small><strong>Moss &amp;<br>Method</strong><span>❧</span><small>02 · NIGHT BLOOM</small></div>'
  },
  {
    title: 'Elemental Quest', category: 'Game & Interactive', type: 'Educational game',
    summary: 'A chemistry-themed educational game designed for classroom use.',
    context: 'WENTECH Co. internship',
    role: 'Contributed to gameplay programming, game design, and UX/UI design.',
    images: [
      ['elemental-quest-menu', 'Main menu', 'Monochrome title screen with pixel lettering and chemistry symbols'],
      ['elemental-quest-icon', 'Game icon', 'Blue and gold pixel-art Elemental Quest game icon']
    ]
  },
  {
    title: 'Ayutthaya: Servant of Destiny', category: 'Game & Interactive', type: 'MMO interface prototype',
    summary: 'Player-facing interfaces and navigation prototyped in Figma for Ayutthaya: SOD.',
    context: 'UX/UI design internship',
    role: 'Designed and prototyped player-facing interfaces in Figma, including the main menu, character selection, settings, inventory, quests, and map.',
    images: [
      ['ayutthaya-menu', 'Main menu', 'Gold menu buttons against a moonlit temple backdrop'],
      ['ayutthaya-lobby', 'Lobby and home', 'Lobby with player profile, progression, and a quest and map preview'],
      ['ayutthaya-quest-log', 'Quest log and map', 'Quest categories and selected quest alongside the world map preview'],
      ['ayutthaya-world-map', 'World map', 'Full map of Ayutthaya with location markers and main quest objectives'],
      ['ayutthaya-inventory', 'Inventory', 'Inventory category tabs and grid of equipment, materials, and consumables']
    ]
  },
  {
    title: 'Colonization: Across the Atlantic', category: 'Game & Interactive', type: 'Turn-based strategy prototype',
    summary: 'Choose a faction, explore a hex map, and build a trade economy across the Atlantic.',
    caseLabel: 'GAME PROTOTYPE',
    context: 'Expedition setup',
    role: 'The prototype introduces play through faction selection and an opening mission that explains the ship, cargo, and first objectives.',
    images: [
      ['colonization-gameplay', 'Hex map gameplay', 'A selected caravel on the hex map with its movement and cargo details in the expedition panel'],
      ['colonization-faction', 'Faction selection', 'Expedition setup showing five factions and an overview of the selected faction'],
      ['colonization-commission', 'Opening mission briefing', 'First-turn briefing alongside the caravel and expedition controls']
    ]
  },
  {
    title: 'Signal Hollow', category: 'Game & Interactive', type: 'Game UI and HUD', theme: 'signal',
    summary: 'An exploration game interface built around sound and signal.',
    brief: 'Design a HUD for a fictional exploration game where players follow a faint transmission through an abandoned relay network.',
    approach: 'Make signal strength visible with both text and bars. Keep the objective in a stable location and leave the center clear for environmental cues.',
    deliverables: 'Exploration HUD, receiver feedback, objective panel, and a low-signal state.',
    art: '<div class="stars"></div><div class="terrain"></div><div class="reticle"></div><div class="hud"><small>TRANSMISSION DETECTED</small><strong>SIGNAL HOLLOW</strong><span>RELAY 03 &nbsp; ▂ ▄ ▆ ▇</span></div>'
  },
  {
    title: 'Patch Notes', category: 'UX Design', type: 'Web dashboard', theme: 'patch',
    summary: 'A release planning workspace for small game teams.',
    brief: 'Help a small team see what can ship, what needs review, and which fixes belong in the next player-facing update.',
    approach: 'Make status and ownership scannable together. Put release notes beside the board so writers can refer to reviewed work without losing their place.',
    deliverables: 'Release dashboard, status board, review queue, and changelog draft panel.',
    art: '<div class="dashboard"><div class="dash-top"><b>▦ &nbsp; Patch Notes</b><small>RELEASE 1.4</small></div><div class="dash-content"><strong>Release board</strong><div class="board"><div><b>To do</b><span>Audio settings</span><span>Map markers</span></div><div><b>In review</b><span>Save feedback</span><span>Input hints</span></div><div><b>Ready</b><span>New tutorial</span><span>UI contrast</span></div></div></div></div>'
  }
];

const grid = document.querySelector('#projects');
const caseDialog = document.querySelector('#case');
const caseContent = document.querySelector('#case-content');

function projectImage(file) {
  return 'work-images/' + file + '.png';
}

function imageGallery(project) {
  const figures = project.images.map(([file, caption, alt]) => {
    const src = projectImage(file);
    return '<figure><a href="' + src + '" target="_blank" rel="noopener" aria-label="Open full-size ' + caption + '"><img src="' + src + '" alt="' + alt + '"></a><figcaption>' + caption + '</figcaption></figure>';
  });
  return '<div class="case-copy"><section><h3>' + project.context + '</h3><p>' + project.role + '</p></section></div><div class="case-gallery">' + figures.join('') + '</div>';
}

function wayfindScreen(screen) {
  return '<figure class="wf-screen"><div class="wf-device">' + screen.art + '</div><figcaption>' + screen.caption + '</figcaption></figure>';
}

function artwork(project) {
  if (project.screens) return '<div class="art wayfind">' + wayfindScreen(project.screens[0]) + '</div>';
  if (project.images) return '<div class="art project-photo" aria-hidden="true"><img loading="lazy" alt="" src="' + projectImage(project.images[0][0]) + '"></div>';
  return '<div class="art ' + project.theme + '" aria-hidden="true">' + project.art + '</div>';
}

for (const project of projects) {
  const article = document.createElement('article');
  article.dataset.category = project.category;
  const button = document.createElement('button');
  button.className = 'project';
  button.innerHTML = artwork(project) + '<div class="project-info"><span class="meta">' + project.category + ' / ' + project.type + '</span><h3>' + project.title + '</h3><p>' + project.summary + '</p><span class="study">View case study</span></div>';
  button.addEventListener('click', () => {
    caseDialog.querySelector('.eyebrow').textContent = project.caseLabel || (project.images ? 'INTERNSHIP PROJECT' : 'CONCEPT PROJECT');
    caseContent.innerHTML = '<h2 id="case-title">' + project.title + '</h2><p class="case-summary">' + project.summary + '</p>' + (project.images ? imageGallery(project) : project.screens ? artwork(project) + '<div class="wf-gallery">' + project.screens.slice(1).map(wayfindScreen).join('') + '</div>' : artwork(project) +
      '<div class="case-copy"><section><h3>The brief</h3><p>' + project.brief + '</p></section><section><h3>Design approach</h3><p>' + project.approach + '</p></section><section><h3>Deliverables</h3><p>' + project.deliverables + '</p></section></div>');
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
  });
  article.append(button);
  grid.append(article);
}

const filters = document.querySelectorAll('[data-filter]');
for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    for (const item of grid.children) item.hidden = category !== 'All' && category !== item.dataset.category;
  });
}

const storageKey = 'form-and-play-profile-v1';
const defaults = window.portfolioProfile;
const sourceVersion = JSON.stringify(defaults);
let profile = { ...defaults };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  const previousDefaults = saved?.sourceVersion ? JSON.parse(saved.sourceVersion) : {};
  for (const key of Object.keys(defaults)) {
    const value = saved?.profile?.[key];
    if (typeof value === 'string' && value !== previousDefaults[key]) profile[key] = value;
  }
} catch {
  // Source settings also work when browser storage is unavailable.
}

const profileIcons = {
  figma: ['figma', ''],
  canva: ['canva', 'C'],
  unity: ['unity', 'U'],
  'unreal engine': ['unreal', 'U'],
  'premiere pro': ['premierepro', 'Pr'],
  photoshop: ['photoshop', 'Ps'],
  'movavi video suite': ['movavi', '▶'],
  'c#': ['csharp', 'C#'],
  unrealscript: ['unreal', 'U'],
  python: ['python', ''],
  lua: ['lua', '☾']
};
const languageRegions = {
  thai: 'th', english: 'gb', japanese: 'jp', korean: 'kr',
  chinese: 'cn', mandarin: 'cn', french: 'fr', german: 'de',
  spanish: 'es', italian: 'it', portuguese: 'pt', vietnamese: 'vn',
  indonesian: 'id', malay: 'my', tagalog: 'ph', filipino: 'ph',
  russian: 'ru', hindi: 'in', arabic: 'sa'
};
const fallbackIcons = {
  experience: ['neutral', '◆'],
  education: ['neutral', '🎓'],
  languages: ['neutral', '🌐'],
  tools: ['neutral', '✦'],
  coding: ['neutral', '⌘']
};

function profileIcon(section, entry) {
  const icon = document.createElement('span');
  const label = entry.split(/\s+(?:[–—-]\s+|\()/)[0].trim().toLowerCase();
  const region = section === 'languages' && Object.hasOwn(languageRegions, label) ? languageRegions[label] : '';
  const designIcon = ['tools', 'coding'].includes(section) && Object.hasOwn(profileIcons, label) ? profileIcons[label] : null;
  const [theme, symbol] = designIcon || fallbackIcons[section];
  icon.className = 'profile-icon icon-' + theme;
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = symbol;

  const university = section === 'education' && label === 'bangkok university';
  const asset = region ? 'flag-' + region : university ? 'bangkok-university' : designIcon && theme !== 'movavi' ? theme : '';
  if (asset) {
    icon.classList.toggle('profile-flag', Boolean(region));
    const image = document.createElement('img');
    image.src = 'icons/' + asset + '.svg';
    image.alt = '';
    icon.replaceChildren(image);
  }
  return icon;
}

function showProfileEntries() {
  for (const list of document.querySelectorAll('[data-entries]')) {
    const section = list.dataset.entries;
    const entries = profile[section].split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    list.replaceChildren();
    for (const entry of entries) {
      const item = document.createElement('li');
      const title = section === 'experience' && entry.includes(' | ');
      const label = document.createElement(title ? 'strong' : 'span');
      const display = section === 'languages' ? entry.replace(/^English Icon\s*English\b/i, 'English') : entry;
      label.textContent = display;
      if (title) item.classList.add('experience-title');
      if (section !== 'experience') item.append(profileIcon(section, display));
      item.append(label);
      list.append(item);
    }
    list.closest('section').hidden = entries.length === 0;
  }
}
function showProfile() {
  for (const element of document.querySelectorAll('[data-profile]')) {
    const key = element.dataset.profile;
    element.textContent = profile[key] || (key === 'name' ? 'Form & Play' : '');
  }
  showProfileEntries();
  document.title = (profile.name || 'Form & Play') + ' — Design Portfolio';
  const email = document.querySelector('#email-link');
  email.textContent = profile.email;
  email.parentElement.hidden = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email);
  if (email.parentElement.hidden) email.removeAttribute('href');
  else email.href = 'mailto:' + encodeURIComponent(profile.email).replace('%40', '@');
}
showProfile();

const editor = document.querySelector('#editor');
const form = document.querySelector('#profile-form');
const status = document.querySelector('#editor-status');
document.querySelector('#edit-profile').addEventListener('click', () => {
  for (const [key, value] of Object.entries(profile)) form.elements.namedItem(key).value = value;
  status.textContent = '';
  editor.showModal();
  editor.scrollTop = 0;
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  profile = Object.fromEntries(Object.keys(defaults).map(key => [key, data.get(key).trim()]));
  showProfile();
  if (event.submitter?.value === 'download') {
    const file = new Blob(['window.portfolioProfile = ' + JSON.stringify(profile, null, 2) + ';\n'], { type: 'text/javascript' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'profile.js';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Profile file downloaded.';
    return;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify({ sourceVersion, profile }));
    status.textContent = 'Saved in this browser.';
  } catch {
    status.textContent = 'Preview updated for this session. Download the profile to keep your changes.';
  }
});

const siteHeader = document.querySelector('.site-header');
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--site-header-height', siteHeader.offsetHeight + 'px');
}
updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(siteHeader);

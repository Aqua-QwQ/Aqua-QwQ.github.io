'use strict';

/* 个人配置 / Profile
 * 把示例内容替换成你的资料。avatar.src 和 cvUrl 均可用仓库内的相对路径。
 * 上传 PDF 后，将 cvUrl 改为 'assets/cv.pdf'。没有对应主页的社交链接可以填空字符串。
 */
const profile = {
  sampleContent: true, // 换上真实资料后设为 false，移除示例标记。
  name: 'Your Name',
  role: 'Ph.D. Student in Computer Science',
  institution: { name: 'Example University', url: 'https://example.edu/' },
  bio: 'I study how machines learn to see, reason, and make sense of the visual world. My research focuses on building multimodal systems that generalize beyond the data they were trained on.',
  interests: ['Computer Vision', 'Multimodal Learning', 'Generative Models'],
  avatar: { src: 'assets/lunar-avatar.jpg', alt: 'Full moon, used as a placeholder portrait' },
  scholar: 'https://scholar.google.com/',
  github: 'https://github.com/Aqua-QwQ',
  x: 'https://x.com/',
  email: 'you@example.com',
  cvUrl: '',
};

/* 动态由新到旧排列。date 用 YYYY-MM 或 YYYY-MM-DD。
 * 可选的 highlight 会加粗，并放在 text 之前。
 */
const news = [
  { date: '2026-09', highlight: 'Paper accepted.', text: 'Learning Across Visual Modalities will appear at NeurIPS 2026.' },
  { date: '2026-06', highlight: 'Research internship.', text: 'Joined Example AI Lab for the summer.' },
  { date: '2026-03', highlight: 'Fellowship awarded.', text: 'Received the Example Graduate Research Fellowship.' },
  { date: '2025-12', text: 'Presented a poster on visual representation learning at the department symposium.' },
  { date: '2025-09', text: 'Started my Ph.D. in Computer Science at Example University.' },
];

/* 论文数据 / Selected Publications
 * 复制一个对象来添加论文。authors 中与 profile.name 完整匹配的名字会自动加粗，
 * 也支持在名字末尾添加 *、† 或 ‡。image 可用相对路径或留空以展示示例缩略图。
 * links 可填 Paper / Code / Project Page 的实际地址。未提供地址的按钮会隐藏。
 * bibtex 填正式引文。留空时，页面会依据作者、标题、会议和年份生成示例引文。
 * entryType / venueField 可一起改为 article / journal，适用于期刊文章。
 */
const papers = [
  {
    title: 'Learning Across Visual Modalities',
    authors: ['Your Name', 'Alex Chen', 'Maya Patel'],
    venue: 'NeurIPS',
    year: 2026,
    entryType: 'inproceedings',
    venueField: 'booktitle',
    citationKey: 'name2026modalities',
    image: '',
    imageAlt: 'Illustrative thumbnail of rose and blue points along elliptical paths',
    links: { Paper: 'https://example.com/', Code: 'https://example.com/', 'Project Page': 'https://example.com/' },
    bibtex: '',
  },
  {
    title: 'Compositional Priors for Open-World Vision',
    authors: ['Maya Patel', 'Your Name', 'Sam Rivera'],
    venue: 'CVPR',
    year: 2026,
    entryType: 'inproceedings',
    venueField: 'booktitle',
    citationKey: 'patel2026compositional',
    image: '',
    imageAlt: 'Illustrative thumbnail of a violet point cloud across elliptical paths',
    links: { Paper: 'https://example.com/', Code: 'https://example.com/', 'Project Page': 'https://example.com/' },
    bibtex: '',
  },
];

const experience = [
  { organization: 'Example University', role: 'Ph.D. in Computer Science', dates: '2025 – Present' },
  { organization: 'Example AI Lab', role: 'Research Intern', dates: 'Summer 2026' },
  { organization: 'Example Institute of Technology', role: 'B.S. in Computer Science', dates: '2021 – 2025' },
];

/* 页面逻辑 / Rendering and interaction */
const icons = {
  scholar: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c4 3 8 3 12 0v-5m4-2v6"/>',
  github: '<path d="M8.5 20c-4.3 1.2-4.3-2.1-6-2.5m12 5v-3a2.8 2.8 0 0 0-.8-2.2c2.8-.3 5.8-1.4 5.8-6.3A4.9 4.9 0 0 0 18.2 7c.4-1.1.3-2.4-.1-3.5 0 0-1-.3-3.6 1.4a12.8 12.8 0 0 0-6.5 0C5.5 3.2 4.5 3.5 4.5 3.5 4.1 4.6 4 5.9 4.4 7A4.9 4.9 0 0 0 3 11c0 4.9 3 6 5.8 6.3a2.8 2.8 0 0 0-.8 2.2v3"/>',
  x: '<path d="M4 4h4l12 16h-4L4 4Zm0 16 6.6-7.5M20 4l-6.2 7.1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  file: '<path d="M6 2h8l4 4v16H6zM14 2v5h4M9 12h6m-6 4h6"/>',
};

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(label, url, className = '') {
  const anchor = element('a', label, className);
  anchor.href = url;
  return anchor;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = icons[name];
  return svg;
}

function renderProfile() {
  document.title = `${profile.name} · Academic Homepage`;
  document.querySelector('meta[name="description"]').content = `Academic homepage of ${profile.name}, ${profile.role} at ${profile.institution.name}.`;
  document.querySelectorAll('[data-name]').forEach(node => { node.textContent = profile.name; });
  if (profile.sampleContent) {
    document.querySelector('#profile-eyebrow').append(' · Sample Profile');
  }
  document.querySelector('#role').textContent = profile.role;
  const institution = document.querySelector('#institution');
  institution.textContent = profile.institution.name;
  if (profile.institution.url) institution.href = profile.institution.url;
  else institution.removeAttribute('href');
  document.querySelector('#bio').textContent = profile.bio;
  document.querySelector('#interests').replaceChildren(...profile.interests.map(interest => element('li', interest)));
  const avatar = document.querySelector('#avatar');
  avatar.src = profile.avatar.src;
  avatar.alt = profile.avatar.alt;
  document.querySelector('#year').textContent = new Date().getFullYear();

  const socials = [
    ['Google Scholar', profile.scholar, 'scholar'],
    ['GitHub', profile.github, 'github'],
    ['X', profile.x, 'x'],
    ['Email', profile.email && `mailto:${profile.email}`, 'mail'],
    ['CV', '#cv', 'file'],
  ];
  document.querySelector('#socials').replaceChildren(...socials.filter(([, url]) => url).map(([label, url, symbol]) => {
    const item = element('li');
    const anchor = link(label, url);
    anchor.prepend(icon(symbol));
    item.append(anchor);
    return item;
  }));

  if (profile.cvUrl) {
    const cv = document.querySelector('#cv-download');
    cv.href = profile.cvUrl;
    cv.hidden = false;
    document.querySelector('#cv-placeholder').hidden = true;
  }
}

function renderNews() {
  const list = document.querySelector('#news-list');
  const viewport = list.parentElement;
  const toggle = document.querySelector('#news-toggle');
  const formatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const previewCount = 3;
  const entries = news.map(({ date, highlight, text }) => {
    const item = element('li');
    const dateValue = new Date(date.length === 7 ? `${date}-01` : date);
    const time = element('time', Number.isNaN(dateValue.getTime()) ? date : formatter.format(dateValue));
    time.dateTime = date;
    const summary = element('p');
    if (highlight) summary.append(element('strong', highlight), ' ');
    summary.append(text);
    item.append(time, summary);
    return item;
  });
  list.replaceChildren(...entries);

  function setExpanded(expanded) {
    entries.slice(previewCount).forEach(item => { item.hidden = !expanded; });
    viewport.tabIndex = expanded ? 0 : -1;
    viewport.scrollTop = 0;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show recent news' : 'View all news';
  }
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-labelledby', 'news-title');
  toggle.hidden = entries.length <= previewCount;
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') === 'false'));
  setExpanded(false);
}

function drawPlaceholder(label, index) {
  const canvas = element('canvas', label, 'paper-thumb');
  canvas.width = 420;
  canvas.height = 270;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', label);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const palette = [
    ['#15182d', '#33426a', '#c8d7fa', '#e5a3b7'],
    ['#18172c', '#433659', '#bcafd9', '#efb3c6'],
  ];
  const [dark, mid, cool, warm] = palette[index % palette.length];
  const gradient = ctx.createRadialGradient(223, 128, 6, 223, 128, 252);
  gradient.addColorStop(0, mid);
  gradient.addColorStop(1, dark);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 420, 270);
  ctx.strokeStyle = '#ffffff12';
  for (let x = 18; x < 420; x += 24) {
    for (let y = 15; y < 270; y += 24) ctx.strokeRect(x, y, 1, 1);
  }

  ctx.save();
  ctx.translate(210, 135);
  ctx.rotate(index % 2 ? -.44 : -.26);
  for (let ring = 0; ring < 6; ring += 1) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 69 + 13 * ring, 26 + 8 * ring, ring * .18, 0, Math.PI * 2);
    ctx.strokeStyle = ring % 2 ? `${warm}73` : `${cool}70`;
    ctx.stroke();

    for (let point = 0; point < 13; point += 1) {
      const angle = point * 2.39996 + ring;
      const x = Math.cos(angle) * (64 + ring * 12);
      const y = Math.sin(angle) * (30 + ring * 7);
      ctx.beginPath();
      ctx.arc(x, y, point % 3 === 0 ? 2.05 : 1.1, 0, Math.PI * 2);
      ctx.fillStyle = ring % 2 ? warm : cool;
      ctx.fill();
    }
  }
  ctx.restore();
  return canvas;
}

function defaultCitation(paper) {
  return [
    `@${paper.entryType || 'inproceedings'}{${paper.citationKey},`,
    `  title = {${paper.title}},`,
    `  author = {${paper.authors.join(' and ')}},`,
    `  ${paper.venueField || 'booktitle'} = {${paper.venue}},`,
    `  year = {${paper.year}}`,
    '}',
  ].join('\n');
}

async function copyCitation(text, panel, status) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied';
  } catch {
    const field = element('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    const previousFocus = document.activeElement;
    panel.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    previousFocus?.focus();
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(panel.querySelector('code'));
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    status.textContent = copied ? 'Copied' : 'Citation selected for manual copying.';
  }
}

function renderPaper(paper, index) {
  const card = element('article', '', 'paper-card');
  let thumbnail = drawPlaceholder(paper.imageAlt || 'Publication thumbnail', index);
  if (paper.image) {
    const img = element('img', '', 'paper-thumb');
    img.alt = paper.imageAlt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 420;
    img.height = 270;
    const fallback = thumbnail;
    img.addEventListener('error', () => img.replaceWith(fallback), { once: true });
    img.src = paper.image;
    thumbnail = img;
  }

  const content = element('div');
  const authors = element('p', '', 'authors');
  paper.authors.forEach((author, authorIndex) => {
    if (authorIndex) authors.append(', ');
    const byOwner = author.trim().replace(/[\s*†‡]+$/u, '') === profile.name.trim();
    authors.append(element(byOwner ? 'strong' : 'span', author));
  });
  content.append(element('h3', paper.title), authors, element('span', `${paper.venue} ${paper.year}`, 'venue'));

  const actions = element('div', '', 'paper-actions');
  Object.entries(paper.links).forEach(([label, url]) => {
    if (url) actions.append(link(label, url, 'pill'));
  });
  const bib = element('button', 'BibTeX', 'pill');
  bib.type = 'button';
  bib.setAttribute('aria-expanded', 'false');
  const panel = element('div', '', 'bib-panel');
  panel.id = `bibtex-${index + 1}`;
  panel.hidden = true;
  bib.setAttribute('aria-controls', panel.id);
  const citation = paper.bibtex || defaultCitation(paper);
  const pre = element('pre');
  pre.append(element('code', citation));
  const copy = element('button', 'Copy BibTeX', 'pill');
  copy.type = 'button';
  const status = element('span', '', 'copy-status');
  status.setAttribute('role', 'status');
  copy.addEventListener('click', () => void copyCitation(citation, panel, status));
  bib.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    bib.setAttribute('aria-expanded', String(!panel.hidden));
    status.textContent = '';
  });

  actions.append(bib);
  panel.append(pre, copy, status);
  content.append(actions, panel);
  card.append(thumbnail, content);
  return card;
}

function renderExperience() {
  document.querySelector('#experience-list').replaceChildren(...experience.map(({ organization, role, dates }) => {
    const item = element('li');
    const description = element('div');
    description.append(element('h3', organization), element('p', role));
    item.append(description, element('span', dates));
    return item;
  }));
}

function setupTheme() {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  function updateLabel() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', `Switch to ${next} theme`);
    toggle.title = `Switch to ${next} theme`;
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('academic-theme', root.dataset.theme); } catch {}
    updateLabel();
  });
  updateLabel();
}

function setupNavigation() {
  const header = document.querySelector('.header');
  const nav = document.querySelector('#navigation');
  const menu = document.querySelector('.menu-toggle');
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') === 'false'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 46rem)').addEventListener('change', () => setOpen(false));
  function updateCurrent() {
    const current = [...nav.querySelectorAll('a')].find(anchor => anchor.hash === location.hash);
    nav.querySelectorAll('a').forEach(anchor => {
      if (anchor === (current || nav.firstElementChild)) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateCurrent);
  updateCurrent();
}

renderProfile();
renderNews();
document.querySelector('#paper-list').replaceChildren(...papers.map(renderPaper));
renderExperience();
setupTheme();
setupNavigation();

'use strict';

const portraits = JSON.parse(document.getElementById('portrait-data')?.textContent || '{}');

const $ = id => document.getElementById(id);
const graph = window.warAndPeaceGraph ?? JSON.parse($('graph-data').textContent);
const language = document.documentElement.lang || 'ru';
const translate = text => graph.ui?.[text] ?? text;
const scene = $('scene');
const types = {
  service: '#5c7849', support: '#a64e77', conflict: '#36373d', misc: '#8c9198',
  friendship: '#269974', love: '#d25565', kinship: '#4565b5', indirect_kinship: '#579dca',
};
const relationNames = graph.relationLabels;
const connectionOrder = Object.keys(relationNames);
const familyOrder = ['spouse', 'parent', 'grandparent', 'sibling', 'child', 'grandchild',
  'aunt_uncle', 'cousin', 'niece_nephew'];
const pluralRules = new Intl.PluralRules(language);
const nodes = new Map(graph.nodes.map(node => [node.id, node]));
const categoryNodes = new Map(graph.categories.map(category => [category.name, { ...category, id: category.name }]));
const catalog = [...nodes.values()].sort((a, b) => a.name.localeCompare(b.name, language));
const edgesById = new Map(graph.edges.map(edge => [edge.id, edge]));
const adjacent = new Map(catalog.map(node => [node.id, []]));
for (const edge of graph.edges) {
  adjacent.get(edge.source).push(edge);
  adjacent.get(edge.target).push(edge);
}

const svg = (tag, attributes = {}, content) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  if (content !== undefined) el.textContent = content;
  return el;
};
const html = (tag, content, className) => {
  const el = document.createElement(tag);
  if (content !== undefined) el.textContent = content;
  if (className) el.className = className;
  return el;
};
const normalize = value => value.toLowerCase().replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const searchNames = new Map(catalog.map(node => [
  node.id, normalize([node.name, ...(node.aliases ?? []), ...(node.searchAliases ?? [])].join(' ')),
]));
const other = (edge, id) => edge.source === id ? edge.target : edge.source;
const initial = new URLSearchParams(location.hash.slice(1)).get('character');
let selected = nodes.has(initial) ? initial : 'p210';
let connectionPerson;
let camera = { x: 0, y: 0, width: 1, height: 1 };
let fitOnResize = true;
const pointers = new Map();
let gesture;
let suppressClick = false;
let profileOpen = nodes.has(initial);
let profileCollapsed = false;
const popup = $('profilePopup');
const collapseButton = $('collapseProfile');
const edgeTooltip = $('edgeTooltip');
const frameSurface = window.frameElement?.closest('.war-map-surface');
const frameHost = frameSurface?.closest('.war-map-preview');

const reversedDiagonals = new Set(['p205', 'p211', 'p216']);
function cardColors(node) {
  const colors = [node.color, categoryNodes.get(node.secondaryCategory)?.color ?? node.color];
  return reversedDiagonals.has(node.id) ? colors.reverse() : colors;
}

function swatch(node) {
  const mark = html('span', '', 'swatch');
  mark.style.backgroundColor = node.color;
  if (node.secondaryCategory) {
    const [first, second] = cardColors(node);
    mark.style.backgroundImage = `linear-gradient(135deg, ${first} 50%, ${second} 50%)`;
  }
  mark.setAttribute('aria-hidden', 'true');
  return mark;
}

function belongsTo(node, category) {
  return node.category === category || node.secondaryCategory === category;
}

const layersIcon = () => {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('class', 'filter-icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('viewBox', '0 0 16 16');
  icon.innerHTML = '<path d="m8 2 6 3.2L8 8.4 2 5.2Z"/><path d="m2 8 6 3.2L14 8"/><path d="m2 10.8 6 3.2 6-3.2"/>';
  return icon;
};

function colorFilter(id, heading, allLabel, options, change, icon) {
  const root = $(id);
  const toggle = html('summary');
  const items = html('div', undefined, 'filter-options');
  items.setAttribute('aria-label', heading);
  const values = [{ id: '', name: allLabel }, ...options];
  const buttons = values.map(option => {
    const button = html('button', undefined, 'filter-option');
    button.type = 'button';
    button.append(...optionLabel(option));
    button.addEventListener('click', () => {
      set(option.id);
      root.open = false;
      toggle.focus({ preventScroll: true });
    });
    return button;
  });
  root.append(toggle, items);
  items.append(...buttons);
  let current = '';
  set('', false);
  function optionLabel(option) {
    return [option.color ? swatch(option) : html('span', undefined, 'filter-no-color'), html('span', option.name)];
  }
  function set(id, notify = true) {
    const index = values.findIndex(option => option.id === id);
    if (index === -1) return;
    current = id;
    toggle.replaceChildren(...(icon ? [icon()] : []), ...optionLabel(values[index]));
    toggle.setAttribute('aria-label', `${heading}. ${values[index].name}`);
    for (const [i, button] of buttons.entries()) button.setAttribute('aria-pressed', String(i === index));
    if (notify) change();
  }
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !root.open) return;
    event.stopPropagation();
    root.open = false;
    toggle.focus();
  });
  return { get value() { return current; }, set };
}

const categoryOptions = [...categoryNodes.values()];
const catalogFilter = colorFilter('category', translate('Категория в поиске'), translate('Все категории'), categoryOptions, renderCatalog);
const relationFilter = colorFilter('relation', translate('Тип связи'), translate('Все связи'), Object.entries(relationNames)
  .map(([id, name]) => ({ id, name, color: types[id] })), () => { renderDetails(); renderScene(); }, layersIcon);

function personLabel(node) {
  return [node.name, node.profile?.historicity === 'historical' && translate('Историческое лицо'),
    node.crossed && translate('Умирает в романе')].filter(Boolean).join(' · ');
}

function nodeButton(node, caption) {
  const button = html('button', undefined, 'select-node');
  button.type = 'button';
  button.dataset.node = node.id;
  const name = html('span');
  appendName(name, node);
  if (node.profile?.historicity === 'historical') {
    const mark = html('span', ' 🪶', 'historical-mark');
    mark.setAttribute('aria-label', translate('Историческое лицо'));
    name.append(mark);
  }
  if (node.crossed) {
    const mark = html('span', ' 💀', 'death-mark');
    mark.setAttribute('aria-label', translate('Умирает в романе'));
    name.append(mark);
  }
  if (caption) name.append(html('small', caption));
  button.append(swatch(node), name);
  return button;
}

function appendName(element, node) {
  if (node.label?.title) element.append(html('span', node.label.title, 'name-title'));
  element.append(document.createTextNode(node.label?.name ?? node.name));
}

function renderCatalog() {
  const terms = normalize($('search').value).split(' ').filter(Boolean);
  const category = catalogFilter.value;
  const matches = catalog.filter(node =>
    (!category || belongsTo(node, category)) &&
    terms.every(term => searchNames.get(node.id).includes(term) || node.id === term));
  const buttons = matches.map(node => nodeButton(node));
  for (const button of buttons) {
    if (button.dataset.node === selected) button.setAttribute('aria-current', 'true');
  }
  $('results').textContent = matches.length ? translate('Найдено {count}').replace('{count}', matches.length) : translate('Ничего не найдено');
  $('catalogList').replaceChildren(...buttons);
}

function showSelectedInCatalog(reveal) {
  const list = $('catalogList');
  list.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const button = [...list.children].find(el => el.dataset.node === selected);
  if (!button) return;
  button.setAttribute('aria-current', 'true');
  if (reveal && (button.offsetTop < list.scrollTop ||
    button.offsetTop + button.offsetHeight > list.scrollTop + list.clientHeight)) {
    list.scrollTop = button.offsetTop - list.clientHeight / 2 + button.offsetHeight / 2;
  }
}

function connections() {
  const kind = relationFilter.value;
  return adjacent.get(selected).filter(edge => !kind || edge.kind === kind);
}

function renderDetails() {
  const panel = $('details');
  panel.scrollTop = 0;
  if (!profileOpen) {
    panel.replaceChildren(html('p', translate('Выберите персонажа на карте или в списке.'), 'muted'));
    return;
  }
  const node = nodes.get(selected);
  const heading = html('h2');
  appendName(heading, node);
  panel.replaceChildren(heading);
  appendConnections(panel, translate('Связи'), connections());
}

function sourceLink(label, address) {
  const link = html('a', label);
  link.href = address;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function renderProfile(node, expanded = false) {
  const profile = node.profile;
  const card = html('section', undefined, 'character-profile');
  const heading = html('h2');
  heading.id = expanded ? 'connectionProfileName' : 'profileName';
  appendName(heading, node);
  const categoryList = html('div', undefined, 'profile-categories');
  for (const name of [node.category, node.secondaryCategory].filter(Boolean)) {
    const tag = html('span', undefined, expanded ? 'anchor-category' : 'legend-item');
    tag.append(swatch(categoryNodes.get(name)), document.createTextNode(name));
    categoryList.append(tag);
  }
  card.append(heading, categoryList);
  const status = {
    historical: translate('Историческое лицо'),
    fictional: translate('Вымышленный персонаж'),
  }[profile?.historicity] ?? translate('Историчность не установлена');
  const statusLine = html('p', status, `profile-status ${profile?.historicity ?? 'unknown'}`);
  if (profile?.historicity === 'historical') {
    const icon = html('span', '🪶 ', 'status-icon');
    icon.setAttribute('aria-hidden', 'true');
    statusLine.prepend(icon);
    if (profile.wikipedia) {
      const wikiLabel = profile.wikipedia.startsWith('https://en.wikipedia.org/') ? 'Wikipedia' : translate('Википедия');
      statusLine.append(' — ', sourceLink(wikiLabel, profile.wikipedia));
    }
  }
  card.append(statusLine);
  if (node.crossed) {
    const death = html('p', translate('Умирает в романе'), 'profile-status profile-death');
    const icon = html('span', '💀 ', 'status-icon');
    icon.setAttribute('aria-hidden', 'true');
    death.prepend(icon);
    card.append(death);
  }
  if (profile?.portrait) {
    const figure = html('figure');
    const image = html('img');
    image.alt = personLabel(node);
    image.src = portraits[node.id] ?? profile.portrait.path;
    const caption = html('figcaption');
    caption.append(sourceLink(translate('Источник изображения'), profile.portrait.source));
    figure.append(image, caption);
    card.append(figure);
  }
  if (profile?.description) card.append(html('p', profile.description, 'profile-description'));
  if (profile?.reviewNote) card.append(html('p', profile.reviewNote, 'profile-description'));
  if (!expanded) {
    const more = html('button', translate('Подробные описания связей'), 'connection-button');
    more.type = 'button';
    more.setAttribute('aria-haspopup', 'dialog');
    more.addEventListener('click', () => openConnectionDialog(selected, popup.getBoundingClientRect()));
    card.append(more);
  }
  return card;
}

function connectionCardColor(card, node) {
  const [first, second] = cardColors(node);
  card.style.setProperty('--card-color', first);
  card.style.setProperty('--card-color-secondary', second);
}

function compareConnections(id, first, second) {
  function familyRank(edge) {
    const role = graph.familyRoles[edge.id]?.[edge.source === id ? 0 : 1];
    return role ? familyOrder.indexOf(role) : familyOrder.length;
  }
  return connectionOrder.indexOf(first.kind) - connectionOrder.indexOf(second.kind) ||
    familyRank(first) - familyRank(second) ||
    nodes.get(other(first, id)).name.localeCompare(nodes.get(other(second, id)).name, language);
}

function openConnectionDialog(id, origin) {
  connectionPerson = id;
  const node = nodes.get(id);
  const edges = adjacent.get(id);
  const rows = $('connectionRows');
  const dialog = $('connectionDialog');
  const wasOpen = dialog.open;
  $('connectionTitle').textContent = translate('Окружение');
  $('connectionCount').textContent = `${translate('Связи')} · ${edges.length}`;
  const anchorCard = renderProfile(node, true);
  connectionCardColor(anchorCard, node);
  const mapButton = html('button', translate('Показать на карте'), 'connection-button');
  mapButton.type = 'button';
  mapButton.addEventListener('click', () => {
    dialog.close();
    select(connectionPerson);
    scene.focus({ preventScroll: true });
  });
  const anchor = html('div', undefined, 'connection-selected');
  anchor.append(anchorCard, mapButton);
  $('connectionAnchor').replaceChildren(anchor);
  rows.replaceChildren();
  rows.classList.toggle('is-empty', !edges.length);
  dialog.classList.toggle('is-empty', !edges.length);
  if (!edges.length) rows.append(html('p', translate('У этого персонажа нет личных связей на карте.'), 'empty-connections'));
  for (const kind of connectionOrder) {
    const groupEdges = edges.filter(edge => edge.kind === kind).sort((a, b) => compareConnections(id, a, b));
    if (!groupEdges.length) continue;
    const group = html('section', undefined, 'connection-group');
    group.style.setProperty('--relationship-color', types[kind]);
    group.append(html('h3', relationNames[kind]));
    const list = html('ul');
    for (const edge of groupEdges) {
      const item = html('li', undefined, 'connection-row');
      item.dataset.kind = kind;
      const track = html('div', undefined, 'connection-track');
      track.append(html('p', edge.note, 'connection-note'));
      const relative = nodes.get(other(edge, id));
      const button = nodeButton(relative);
      button.classList.add('connection-peer');
      connectionCardColor(button, relative);
      item.append(track, button);
      list.append(item);
    }
    group.append(list);
    rows.append(group);
  }
  if (!wasOpen) dialog.showModal();
  else {
    const heading = anchorCard.querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  rows.scrollTop = 0;
  redrawConnections();
  if (origin.width && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const target = anchorCard.getBoundingClientRect();
    anchorCard.animate([
      { transform: `translate(${origin.left - target.left}px, ${origin.top - target.top}px) scale(${origin.width / target.width})` },
      { transform: 'none' },
    ], { duration: 345, easing: 'cubic-bezier(.2,.7,.25,1)' });
  }
}

let branchFrame;
function redrawConnections() {
  if (!$('connectionDialog').open) return;
  const body = $('connectionBody').getBoundingClientRect();
  const rows = $('connectionRows');
  const viewport = rows.getBoundingClientRect();
  const anchor = $('connectionAnchor').getBoundingClientRect();
  const card = $('connectionAnchor').querySelector('.character-profile');
  if (!card) return;
  const frame = card.parentElement.getBoundingClientRect();
  const cardBox = { left: frame.left, right: frame.right, top: frame.top, height: card.offsetHeight };
  const compact = viewport.top >= anchor.bottom - 1;
  const startX = (compact ? cardBox.left + 13 : cardBox.right) - body.left;
  const startY = (compact ? cardBox.top + cardBox.height : cardBox.top + cardBox.height / 2) - body.top;
  const visible = [];
  for (const item of rows.querySelectorAll('.connection-row')) {
    const note = item.querySelector('.connection-note').getBoundingClientRect();
    const baseline = note.bottom - 1;
    if (baseline < viewport.top || baseline > viewport.bottom) continue;
    visible.push({ x: note.left - body.left, y: baseline - body.top, color: types[item.dataset.kind] });
  }
  $('connectionBranches').replaceChildren(...visible.map(({ x, y, color }, index) => {
    const spread = (index - (visible.length - 1) / 2) * 2;
    const bridge = x - startX;
    const elbow = startX + bridge * (compact ? .35 : .54);
    const path = compact
      ? `M ${startX + spread} ${startY} C ${startX + spread} ${y - 16}, ${elbow} ${y}, ${x + 1} ${y}`
      : `M ${startX} ${startY + spread} C ${elbow} ${startY + spread}, ${elbow} ${y}, ${x + 1} ${y}`;
    return svg('path', { d: path, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linecap': 'round' });
  }));
}

function queueConnections() {
  cancelAnimationFrame(branchFrame);
  branchFrame = requestAnimationFrame(redrawConnections);
}
$('connectionRows').addEventListener('scroll', queueConnections, { passive: true });
new ResizeObserver(queueConnections).observe($('connectionBody'));

$('connectionRows').addEventListener('click', event => {
  const button = event.target.closest('[data-node]');
  if (!button) return;
  openConnectionDialog(button.dataset.node, button.getBoundingClientRect());
});

function updateProfilePosition() {
  const anchor = scene.querySelector(`[data-node="${selected}"] > rect`);
  if (popup.hidden || !anchor) return;
  const stage = $('stage').getBoundingClientRect();
  if (profileCollapsed) {
    popup.style.visibility = '';
    popup.style.width = '';
    popup.style.left = '8px';
    popup.style.top = `${stage.height - popup.offsetHeight - 8}px`;
    return;
  }
  const node = anchor.getBoundingClientRect();
  const left = node.left - stage.left;
  const right = node.right - stage.left;
  const top = node.top - stage.top;
  const bottom = node.bottom - stage.top;
  popup.style.visibility = right < 0 || left > stage.width || bottom < 0 || top > stage.height ? 'hidden' : '';
  const margin = 8;
  const gap = 10;
  const rightSpace = stage.width - right - gap - margin;
  const leftSpace = left - gap - margin;
  const side = rightSpace >= 288 || rightSpace >= leftSpace ? 'right' : 'left';
  const sideSpace = side === 'right' ? rightSpace : leftSpace;
  popup.style.width = `${Math.min(288, stage.width - 2 * margin, sideSpace >= 185 ? sideSpace : Infinity)}px`;
  const width = popup.offsetWidth;
  const height = popup.offsetHeight;
  let x = side === 'right' ? right + gap : left - gap - width;
  let y = (top + bottom - height) / 2;
  if (sideSpace < 185) {
    x = (left + right - width) / 2;
    y = top >= stage.height - bottom ? top - height - gap : bottom + gap;
  }
  popup.style.left = `${Math.max(margin, Math.min(x, stage.width - width - margin))}px`;
  popup.style.top = `${Math.max(margin, Math.min(y, stage.height - height - margin))}px`;
}

function updateProfile() {
  const node = nodes.get(selected);
  popup.hidden = !profileOpen;
  if (popup.hidden) return;
  $('profileContent').replaceChildren(renderProfile(node));
  popup.scrollTop = 0;
  updateProfilePosition();
}

function setProfileCollapsed(collapsed) {
  profileCollapsed = collapsed;
  popup.classList.toggle('is-collapsed', collapsed);
  collapseButton.setAttribute('aria-expanded', String(!collapsed));
  const label = collapseButton.dataset[collapsed ? 'expandLabel' : 'collapseLabel'];
  collapseButton.setAttribute('aria-label', label);
  collapseButton.title = label;
  popup.scrollTop = 0;
  updateProfilePosition();
}

function appendConnections(panel, heading, edges) {
  panel.append(html('h3', `${heading} · ${edges.length}`));
  if (!edges.length) return;
  const list = html('ul', undefined, 'detail-list');
  const sorted = [...edges].sort((a, b) => compareConnections(selected, a, b));
  for (const edge of sorted) {
    const direction = edge.directed ? (edge.source === selected ? '→ ' : '← ') : '';
    const caption = direction + relationNames[edge.kind];
    const item = html('li');
    item.append(nodeButton(nodes.get(other(edge, selected)), caption));
    if (edge.note) item.append(html('p', edge.note, 'note muted'));
    if (edge.review) item.append(html('p', `${translate('На сверку.')} ${edge.review}`, 'note review-note'));
    list.append(item);
  }
  panel.append(list);
}

function select(id, recenter = true) {
  const node = nodes.get(id);
  if (!node) return;
  if (profileOpen && id === selected && profileCollapsed) setProfileCollapsed(false);
  selected = id;
  profileOpen = true;
  try {
    window.history.replaceState(null, '', `#character=${encodeURIComponent(id)}`);
  } catch {
    // A browser can disable history updates on local files.
  }
  showSelectedInCatalog(true);
  renderDetails();
  renderScene();
  updateProfile();
  if (recenter) focusSelected();
}

function makeLegend() {
  for (const [kind, label] of Object.entries(relationNames)) {
    const row = html('div', undefined, 'legend-item');
    const line = html('span', '', 'legend-line');
    line.style.borderColor = types[kind];
    row.append(line, html('span', label));
    $('legendRelations').append(row);
  }
  for (const category of graph.categories) {
    const row = html('div', undefined, 'legend-item');
    row.append(swatch(category), html('span', category.name));
    $('legendCategories').append(row);
  }
}

function nodeCenter(node) {
  const [x, y, width, height] = node.layoutBox;
  return { x: x + width / 2, y: y + height / 2, width, height };
}

function makeMarkers() {
  const defs = svg('defs');
  for (const [kind, color] of Object.entries(types)) {
    const arrow = svg('marker', { id: `arrow-${kind}`, markerWidth: 8, markerHeight: 8,
      refX: 8, refY: 4, orient: 'auto', markerUnits: 'userSpaceOnUse' });
    arrow.append(svg('path', { d: 'M 0 0 L 8 4 L 0 8 L 2 4 Z', fill: color }));
    defs.append(arrow);
  }
  return defs;
}

function boundaryPoint(from, toward) {
  const dx = toward.x - from.x;
  const dy = toward.y - from.y;
  if (!dx && !dy) return from;
  const scale = 1 / Math.max(Math.abs(dx) / (from.width / 2 + 3), Math.abs(dy) / (from.height / 2 + 3));
  return { x: from.x + dx * scale, y: from.y + dy * scale };
}

function drawEdges(edges, positions, activeId) {
  const layer = svg('g', { fill: 'none', 'pointer-events': 'none', 'aria-hidden': 'true' });
  const pairs = new Map();
  for (const edge of edges) {
    const key = [edge.source, edge.target].sort().join('/');
    if (!pairs.has(key)) pairs.set(key, []);
    pairs.get(key).push(edge);
  }
  const paths = [];
  const hitAreas = svg('g');
  for (const pair of pairs.values()) {
    pair.forEach((edge, index) => {
      const a = positions.get(edge.source);
      const b = positions.get(edge.target);
      const highlighted = edge.source === activeId || edge.target === activeId;
      const offset = (index - (pair.length - 1) / 2) * (edge.source < edge.target ? 1 : -1) * 24;
      const distance = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const control = {
        x: (a.x + b.x) / 2 - offset * (b.y - a.y) / distance,
        y: (a.y + b.y) / 2 + offset * (b.x - a.x) / distance,
      };
      const start = boundaryPoint(a, control);
      const end = boundaryPoint(b, control);
      const subdued = distance > 900 ? .16 : .27;
      const d = `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`;
      const path = svg('path', {
        'data-edge': edge.id, 'data-kind': edge.kind,
        d,
        stroke: types[edge.kind], 'stroke-width': highlighted ? 4 : 2.05,
        opacity: highlighted ? 1 : activeId ? .05 : subdued, 'stroke-linecap': 'round',
      });
      if (highlighted && edge.note) {
        const hit = { 'data-edge-hit': edge.id, 'pointer-events': 'stroke' };
        hitAreas.append(svg('path', { ...hit, d, class: 'edge-hit' }));
        for (const [key, value] of Object.entries(hit)) path.setAttribute(key, value);
      }
      if (edge.directed) path.setAttribute('marker-end', `url(#arrow-${edge.kind})`);
      paths.push({ highlighted, path });
    });
  }
  paths.sort((a, b) => Number(a.highlighted) - Number(b.highlighted));
  layer.append(hitAreas, ...paths.map(entry => entry.path));
  return layer;
}

const textMeasure = document.createElement('canvas').getContext('2d');
function wrapLabel(name, width, font, weight, limit) {
  textMeasure.font = `${weight} ${font}px system-ui`;
  const measure = text => textMeasure.measureText(text).width;
  const lines = [''];
  for (const originalWord of name.split(/\s+/)) {
    let word = originalWord;
    let index = lines.length - 1;
    if (lines[index] && measure(`${lines[index]} ${word}`) <= width) {
      lines[index] += ` ${word}`;
      continue;
    }
    if (lines[index]) index = lines.push('') - 1;
    while (measure(word) > width) {
      let length = 1;
      while (length < word.length && measure(word.slice(0, length + 1)) <= width) length++;
      lines[index] = word.slice(0, length);
      word = word.slice(length);
      index = lines.push('') - 1;
    }
    lines[index] = word;
  }
  if (lines.length <= limit) return lines;
  let last = lines[limit - 1];
  while (last && measure(last + '…') > width) last = last.slice(0, -1);
  return [...lines.slice(0, limit - 1), last + '…'];
}

function drawNode(node, pos, linked, dimmed = false) {
  const active = profileOpen && selected === node.id;
  const { x, y, width, height } = pos;
  const item = svg('g', {
    'data-node': node.id, 'aria-label': personLabel(node), role: 'button',
    tabindex: selected === node.id || linked ? 0 : -1, class: 'graph-node',
    opacity: dimmed ? .24 : 1,
  });
  item.append(svg('title', {}, personLabel(node)));
  const box = {
    x: x - width / 2, y: y - height / 2, width, height,
    rx: 6,
    stroke: active ? '#253e35' : linked ? '#425648' : '#868477',
    'stroke-width': active ? 3 : linked ? 1.65 : .8,
  };
  let fill = node.color;
  if (node.secondaryCategory) {
    const id = `category-fill-${node.id}`;
    const diagonal = svg('linearGradient', { id, x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
    diagonal.append(...cardColors(node).map(color => svg('stop', { offset: '50%', 'stop-color': color })));
    const definitions = svg('defs');
    definitions.append(diagonal);
    item.append(definitions);
    fill = `url(#${id})`;
  }
  item.append(svg('rect', { ...box, fill }));
  let font = Math.min(17.5, width / 9.7);
  const weight = active ? 750 : 600;
  const labelWidth = width - 9;
  let lines;
  let textHeight;
  do {
    const titleFont = font * .8;
    const titleLines = node.label?.title ? wrapLabel(node.label.title, labelWidth, titleFont, 500, 3) : [];
    const nameLines = wrapLabel(node.label?.name ?? node.name, labelWidth, font, weight, 5);
    lines = [
      ...titleLines.map(text => ({ text, font: titleFont, weight: 500 })),
      ...nameLines.map(text => ({ text, font, weight })),
    ];
    textHeight = lines.reduce((sum, line) => sum + line.font * 1.15, 0);
    font -= .5;
  } while (textHeight > height - 8 && font > 5);
  const label = svg('text', {
    'text-anchor': 'middle',
    'dominant-baseline': 'central', fill: '#18251d', 'pointer-events': 'none',
  });
  let lineTop = y - textHeight / 2;
  for (const line of lines) {
    const advance = line.font * 1.15;
    label.append(svg('tspan', { x, y: lineTop + advance / 2,
      'font-size': line.font, 'font-weight': line.weight }, line.text));
    lineTop += advance;
  }
  item.append(label);
  if (node.profile?.historicity === 'historical') {
    item.append(svg('text', { x: box.x + 3, y: box.y + 3, class: 'graph-status historical-mark',
      'dominant-baseline': 'hanging', 'aria-hidden': 'true' }, '🪶'));
  }
  if (node.crossed) {
    item.append(svg('text', { x: box.x + width - 3, y: box.y + 3, class: 'graph-status death-mark',
      'dominant-baseline': 'hanging', 'text-anchor': 'end', 'aria-hidden': 'true' }, '💀'));
  }
  return item;
}

function drawMapZones() {
  const layer = svg('g', { class: 'map-regions', 'pointer-events': 'none', 'aria-hidden': 'true' });
  const { width, inset } = graph.layout;
  for (const zone of graph.layout.zones) {
    layer.append(svg('rect', { class: `map-region ${zone.id}`, x: inset, y: zone.top,
      width: width - 2 * inset, height: zone.bottom - zone.top, rx: 14 }));
    layer.append(svg('text', { class: 'map-region-title', x: width / 2, y: zone.titleY,
      'text-anchor': 'middle', 'dominant-baseline': 'central' }, zone.title.toLocaleUpperCase(language)));
  }
  for (const y of graph.layout.guideRows) {
    layer.append(svg('line', { class: 'map-guide', x1: inset + 9, x2: width - inset - 9, y1: y, y2: y }));
  }
  return layer;
}

function renderScene() {
  edgeTooltip.hidden = true;
  const kind = relationFilter.value;
  const positions = new Map(catalog.map(node => [node.id, nodeCenter(node)]));
  const neighbors = new Set(profileOpen ? connections().map(edge => other(edge, selected)) : []);
  const edges = graph.edges.filter(edge => !kind || edge.kind === kind);
  const parts = [drawMapZones(), makeMarkers(), drawEdges(edges, positions, profileOpen ? selected : undefined)];
  for (const [id, pos] of positions) {
    parts.push(drawNode(nodes.get(id), pos, neighbors.has(id), profileOpen && id !== selected && !neighbors.has(id)));
  }
  scene.replaceChildren(...parts);
  const people = catalog.length;
  const links = edges.length;
  const peopleWord = language === 'en' ? { one: 'character', other: 'characters' }
    : { one: 'персонаж', few: 'персонажа', many: 'персонажей' };
  const linksWord = language === 'en' ? { one: 'relationship', other: 'relationships' }
    : { one: 'связь', few: 'связи', many: 'связей' };
  const totals = `${people} ${peopleWord[pluralRules.select(people)]} · ${links} ${linksWord[pluralRules.select(links)]}`;
  for (const id of ['totals', 'compactTotals']) {
    if ($(id).textContent !== totals) $(id).textContent = totals;
  }
}

function updateCamera() {
  edgeTooltip.hidden = true;
  scene.setAttribute('viewBox', [camera.x, camera.y, camera.width, camera.height].join(' '));
  updateProfilePosition();
}

function overviewScale(width, height) {
  return Math.max(graph.layout.width / width, graph.layout.height / height);
}

function fit() {
  fitOnResize = true;
  const width = scene.clientWidth;
  const height = scene.clientHeight;
  if (!width || !height) return;
  const scale = overviewScale(width, height);
  camera.width = width * scale;
  camera.height = height * scale;
  camera.x = (graph.layout.width - camera.width) / 2;
  camera.y = (graph.layout.height - camera.height) / 2;
  updateCamera();
}

function focusSelected() {
  const { x, y, width, height } = nodeCenter(nodes.get(selected));
  const aspect = scene.clientWidth / scene.clientHeight;
  if (!Number.isFinite(aspect) || !aspect) return;
  fitOnResize = false;
  camera.height = Math.max(height * 2.4, width * 2.4 / aspect,
    Math.min(camera.height, scene.clientHeight * .95));
  camera.width = camera.height * aspect;
  camera.x = x - camera.width / 2;
  camera.y = y - camera.height / 2;
  updateCamera();
}

function limitViewWidth(width) {
  return Math.min(10000, Math.max(55, width));
}

function zoom(factor, anchorX = .5, anchorY = .5) {
  fitOnResize = false;
  const width = limitViewWidth(camera.width * factor);
  const height = camera.height * width / camera.width;
  camera.x += (camera.width - width) * anchorX;
  camera.y += (camera.height - height) * anchorY;
  camera.width = width;
  camera.height = height;
  updateCamera();
}

for (const id of ['catalogList', 'details']) {
  $(id).addEventListener('click', event => {
    const button = event.target.closest('[data-node]');
    if (!button) return;
    select(button.dataset.node);
    if (id === 'catalogList') toggleSearch(false);
  });
}
$('search').addEventListener('input', renderCatalog);
$('search').addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const id = $('catalogList').firstElementChild?.dataset.node;
  if (!id) return;
  select(id);
  toggleSearch(false);
});
function toggleSearch(open) {
  $('showSearch').setAttribute('aria-expanded', String(open));
  $('catalogPanel').hidden = !open;
  if (open) $('search').focus();
  else $('category').open = false;
}
$('showSearch').addEventListener('click', () => toggleSearch($('catalogPanel').hidden));
$('catalogPanel').addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  toggleSearch(false);
  $('showSearch').focus();
});
document.addEventListener('pointerdown', event => {
  for (const filter of document.querySelectorAll('.color-filter[open]')) {
    if (!filter.contains(event.target)) filter.open = false;
  }
  if (!$('catalogPanel').hidden && !$('catalogPanel').contains(event.target) &&
      !$('showSearch').contains(event.target)) toggleSearch(false);
});
window.addEventListener('blur', () => {
  if (!$('catalogPanel').hidden) toggleSearch(false);
});
$('showLegend').addEventListener('click', () => $('legend').showModal());
$('minus').addEventListener('click', () => zoom(1.25));
$('plus').addEventListener('click', () => zoom(.8));
$('fit').addEventListener('click', fit);
const fullscreenButton = $('fullscreen');
function expandMap(expanded) {
  document.body.classList.toggle('map-expanded', expanded);
  frameHost?.classList.toggle('is-expanded', expanded);
  if (frameSurface?.showPopover) {
    if (expanded) {
      frameSurface.setAttribute('popover', 'manual');
      frameSurface.showPopover();
    } else {
      frameSurface.hidePopover();
      frameSurface.removeAttribute('popover');
    }
  }
  fullscreenButton.setAttribute('aria-pressed', String(expanded));
  fullscreenButton.querySelector('.label').textContent = expanded ? translate('Свернуть') : translate('На весь экран');
  fullscreenButton.focus({ preventScroll: true });
}
fullscreenButton.addEventListener('click', () => {
  expandMap(!document.body.classList.contains('map-expanded'));
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || !document.body.classList.contains('map-expanded') ||
      document.querySelector('dialog[open], .color-filter[open]') || !$('catalogPanel').hidden || !popup.hidden) return;
  expandMap(false);
});

const toolbar = document.querySelector('.tools');
const statusbar = document.querySelector('.statusbar');
frameHost?.style.setProperty('--map-ratio', graph.layout.height / graph.layout.width);
const panelResize = new ResizeObserver(() => {
  const height = toolbar.offsetHeight;
  toolbar.parentElement.style.setProperty('--panel-height', `${height}px`);
  if (frameHost && !frameHost.classList.contains('is-expanded')) {
    frameHost.style.setProperty('--map-bars', `${height + statusbar.offsetHeight}px`);
  }
});
panelResize.observe(toolbar);
panelResize.observe(statusbar);

function closeProfile() {
  profileOpen = false;
  popup.hidden = true;
  setProfileCollapsed(false);
  renderDetails();
  renderScene();
  scene.focus({ preventScroll: true });
}

$('closeProfile').addEventListener('click', closeProfile);
collapseButton.addEventListener('click', () => setProfileCollapsed(!profileCollapsed));
popup.addEventListener('click', event => {
  if (profileCollapsed && event.target.closest('h2')) setProfileCollapsed(false);
});
$('stage').addEventListener('keydown', event => {
  if (event.key === 'Escape' && !popup.hidden) {
    event.preventDefault();
    closeProfile();
  }
});
new ResizeObserver(updateProfilePosition).observe(popup);

const stage = $('stage');
stage.addEventListener('pointermove', event => {
  const hit = event.target.closest('[data-edge-hit]');
  const edge = edgesById.get(hit?.dataset.edgeHit);
  edgeTooltip.hidden = !edge || Boolean(gesture) || event.pointerType === 'touch';
  if (edgeTooltip.hidden) return;
  if (edgeTooltip.textContent !== edge.note) edgeTooltip.textContent = edge.note;
  const frame = stage.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = edgeTooltip;
  const x = event.clientX - frame.left;
  const y = event.clientY - frame.top;
  const top = y >= height + 18 ? y - height - 10 : y + 13;
  edgeTooltip.style.left = `${Math.max(8, Math.min(x - width / 2, frame.width - width - 8))}px`;
  edgeTooltip.style.top = `${Math.max(8, Math.min(top, frame.height - height - 8))}px`;
});
for (const event of ['pointerleave', 'pointerdown', 'pointercancel']) {
  stage.addEventListener(event, () => { edgeTooltip.hidden = true; });
}

scene.addEventListener('click', event => {
  if (suppressClick) return;
  const item = event.target.closest('[data-node]');
  if (item) select(item.dataset.node, false);
  else if (profileOpen) closeProfile();
});
scene.addEventListener('wheel', event => {
  if (!event.deltaY) return;
  event.preventDefault();
  const rect = scene.getBoundingClientRect();
  const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1);
  zoom(Math.exp(Math.max(-.3, Math.min(.3, pixels * .0016))),
    (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
}, { passive: false });
function gesturePoint() {
  const [first, second] = pointers.values();
  if (!second) return { x: first.x, y: first.y, distance: 1 };
  return { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2,
    distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)) };
}

function startGesture() {
  gesture = { point: gesturePoint(), view: { ...camera } };
}

function captureGesture() {
  suppressClick = true;
  for (const id of pointers.keys()) scene.setPointerCapture(id);
  scene.classList.add('dragging');
}

scene.addEventListener('pointerdown', event => {
  if (event.button !== 0 || (event.pointerType !== 'touch' && (!event.isPrimary || pointers.size))) return;
  if (!pointers.size) suppressClick = false;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size <= 2) startGesture();
  if (pointers.size > 1) captureGesture();
});
scene.addEventListener('pointermove', event => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const point = gesturePoint();
  const { point: start, view } = gesture;
  if (!suppressClick) {
    if (Math.hypot(point.x - start.x, point.y - start.y) < 5) return;
    captureGesture();
  }
  fitOnResize = false;
  const rect = scene.getBoundingClientRect();
  const width = limitViewWidth(view.width * start.distance / point.distance);
  const height = view.height * width / view.width;
  // Keep the same point of the map under the finger or the midpoint of the pinch.
  camera.x = view.x + (start.x - rect.left) * view.width / rect.width - (point.x - rect.left) * width / rect.width;
  camera.y = view.y + (start.y - rect.top) * view.height / rect.height - (point.y - rect.top) * height / rect.height;
  camera.width = width;
  camera.height = height;
  updateCamera();
});

function finishPointer(event) {
  if (!pointers.delete(event.pointerId)) return;
  if (pointers.size) {
    startGesture();
    return;
  }
  gesture = undefined;
  scene.classList.remove('dragging');
}

scene.addEventListener('pointerup', finishPointer);
scene.addEventListener('pointercancel', finishPointer);
scene.addEventListener('lostpointercapture', event => {
  if (event.target === scene) finishPointer(event);
});
scene.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !suppressClick) finishPointer(event);
});
scene.addEventListener('keydown', event => {
  const item = event.target.closest('[data-node]');
  const shift = .13;
  switch (event.key) {
    case 'Enter': case ' ':
      if (!item) return;
      select(item.dataset.node, false);
      scene.focus({ preventScroll: true });
      break;
    case '+': case '=': zoom(.8); break;
    case '-': zoom(1.25); break;
    case '0': fit(); break;
    case 'ArrowLeft': fitOnResize = false; camera.x -= camera.width * shift; break;
    case 'ArrowRight': fitOnResize = false; camera.x += camera.width * shift; break;
    case 'ArrowUp': fitOnResize = false; camera.y -= camera.height * shift; break;
    case 'ArrowDown': fitOnResize = false; camera.y += camera.height * shift; break;
    default: return;
  }
  event.preventDefault();
  updateCamera();
});

makeLegend();
renderCatalog();
renderDetails();
renderScene();
updateProfile();
fit();
if (profileOpen) focusSelected();
let previousSize = [scene.clientWidth, scene.clientHeight];
new ResizeObserver(() => {
  const width = scene.clientWidth;
  const height = scene.clientHeight;
  const [oldWidth, oldHeight] = previousSize;
  if (!width || !height) return;
  previousSize = [width, height];
  if (fitOnResize || !oldWidth || !oldHeight) {
    fit();
    return;
  }
  // Keep the center and the zoom relative to a full overview as the viewport changes.
  const scale = camera.width / oldWidth * overviewScale(width, height) / overviewScale(oldWidth, oldHeight);
  const nextWidth = width * scale;
  const nextHeight = height * scale;
  camera.x += (camera.width - nextWidth) / 2;
  camera.y += (camera.height - nextHeight) / 2;
  camera.width = nextWidth;
  camera.height = nextHeight;
  updateCamera();
}).observe(scene);

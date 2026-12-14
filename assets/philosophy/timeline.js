/* The timeline of Western philosophy (/western_philosophy/): every person of
   timeline-data.json as a line from birth to death, all on one scale of
   years, colored and captioned by group. Drag to move, zoom with the wheel or
   a pinch, click a name or a group for its card.

   The data is made from philosophy/timeline.xlsx by philosophy/build_data.py:
   {eras: [names], people: [{name, group, era, born, died, color}]}, in the
   order of the sheets. Consecutive people of one group and era make a block;
   blocks are laid out in that order, each in the first rows where it fits,
   so that the timeline stays compact without changing the scale of time. */

const DATA_URL = '/assets/philosophy/timeline-data.json';

const YEAR = 4;          /* px per year at zoom 1 */
const ROW = 26;          /* height of a row */
const NAME_Y = 12;       /* baseline of a name in its row */
const BAR_Y = 16;        /* top of the line of a life in its row */
const BAR_H = 5;
const GAP = 12;          /* free space after a person in a row */
const GROUP_GAP = 9;     /* between a group's caption and its first person */
const RULER = 30;        /* height of the ruler of years */
const NAME_FONT = '600 11px system-ui, sans-serif';
const GROUP_FONT = 'italic 700 12px system-ui, sans-serif';
const MIN_SCALE = .03, MAX_SCALE = 4;

const $ = id => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const svg = (name, attributes = {}, parent) => {
  const element = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  parent?.append(element);
  return element;
};
const html = (name, text, className) => {
  const element = document.createElement(name);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const isDark = () => document.documentElement.dataset.theme === 'dark';

const stage = $('stage'), scene = $('scene'), world = $('world'), axis = $('axis'), card = $('card');

/* The page around the timeline, when it is shown in a frame on the site. */
const frameSurface = window.frameElement?.closest('.timeline-surface');
const frameHost = frameSurface?.closest('.timeline-preview');
if (!frameHost) document.body.classList.add('standalone');

/* ---------- Years ---------- */

/* Years before Christ are negative in the data; there is no year 0. */
function yearText(year) {
  return year < 0 ? `${-year} BC` : String(year);
}
function spanText({ born, died }) {
  return born < 0 && died > 0 ? `${-born} BC – ${died} AD` : born < 0 ? `${-born}–${-died} BC` : `${born}–${died}`;
}
function lifeText(person) {
  const { born, died } = person;
  const span = spanText(person);
  const age = died - born - (born < 0 && died > 0 ? 1 : 0);
  return `${span} · ${age} years`;
}

/* ---------- Colors ---------- */

function rgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  return [value >> 16 & 255, value >> 8 & 255, value & 255];
}
function mix([r, g, b], [r2, g2, b2], t) {
  const c = v => Math.round(v).toString(16).padStart(2, '0');
  return `#${c(r + (r2 - r) * t)}${c(g + (g2 - g) * t)}${c(b + (b2 - b) * t)}`;
}
function luminance([r, g, b]) {
  return (.2126 * r + .7152 * g + .0722 * b) / 255;
}
/* The color of a group as text and as a line, readable on the paper of the
   current theme: light colors are darkened for text in the light theme, and
   dark ones lightened in the dark theme. */
function colors(hex) {
  const color = rgb(hex), light = luminance(color);
  if (isDark()) {
    const t = light < .45 ? Math.min(.75, .62 - light) : 0;
    const shown = mix(color, [236, 230, 222], t);
    return { text: shown, bar: shown };
  }
  const t = light > .42 ? Math.min(.5, light - .3) : 0;
  return { text: mix(color, [20, 16, 12], t), bar: hex };
}

/* ---------- Layout ---------- */

const measure = document.createElement('canvas').getContext('2d');
function textWidth(text, font) {
  measure.font = font;
  return measure.measureText(text).width;
}

function layout(people) {
  const blocks = [];
  for (const [index, person] of people.entries()) {
    const last = blocks.at(-1);
    if (person.group && last?.group === person.group && last.era === person.era) last.members.push(index);
    else blocks.push({ group: person.group, era: person.era, color: person.color, members: [index] });
  }
  const rows = [];
  const free = (row, a, b) => !(rows[row] ?? []).some(([x, y]) => a < y && b > x);
  const take = (row, a, b) => (rows[row] ??= []).push([a, b]);
  for (const block of blocks) {
    /* Inside a block: each person in the first of its rows where it fits. */
    const inner = [];
    for (const index of block.members) {
      const person = people[index];
      const a = person.born * YEAR;
      const b = Math.max(person.died * YEAR, a + textWidth(person.name, NAME_FONT)) + GAP;
      person.box = [a, b];
      let row = inner.findIndex(spans => spans.every(([x, y]) => b <= x || a >= y));
      if (row === -1) row = inner.push([]) - 1;
      inner[row].push([a, b]);
      person.innerRow = row;
    }
    const start = Math.min(...block.members.map(index => people[index].box[0]));
    const middle = Math.floor((inner.length - 1) / 2);
    const label = block.group ? [start - GROUP_GAP - textWidth(block.group, GROUP_FONT) - 4, start] : null;
    /* The block: in the first rows from the top where all of it fits. */
    let top = 0;
    while (!(inner.every((spans, i) => spans.every(([a, b]) => free(top + i, a, b))) &&
             (!label || free(top + middle, ...label)))) top += 1;
    inner.forEach((spans, i) => spans.forEach(([a, b]) => take(top + i, a, b)));
    if (label) take(top + middle, ...label);
    for (const index of block.members) people[index].row = top + people[index].innerRow;
    Object.assign(block, { top, height: inner.length, start, labelRow: top + middle, labelStart: label?.[0] ?? start });
  }
  return { blocks, rows: rows.length };
}

/* ---------- Drawing ---------- */

let data, blocks, bounds, eras;
const personElements = [], groupElements = [];

function draw() {
  world.replaceChildren();
  const groupsLayer = svg('g', {}, world);
  const peopleLayer = svg('g', {}, world);
  for (const block of blocks) {
    if (!block.group) continue;
    const text = svg('text', {
      class: 'group-name dimmable', x: block.start - GROUP_GAP, y: block.labelRow * ROW + NAME_Y + 3,
      'text-anchor': 'end', 'data-group': block.group,
    }, groupsLayer);
    text.textContent = block.group;
    groupElements.push({ element: text, color: block.color, group: block.group });
  }
  for (const [index, person] of data.people.entries()) {
    const y = person.row * ROW;
    const g = svg('g', { class: 'person dimmable', 'data-index': index }, peopleLayer);
    svg('title', {}, g).textContent = `${person.name}, ${lifeText(person)}`;
    svg('rect', { class: 'hit', x: person.box[0], y, width: person.box[1] - person.box[0] - GAP / 2, height: ROW }, g);
    const name = svg('text', { class: 'person-name', x: person.box[0], y: y + NAME_Y }, g);
    name.textContent = person.name;
    const bar = svg('rect', {
      class: 'bar', x: person.born * YEAR, y: y + BAR_Y,
      width: Math.max(3, (person.died - person.born) * YEAR), height: BAR_H, rx: BAR_H / 2,
    }, g);
    personElements[index] = { g, name, bar };
  }
  paint();
}

function paint() {
  for (const [index, person] of data.people.entries()) {
    const { text, bar } = colors(person.group ? person.color : isDark() ? '#e6e0d8' : '#2b2824');
    personElements[index].name.setAttribute('fill', text);
    personElements[index].bar.setAttribute('fill', bar);
  }
  for (const { element, color } of groupElements) element.setAttribute('fill', colors(color).text);
}

/* ---------- The view: a scale and a shift of the world ---------- */

const view = { s: 1, x: 0, y: 0 };
const size = () => [stage.clientWidth, stage.clientHeight];

function clampView() {
  const [w, h] = size();
  const clampAxis = (value, low, high) => low > high ? (low + high) / 2 : Math.min(Math.max(value, low), high);
  view.x = clampAxis(view.x, w - 80 - bounds.x2 * view.s, 80 - bounds.x1 * view.s);
  view.y = clampAxis(view.y, h - 60 - bounds.y2 * view.s, RULER + 14 - bounds.y1 * view.s);
}

function apply() {
  clampView();
  world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.s})`);
  scene.classList.toggle('hide-names', view.s * 11 < 5.5);
  scene.classList.toggle('hide-groups', view.s * 12 < 5);
  drawAxis();
}

const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
function drawAxis() {
  const [w, h] = size();
  const perYear = view.s * YEAR;
  const step = STEPS.find(s => s * perYear >= 74) ?? 1000;
  const from = Math.ceil(-view.x / perYear / step) * step;
  const to = (w - view.x) / perYear;
  axis.replaceChildren();
  const grid = svg('g', {}, axis);
  const labels = [];
  for (let year = from; year <= to; year += step) {
    const x = Math.round(year * perYear + view.x) + .5;
    svg('line', { class: `grid${year % (step * 5) === 0 ? '' : ' grid--major'}`, x1: x, x2: x, y1: RULER, y2: h }, grid);
    labels.push([x, year]);
  }
  svg('rect', { class: 'ruler', x: 0, y: 0, width: w, height: RULER }, axis);
  svg('line', { class: 'ruler-line', x1: 0, x2: w, y1: RULER - .5, y2: RULER - .5 }, axis);
  for (const [x, year] of labels) {
    svg('text', { class: 'tick', x, y: 19.5, 'text-anchor': 'middle' }, axis).textContent = year === 0 ? 'BC | AD' : yearText(year);
  }
}

function zoomAt(factor, cx, cy) {
  const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, view.s * factor));
  view.x = cx - (cx - view.x) * s / view.s;
  view.y = cy - (cy - view.y) * s / view.s;
  view.s = s;
  apply();
}

let animation;
function animateTo(target, duration = 420) {
  cancelAnimationFrame(animation);
  const start = { ...view }, began = performance.now();
  const step = now => {
    const t = Math.min(1, (now - began) / duration), e = 1 - (1 - t) ** 3;
    view.s = start.s + (target.s - start.s) * e;
    view.x = start.x + (target.x - start.x) * e;
    view.y = start.y + (target.y - start.y) * e;
    apply();
    if (t < 1) animation = requestAnimationFrame(step);
  };
  animation = requestAnimationFrame(step);
}

function fit(box, maxScale = 1.3) {
  const [w, h] = size(), pad = 24;
  const s = Math.min(maxScale, (w - 2 * pad) / (box.x2 - box.x1), (h - RULER - 2 * pad) / (box.y2 - box.y1));
  return { s, x: (w - (box.x1 + box.x2) * s) / 2, y: RULER + (h - RULER - (box.y1 + box.y2) * s) / 2 };
}

function centerOn(person) {
  const [w, h] = size(), s = Math.max(view.s, 1);
  const x = (person.box[0] + person.box[1]) / 2, y = person.row * ROW + ROW / 2;
  animateTo({ s, x: w / 2 - x * s, y: RULER + (h - RULER) / 2 - y * s });
}

/* ---------- Moving: drag, wheel, pinch, keys ---------- */

const pointers = new Map();
let gesture = null;

stage.addEventListener('pointerdown', event => {
  if (event.target.closest('.card') || event.button > 0) return;
  cancelAnimationFrame(animation);
  stage.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size === 1) gesture = { target: event.target, x: event.clientX, y: event.clientY, moved: false };
  else gesture = { ...gesture, moved: true };
});
stage.addEventListener('pointermove', event => {
  const last = pointers.get(event.pointerId);
  if (!last) return;
  const now = { x: event.clientX, y: event.clientY };
  if (pointers.size === 1) {
    view.x += now.x - last.x;
    view.y += now.y - last.y;
    if (Math.hypot(now.x - gesture.x, now.y - gesture.y) > 4) {
      gesture.moved = true;
      stage.classList.add('is-dragging');
    }
    pointers.set(event.pointerId, now);
    apply();
  } else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const other = a === last ? b : a;
    const before = Math.hypot(last.x - other.x, last.y - other.y);
    const after = Math.hypot(now.x - other.x, now.y - other.y);
    pointers.set(event.pointerId, now);
    const box = stage.getBoundingClientRect();
    view.x += (now.x - last.x) / 2;
    view.y += (now.y - last.y) / 2;
    if (before > 0) zoomAt(after / before, (now.x + other.x) / 2 - box.left, (now.y + other.y) / 2 - box.top);
    else apply();
  }
});
function release(event) {
  if (!pointers.delete(event.pointerId)) return;
  if (pointers.size) return;
  stage.classList.remove('is-dragging');
  if (gesture && !gesture.moved && event.type === 'pointerup') clickAt(gesture.target);
  gesture = null;
}
stage.addEventListener('pointerup', release);
stage.addEventListener('pointercancel', release);

stage.addEventListener('wheel', event => {
  if (event.target.closest('.card')) return;
  event.preventDefault();
  const box = stage.getBoundingClientRect();
  if (event.shiftKey && !event.ctrlKey) {
    view.x -= event.deltaY || event.deltaX;
    apply();
  } else if (!event.ctrlKey && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
    view.x -= event.deltaX;
    apply();
  } else {
    const unit = event.deltaMode === 1 ? 16 : 1;
    zoomAt(Math.exp(-event.deltaY * unit * (event.ctrlKey ? .01 : .0016)), event.clientX - box.left, event.clientY - box.top);
  }
}, { passive: false });

stage.addEventListener('keydown', event => {
  const [w, h] = size(), move = 80;
  const keys = {
    ArrowLeft: () => { view.x += move; apply(); }, ArrowRight: () => { view.x -= move; apply(); },
    ArrowUp: () => { view.y += move; apply(); }, ArrowDown: () => { view.y -= move; apply(); },
    '+': () => zoomAt(1.25, w / 2, h / 2), '=': () => zoomAt(1.25, w / 2, h / 2), '-': () => zoomAt(.8, w / 2, h / 2),
  };
  if (keys[event.key]) { event.preventDefault(); keys[event.key](); }
});

$('zoomIn').addEventListener('click', () => { const [w, h] = size(); zoomAt(1.35, w / 2, h / 2); });
$('zoomOut').addEventListener('click', () => { const [w, h] = size(); zoomAt(1 / 1.35, w / 2, h / 2); });

/* ---------- Selection and the card ---------- */

let selection = null;

function clickAt(target) {
  const person = target.closest?.('.person');
  const group = target.closest?.('.group-name');
  if (person) selectPerson(Number(person.dataset.index));
  else if (group) selectGroup(group.dataset.group);
  else clearSelection();
}

function highlight(related, selected) {
  scene.classList.add('has-focus');
  for (const [index, { g }] of personElements.entries()) {
    g.classList.toggle('is-related', related.has(index));
    g.classList.toggle('is-selected', index === selected);
  }
  for (const { element, group } of groupElements) {
    element.classList.toggle('is-related', [...related].some(index => data.people[index].group === group));
  }
}

function membersOf(group) {
  return data.people.map((person, index) => index).filter(index => data.people[index].group === group)
    .sort((a, b) => data.people[a].born - data.people[b].born);
}

function memberList(indexes, current) {
  const list = html('ul', undefined, 'members');
  for (const index of indexes) {
    const person = data.people[index];
    const item = html('li');
    const button = html('button', undefined, `option${index === current ? ' is-current' : ''}`);
    button.type = 'button';
    button.append(html('span', person.name, 'option-name'), html('span', spanText(person), 'option-extra'));
    button.addEventListener('click', () => selectPerson(index, { focus: true }));
    item.append(button);
    list.append(item);
  }
  return list;
}

function openCard(...children) {
  const close = html('button', '×', 'card-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  close.addEventListener('click', clearSelection);
  card.replaceChildren(close, ...children);
  card.hidden = false;
  card.scrollTop = 0;
}

function groupChip(group, color) {
  const chip = html('button', undefined, 'chip');
  chip.type = 'button';
  const swatch = html('span', undefined, 'swatch');
  swatch.style.background = colors(color).bar;
  chip.append(swatch, html('span', group));
  chip.style.color = colors(color).text;
  chip.addEventListener('click', () => selectGroup(group));
  return chip;
}

function selectPerson(index, { focus = false } = {}) {
  const person = data.people[index];
  selection = { person: index };
  const members = person.group ? membersOf(person.group) : [index];
  highlight(new Set(members), index);
  const parts = [html('h2', person.name), html('p', lifeText(person), 'years')];
  if (person.group) parts.push(groupChip(person.group, person.color));
  else parts.push(html('p', 'Not in a group', 'era-line'));
  parts.push(html('p', `${person.era} thought`, 'era-line'));
  if (members.length > 1) parts.push(html('h3', 'In this group'), memberList(members, index));
  openCard(...parts);
  if (focus) centerOn(person);
}

function selectGroup(group) {
  selection = { group };
  const members = membersOf(group);
  highlight(new Set(members), -1);
  const first = data.people[members[0]];
  const born = Math.min(...members.map(i => data.people[i].born));
  const died = Math.max(...members.map(i => data.people[i].died));
  const title = html('h2');
  title.append(groupChip(group, first.color));
  title.querySelector('.chip').style.font = 'inherit';
  openCard(title, html('p', `${members.length} ${members.length === 1 ? 'person' : 'people'} · ${yearText(born)} – ${yearText(died)}`, 'years'),
    memberList(members, -1));
}

function clearSelection() {
  selection = null;
  scene.classList.remove('has-focus');
  for (const { g } of personElements) g.classList.remove('is-related', 'is-selected');
  card.hidden = true;
}

/* ---------- Search and eras ---------- */

const plain = text => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function renderResults() {
  const query = plain($('search').value.trim());
  const found = data.people.map((person, index) => index)
    .filter(index => !query || plain(data.people[index].name).includes(query))
    .sort((a, b) => data.people[a].name.localeCompare(data.people[b].name));
  const list = $('results');
  list.replaceChildren();
  if (!found.length) list.append(html('p', 'Nobody with this name.', 'empty'));
  for (const index of found.slice(0, 80)) {
    const person = data.people[index];
    const button = html('button', undefined, 'option');
    button.type = 'button';
    button.setAttribute('role', 'listitem');
    button.append(html('span', person.name, 'option-name'), html('span', spanText(person), 'option-extra'));
    button.addEventListener('click', () => {
      $('find').open = false;
      selectPerson(index, { focus: true });
    });
    list.append(button);
  }
}
$('search').addEventListener('input', renderResults);
$('search').addEventListener('keydown', event => {
  if (event.key === 'Enter') $('results').querySelector('.option')?.click();
});
$('find').addEventListener('toggle', () => {
  if ($('find').open) { renderResults(); $('search').focus(); }
});

function buildEras() {
  const list = $('eraList');
  const whole = html('button', undefined, 'option');
  whole.type = 'button';
  whole.append(html('span', 'All of history', 'option-name'));
  whole.addEventListener('click', () => { $('eras').open = false; animateTo(fit(bounds, 1)); });
  list.append(whole);
  for (const era of eras) {
    const button = html('button', undefined, 'option');
    button.type = 'button';
    button.append(html('span', era.name, 'option-name'), html('span', `${yearText(era.born)} – ${yearText(era.died)}`, 'option-extra'));
    button.addEventListener('click', () => { $('eras').open = false; animateTo(fit(era)); });
    list.append(button);
  }
}

document.addEventListener('pointerdown', event => {
  for (const menu of document.querySelectorAll('details.menu[open]')) {
    if (!menu.contains(event.target)) menu.open = false;
  }
});

/* ---------- Legend ---------- */

$('showLegend').addEventListener('click', () => $('legend').showModal());
$('legend').addEventListener('click', event => {
  const box = $('legend').getBoundingClientRect();
  if (event.target === $('legend') && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) $('legend').close();
});

/* ---------- Full page, like the map of War and Peace ---------- */

const fullscreenButton = $('fullscreen');
function expand(expanded) {
  document.body.classList.toggle('is-expanded', expanded);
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
  fullscreenButton.querySelector('.label').textContent = expanded ? 'Close full screen' : 'Full screen';
  fullscreenButton.focus({ preventScroll: true });
}
fullscreenButton.addEventListener('click', () => expand(!document.body.classList.contains('is-expanded')));

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  const menu = document.querySelector('details.menu[open]');
  if (menu) { menu.open = false; return; }
  if (selection) { clearSelection(); return; }
  if (document.body.classList.contains('is-expanded')) expand(false);
});

/* ---------- Theme and size ---------- */

new MutationObserver(() => data && paint()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
let lastSize = '';
new ResizeObserver(() => {
  const now = size().join('x');
  if (data && now !== lastSize) { lastSize = now; apply(); }
}).observe(stage);

/* ---------- Start ---------- */

fetch(DATA_URL).then(response => response.json()).then(loaded => {
  data = loaded;
  const result = layout(data.people);
  blocks = result.blocks;
  const x1 = Math.min(...blocks.map(block => block.labelStart));
  const x2 = Math.max(...data.people.map(person => person.box[1]));
  bounds = { x1, x2, y1: 0, y2: result.rows * ROW };
  eras = data.eras.map(name => {
    const members = data.people.filter(person => person.era === name);
    const inEra = blocks.filter(block => block.era === name);
    return {
      name,
      born: Math.min(...members.map(person => person.born)),
      died: Math.max(...members.map(person => person.died)),
      x1: Math.min(...inEra.map(block => block.labelStart)),
      x2: Math.max(...members.map(person => person.box[1])),
      y1: Math.min(...members.map(person => person.row)) * ROW,
      y2: (Math.max(...members.map(person => person.row)) + 1) * ROW,
    };
  }).filter(era => Number.isFinite(era.born));
  draw();
  buildEras();
  const groups = new Set(data.people.map(person => person.group).filter(Boolean));
  $('totals').textContent = `${data.people.length} thinkers · ${groups.size} groups`;
  /* The first view: the beginning of history, at full size. */
  view.s = 1;
  view.x = 24 - bounds.x1;
  view.y = RULER + 14;
  lastSize = size().join('x');
  apply();
  document.body.classList.add('is-ready');
}).catch(error => {
  console.error(error);
  $('status').textContent = 'The timeline could not be loaded.';
});

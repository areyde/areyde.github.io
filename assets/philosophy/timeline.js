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
const GROUP_FONT = 'italic 700 11px system-ui, sans-serif';
const GROUP_PAD = 5;     /* inside the frame of a group's caption, left and right */
/* Icons of the eras in the menu: Font Awesome Free 6 solid (CC BY 4.0,
   https://fontawesome.com/license/free), by the name of the sheet. */
const ERA_ICONS = {
  'Ancient': ['0 0 512 512', 'M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160l0 8c0 13.3 10.7 24 24 24l400 0c13.3 0 24-10.7 24-24l0-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224l-64 0 0 196.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512l448 0c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1L448 224l-64 0 0 192-40 0 0-192-64 0 0 192-48 0 0-192-64 0 0 192-40 0 0-192zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'],  /* building-columns */
  'Medieval': ['0 0 448 512', 'M32 192L32 48c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 144c0 10.1-4.7 19.6-12.8 25.6L352 256l16 144L80 400 96 256 44.8 217.6C36.7 211.6 32 202.1 32 192zm176 96l32 0c8.8 0 16-7.2 16-16l0-48c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 48c0 8.8 7.2 16 16 16zM22.6 473.4L64 432l320 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L38.6 512C26.1 512 16 501.9 16 489.4c0-6 2.4-11.8 6.6-16z'],  /* chess-rook */
  'Renaissance': ['0 0 512 512', 'M512 256c0 .9 0 1.8 0 2.7c-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48c0 3.4 .4 6.7 1 9.9c2.1 10.2 6.5 20 10.8 29.9c6.1 13.8 12.1 27.5 12.1 42c0 31.8-21.6 60.7-53.4 62c-3.5 .1-7 .2-10.6 .2C114.6 512 0 397.4 0 256S114.6 0 256 0S512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z'],  /* palette */
  'Early Modern': ['0 0 384 512', 'M272 384c9.6-31.9 29.5-59.1 49.2-86.2c0 0 0 0 0 0c5.2-7.1 10.4-14.2 15.4-21.4c19.8-28.5 31.4-63 31.4-100.3C368 78.8 289.2 0 192 0S16 78.8 16 176c0 37.3 11.6 71.9 31.4 100.3c5 7.2 10.2 14.3 15.4 21.4c0 0 0 0 0 0c19.8 27.1 39.7 54.4 49.2 86.2l160 0zM192 512c44.2 0 80-35.8 80-80l0-16-160 0 0 16c0 44.2 35.8 80 80 80zM112 176c0 8.8-7.2 16-16 16s-16-7.2-16-16c0-61.9 50.1-112 112-112c8.8 0 16 7.2 16 16s-7.2 16-16 16c-44.2 0-80 35.8-80 80z'],  /* lightbulb */
  'Late Modern': ['0 0 576 512', 'M64 32C46.3 32 32 46.3 32 64l0 240 0 48 0 80c0 26.5 21.5 48 48 48l416 0c26.5 0 48-21.5 48-48l0-128 0-151.8c0-18.2-19.4-29.7-35.4-21.1L352 215.4l0-63.2c0-18.2-19.4-29.7-35.4-21.1L160 215.4 160 64c0-17.7-14.3-32-32-32L64 32z'],  /* industry */
  'Contemporary': ['0 0 512 512', 'M256 398.8c-11.8 5.1-23.4 9.7-34.9 13.5c16.7 33.8 31 35.7 34.9 35.7s18.1-1.9 34.9-35.7c-11.4-3.9-23.1-8.4-34.9-13.5zM446 256c33 45.2 44.3 90.9 23.6 128c-20.2 36.3-62.5 49.3-115.2 43.2c-22 52.1-55.6 84.8-98.4 84.8s-76.4-32.7-98.4-84.8c-52.7 6.1-95-6.8-115.2-43.2C21.7 346.9 33 301.2 66 256c-33-45.2-44.3-90.9-23.6-128c20.2-36.3 62.5-49.3 115.2-43.2C179.6 32.7 213.2 0 256 0s76.4 32.7 98.4 84.8c52.7-6.1 95 6.8 115.2 43.2c20.7 37.1 9.4 82.8-23.6 128zm-65.8 67.4c-1.7 14.2-3.9 28-6.7 41.2c31.8 1.4 38.6-8.7 40.2-11.7c2.3-4.2 7-17.9-11.9-48.1c-6.8 6.3-14 12.5-21.6 18.6zm-6.7-175.9c2.8 13.1 5 26.9 6.7 41.2c7.6 6.1 14.8 12.3 21.6 18.6c18.9-30.2 14.2-44 11.9-48.1c-1.6-2.9-8.4-13-40.2-11.7zM290.9 99.7C274.1 65.9 259.9 64 256 64s-18.1 1.9-34.9 35.7c11.4 3.9 23.1 8.4 34.9 13.5c11.8-5.1 23.4-9.7 34.9-13.5zm-159 88.9c1.7-14.3 3.9-28 6.7-41.2c-31.8-1.4-38.6 8.7-40.2 11.7c-2.3 4.2-7 17.9 11.9 48.1c6.8-6.3 14-12.5 21.6-18.6zM110.2 304.8C91.4 335 96 348.7 98.3 352.9c1.6 2.9 8.4 13 40.2 11.7c-2.8-13.1-5-26.9-6.7-41.2c-7.6-6.1-14.8-12.3-21.6-18.6zM336 256a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zm-80-32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'],  /* atom */
};
const MIN_SCALE = .03, MAX_SCALE = 4;

/* People still alive have no death in the data; their lines run to today. */
const NOW = new Date().getFullYear();
const end = person => person.died ?? NOW;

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

const stage = $('stage'), scene = $('scene'), world = $('world'), axis = $('axis'), ruler = $('ruler'), card = $('card');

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
  if (died === null) return `${born} – today`;
  return born < 0 && died > 0 ? `${-born} BC – ${died} AD` : born < 0 ? `${-born}–${-died} BC` : `${born}–${died}`;
}
function lifeText(person) {
  const { born } = person, died = end(person);
  const age = died - born - (born < 0 && died > 0 ? 1 : 0);
  return `${spanText(person)} · ${age} years${person.died === null ? ', alive' : ''}`;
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
      const b = Math.max(end(person) * YEAR, a + textWidth(person.name, NAME_FONT)) + GAP;
      person.box = [a, b];
      let row = inner.findIndex(spans => spans.every(([x, y]) => b <= x || a >= y));
      if (row === -1) row = inner.push([]) - 1;
      inner[row].push([a, b]);
      person.innerRow = row;
    }
    const start = Math.min(...block.members.map(index => people[index].box[0]));
    /* The caption, in a frame, right before the first person of the middle
       row of the block, so that it stands next to its group. */
    const middle = Math.floor((inner.length - 1) / 2);
    const rowStart = Math.min(...inner[middle].map(([a]) => a));
    const labelWidth = block.group ? textWidth(block.group, GROUP_FONT) + 2 * GROUP_PAD : 0;
    const label = block.group ? [rowStart - GROUP_GAP - labelWidth - 6, rowStart] : null;
    /* The block: in the first rows from the top where all of it fits. */
    let top = 0;
    while (!(inner.every((spans, i) => spans.every(([a, b]) => free(top + i, a, b))) &&
             (!label || free(top + middle, ...label)))) top += 1;
    inner.forEach((spans, i) => spans.forEach(([a, b]) => take(top + i, a, b)));
    if (label) take(top + middle, ...label);
    for (const index of block.members) people[index].row = top + people[index].innerRow;
    Object.assign(block, {
      top, height: inner.length, start, labelRow: top + middle, labelEnd: rowStart - GROUP_GAP, labelWidth,
      labelStart: label ? Math.min(label[0], start) : start,
    });
  }
  return { blocks, rows: rows.length };
}

/* ---------- Drawing ---------- */

let data, blocks, bounds, eras;
const personElements = [], groupElements = [];

function draw() {
  world.replaceChildren();
  /* The line of a living person fades out towards today. */
  const defs = svg('defs', {}, world);
  const fade = svg('linearGradient', { id: 'alive-fade' }, defs);
  svg('stop', { offset: '.7', 'stop-color': '#fff' }, fade);
  svg('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': '0' }, fade);
  const mask = svg('mask', { id: 'alive', maskContentUnits: 'objectBoundingBox' }, defs);
  svg('rect', { width: 1, height: 1, fill: 'url(#alive-fade)' }, mask);
  const groupsLayer = svg('g', {}, world);
  const peopleLayer = svg('g', {}, world);
  for (const block of blocks) {
    if (!block.group) continue;
    const y = block.labelRow * ROW;
    const g = svg('g', { class: 'group-label dimmable', 'data-group': block.group }, groupsLayer);
    svg('title', {}, g).textContent = block.group;
    const frame = svg('rect', {
      class: 'group-frame', x: block.labelEnd - block.labelWidth, y: y + 4.5,
      width: block.labelWidth, height: 16, rx: 3,
    }, g);
    const text = svg('text', { class: 'group-name', x: block.labelEnd - GROUP_PAD, y: y + 16.2, 'text-anchor': 'end' }, g);
    text.textContent = block.group;
    groupElements.push({ element: g, text, frame, color: block.color, group: block.group });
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
      width: Math.max(3, (end(person) - person.born) * YEAR), height: BAR_H, rx: BAR_H / 2,
    }, g);
    if (person.died === null) bar.setAttribute('mask', 'url(#alive)');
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
  for (const { text, frame, color } of groupElements) {
    text.setAttribute('fill', colors(color).text);
    frame.setAttribute('stroke', colors(color).text);
  }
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
  ruler.replaceChildren();
  const grid = svg('g', {}, axis);
  const labels = [];
  for (let year = from; year <= to; year += step) {
    const x = Math.round(year * perYear + view.x) + .5;
    svg('line', { class: `grid${year % (step * 5) === 0 ? '' : ' grid--major'}`, x1: x, x2: x, y1: RULER, y2: h }, grid);
    labels.push([x, year]);
  }
  /* The ruler is above the timeline, so that names moved under it are hidden. */
  svg('rect', { class: 'ruler', x: 0, y: 0, width: w, height: RULER }, ruler);
  svg('line', { class: 'ruler-line', x1: 0, x2: w, y1: RULER - .5, y2: RULER - .5 }, ruler);
  for (const [x, year] of labels) {
    svg('text', { class: 'tick', x, y: 19.5, 'text-anchor': 'middle' }, ruler).textContent = year === 0 ? 'BC | AD' : yearText(year);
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

$('fitAll').addEventListener('click', () => animateTo(fit(bounds, 1)));
$('zoomIn').addEventListener('click', () => { const [w, h] = size(); zoomAt(1.35, w / 2, h / 2); });
$('zoomOut').addEventListener('click', () => { const [w, h] = size(); zoomAt(1 / 1.35, w / 2, h / 2); });

/* ---------- Selection and the card ---------- */

let selection = null;

function clickAt(target) {
  const person = target.closest?.('.person');
  const group = target.closest?.('.group-label');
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
  const died = Math.max(...members.map(i => end(data.people[i])));
  const title = html('h2');
  title.append(groupChip(group, first.color));
  title.querySelector('.chip').style.font = 'inherit';
  openCard(title, html('p', `${members.length} ${members.length === 1 ? 'person' : 'people'} · ${yearText(born)} – ${died >= NOW ? 'today' : yearText(died)}`, 'years'),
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

function eraIcon(name) {
  const icon = html('span', undefined, 'era-icon');
  const [box, path] = ERA_ICONS[name] ?? [];
  if (path) svg('path', { d: path }, svg('svg', { viewBox: box, 'aria-hidden': 'true' }, icon));
  return icon;
}

/* The menu of groups: under each era, its groups in the order in which they
   start on the timeline. */
function buildGroups() {
  const list = $('groupList');
  for (const era of eras) {
    const heading = html('p', undefined, 'menu-heading');
    heading.append(eraIcon(era.name), html('span', era.name));
    list.append(heading);
    const seen = new Map();
    for (const block of [...blocks].filter(b => b.era === era.name && b.group).sort((a, b) => a.start - b.start)) {
      if (!seen.has(block.group)) seen.set(block.group, []);
      seen.get(block.group).push(block);
    }
    for (const [group, inEra] of seen) {
      const button = html('button', undefined, 'option');
      button.type = 'button';
      const swatch = html('span', undefined, 'swatch');
      swatch.style.background = colors(inEra[0].color).bar;
      const count = inEra.reduce((sum, block) => sum + block.members.length, 0);
      button.append(swatch, html('span', group, 'option-name'), html('span', String(count), 'option-extra'));
      button.addEventListener('click', () => {
        $('groups').open = false;
        selectGroup(group);
        const people = inEra.flatMap(block => block.members.map(index => data.people[index]));
        animateTo(fit({
          x1: Math.min(...inEra.map(block => block.labelStart)),
          x2: Math.max(...people.map(person => person.box[1])),
          y1: Math.min(...inEra.map(block => block.top)) * ROW,
          y2: Math.max(...inEra.map(block => block.top + block.height)) * ROW,
        }, 1.2));
      });
      list.append(button);
    }
  }
}

function buildEras() {
  const list = $('eraList');
  for (const era of eras) {
    const button = html('button', undefined, 'option');
    button.type = 'button';
    button.append(eraIcon(era.name), html('span', era.name, 'option-name'));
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
      died: Math.max(...members.map(person => end(person))),
      x1: Math.min(...inEra.map(block => block.labelStart)),
      x2: Math.max(...members.map(person => person.box[1])),
      y1: Math.min(...members.map(person => person.row)) * ROW,
      y2: (Math.max(...members.map(person => person.row)) + 1) * ROW,
    };
  }).filter(era => Number.isFinite(era.born));
  draw();
  buildGroups();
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

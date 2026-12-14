/* The map of my travels (/travels/): every place I have been to and every
   plane, train and ship track, as a flat map or as a globe.

   The data comes from travels/talkmap.ipynb, whose last cell writes
   /travels/travels-data.json from the same markers and tracks as the old
   folium map: places {lat, lng, kind, popup} and tracks {kind, popup, path}.
   Drawn with MapLibre GL JS (maplibre-gl.js, BSD-3-Clause) over the standard
   OpenStreetMap tiles; in the dark theme the same tiles are inverted. Marker icons are Font Awesome Free 6 solid
   icons (CC BY 4.0, https://fontawesome.com/license/free). */

const DATA_URL = '/travels/travels-data.json';

/* Places: the colour of the pin, its icon, its order (higher is drawn on
   top) and its name in the layers menu. The colours are those of the legend
   on the page. */
const PLACES = {
  home:    { color: '#cd3b28', order: 7, label: 'Home town' },
  living:  { color: '#f4942e', order: 6, label: 'Lived there' },
  work:    { color: '#57306f', order: 5, label: 'Work' },
  studies: { color: '#37a7da', order: 4, label: 'Studies' },
  travel:  { color: '#6eaa25', order: 3, label: 'Travel' },
  transit: { color: '#a0a0a0', order: 1, label: 'Transit (airports)' },
  train:   { color: '#a0a0a0', order: 2, label: 'Transit (stations)' },
};
const TRACKS = {
  flight: { label: 'Flights', light: '#1f3fa6', dark: '#7d9bff' },
  train:  { label: 'Trains',  light: '#9b1c1c', dark: '#ff7b7b' },
  ship:   { label: 'Ships',   light: '#14713a', dark: '#5fd38c' },
};
/* Font Awesome Free 6 solid: house, house, briefcase, building-columns,
   suitcase-rolling, plane, train-subway. */
const ICONS = {
  home: { w: 576, h: 512, d: 'M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z' },
  living: { w: 576, h: 512, d: 'M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z' },
  work: { w: 512, h: 512, d: 'M184 48l144 0c4.4 0 8 3.6 8 8l0 40L176 96l0-40c0-4.4 3.6-8 8-8zm-56 8l0 40L64 96C28.7 96 0 124.7 0 160l0 96 192 0 128 0 192 0 0-96c0-35.3-28.7-64-64-64l-64 0 0-40c0-30.9-25.1-56-56-56L184 0c-30.9 0-56 25.1-56 56zM512 288l-192 0 0 32c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-32L0 288 0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-128z' },
  studies: { w: 512, h: 512, d: 'M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160l0 8c0 13.3 10.7 24 24 24l400 0c13.3 0 24-10.7 24-24l0-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224l-64 0 0 196.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512l448 0c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1L448 224l-64 0 0 192-40 0 0-192-64 0 0 192-48 0 0-192-64 0 0 192-40 0 0-192zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' },
  travel: { w: 384, h: 512, d: 'M144 56c0-4.4 3.6-8 8-8l80 0c4.4 0 8 3.6 8 8l0 72-96 0 0-72zm176 72l-32 0 0-72c0-30.9-25.1-56-56-56L152 0C121.1 0 96 25.1 96 56l0 72-32 0c-35.3 0-64 28.7-64 64L0 416c0 35.3 28.7 64 64 64c0 17.7 14.3 32 32 32s32-14.3 32-32l128 0c0 17.7 14.3 32 32 32s32-14.3 32-32c35.3 0 64-28.7 64-64l0-224c0-35.3-28.7-64-64-64zM112 224l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 128l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z' },
  transit: { w: 576, h: 512, d: 'M482.3 192c34.2 0 93.7 29 93.7 64c0 36-59.5 64-93.7 64l-116.6 0L265.2 495.9c-5.7 10-16.3 16.1-27.8 16.1l-56.2 0c-10.6 0-18.3-10.2-15.4-20.4l49-171.6L112 320 68.8 377.6c-3 4-7.8 6.4-12.8 6.4l-42 0c-7.8 0-14-6.3-14-14c0-1.3 .2-2.6 .5-3.9L32 256 .5 145.9c-.4-1.3-.5-2.6-.5-3.9c0-7.8 6.3-14 14-14l42 0c5 0 9.8 2.4 12.8 6.4L112 192l102.9 0-49-171.6C162.9 10.2 170.6 0 181.2 0l56.2 0c11.5 0 22.1 6.2 27.8 16.1L365.7 192l116.6 0z' },
  train: { w: 448, h: 512, d: 'M96 0C43 0 0 43 0 96L0 352c0 48 35.2 87.7 81.1 94.9l-46 46C28.1 499.9 33.1 512 43 512l39.7 0c8.5 0 16.6-3.4 22.6-9.4L160 448l128 0 54.6 54.6c6 6 14.1 9.4 22.6 9.4l39.7 0c10 0 15-12.1 7.9-19.1l-46-46c46-7.1 81.1-46.9 81.1-94.9l0-256c0-53-43-96-96-96L96 0zM64 128c0-17.7 14.3-32 32-32l80 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-80 0c-17.7 0-32-14.3-32-32l0-96zM272 96l80 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-80 0c-17.7 0-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM64 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm288-32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' }
};

const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
/* The look of the tiles: as they are in the light theme; in the dark one,
   light and dark swapped (brightness min above max) with the hues turned
   back, so water stays blue and parks green, only darker. */
const BASE_PAINT = {
  light: { 'raster-brightness-min': 0, 'raster-brightness-max': 1, 'raster-hue-rotate': 0, 'raster-saturation': 0, 'raster-contrast': 0 },
  dark: { 'raster-brightness-min': .92, 'raster-brightness-max': .12, 'raster-hue-rotate': 180, 'raster-saturation': -.35, 'raster-contrast': .05 },
};

const $ = id => document.getElementById(id);
const isDark = () => document.documentElement.dataset.theme === 'dark';

/* The page around the map, when it is shown in the frame on /travels/. */
const frameSurface = window.frameElement?.closest('.travel-map-surface');
const frameHost = frameSurface?.closest('.travel-map-preview');
if (!frameHost) document.body.classList.add('standalone');

/* ---------- Pins ---------- */

function pinCanvas(kind) {
  const scale = 2;
  const w = 30, h = 41, r = 14, cx = w / 2, cy = r + 1;
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(cx, h - 1);
  ctx.bezierCurveTo(cx - r * .3, h - 1 - r * .85, cx - r, cy + r * .8, cx - r, cy);
  ctx.arc(cx, cy, r, Math.PI, 0);
  ctx.bezierCurveTo(cx + r, cy + r * .8, cx + r * .3, h - 1 - r * .85, cx, h - 1);
  ctx.closePath();
  ctx.shadowColor = 'rgba(0, 0, 0, .3)';
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = PLACES[kind].color;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(0, 0, 0, .28)';
  ctx.stroke();
  const icon = ICONS[kind];
  const size = 14.5;
  const k = size / Math.max(icon.w, icon.h);
  ctx.save();
  ctx.translate(cx - icon.w * k / 2, cy - icon.h * k / 2);
  ctx.scale(k, k);
  ctx.fillStyle = '#fff';
  ctx.fill(new Path2D(icon.d));
  ctx.restore();
  return canvas;
}

function drawPin(kind) {
  const canvas = pinCanvas(kind);
  const data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
  return { width: canvas.width, height: canvas.height, data };
}

/* ---------- The map ---------- */

const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    projection: { type: 'mercator' },
    sources: {
      osm: { type: 'raster', tiles: [TILES], tileSize: 256, attribution: ATTRIBUTION, maxzoom: 19 },
    },
    layers: [{ id: 'base', type: 'raster', source: 'osm', paint: BASE_PAINT[isDark() ? 'dark' : 'light'] }],
  },
  center: [25, 35],
  zoom: 1,
  minZoom: 0,
  maxZoom: 17,
  attributionControl: { compact: true },
  dragRotate: false,
  pitchWithRotate: false,
  touchPitch: false,
});
map.touchZoomRotate.disableRotation();
map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

let data;
const hidden = new Set();
const selected = new Map();  /* track id → its popup */
let placePopup;

function placeFilter() {
  return ['!', ['in', ['get', 'kind'], ['literal', [...hidden]]]];
}

function addData() {
  for (const kind of Object.keys(PLACES)) {
    if (!map.hasImage(`pin-${kind}`)) map.addImage(`pin-${kind}`, drawPin(kind), { pixelRatio: 2 });
  }
  map.addSource('tracks', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: data.tracks.map((track, id) => ({
        type: 'Feature', id,
        properties: { kind: track.kind, popup: track.popup },
        geometry: { type: 'LineString', coordinates: track.path },
      })),
    },
  });
  map.addSource('places', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: data.places.map(place => ({
        type: 'Feature',
        properties: { kind: place.kind, popup: place.popup, order: PLACES[place.kind]?.order ?? 0 },
        geometry: { type: 'Point', coordinates: [place.lng, place.lat] },
      })),
    },
  });
  map.addLayer({
    id: 'tracks', type: 'line', source: 'tracks',
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': trackColor(),
      'line-width': ['interpolate', ['linear'], ['zoom'],
        1, ['case', ['boolean', ['feature-state', 'selected'], false], 3.6, 2],
        8, ['case', ['boolean', ['feature-state', 'selected'], false], 6, 4]],
      'line-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 1, .75],
    },
  });
  /* A wide invisible copy of the tracks, so that a thin line is easy to hit. */
  map.addLayer({
    id: 'tracks-hit', type: 'line', source: 'tracks',
    paint: { 'line-color': '#000', 'line-opacity': 0, 'line-width': 14 },
  });
  map.addLayer({
    id: 'places', type: 'symbol', source: 'places',
    filter: placeFilter(),
    layout: {
      'icon-image': ['concat', 'pin-', ['get', 'kind']],
      'icon-anchor': 'bottom',
      'icon-size': ['interpolate', ['linear'], ['zoom'], 0, .72, 3, .88, 6, 1],
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
      'symbol-sort-key': ['get', 'order'],
    },
  });
}

function trackColor() {
  const theme = isDark() ? 'dark' : 'light';
  return ['case', ['boolean', ['feature-state', 'selected'], false],
    ['match', ['get', 'kind'], 'train', TRACKS.train[theme], 'ship', TRACKS.ship[theme], TRACKS.flight[theme]],
    isDark() ? '#a9a9a9' : '#7b7b7b'];
}

function popup(lngLat, html, options = {}) {
  return new maplibregl.Popup({ maxWidth: '320px', ...options })
    .setLngLat(lngLat).setHTML(html).addTo(map);
}

map.on('click', event => {
  const place = map.queryRenderedFeatures(event.point, { layers: ['places'] })
    .sort((a, b) => b.properties.order - a.properties.order)[0];
  if (place) {
    placePopup?.remove();
    placePopup = popup(place.geometry.coordinates, place.properties.popup, { offset: [0, -36] });
    placePopup.kind = place.properties.kind;
    return;
  }
  const track = map.queryRenderedFeatures(event.point, { layers: ['tracks-hit'] })[0];
  if (track) toggleTrack(track.id, event.lngLat);
});

/* A track is selected by a click and unselected by another; several can be
   selected at once, each with its own popup. */
function toggleTrack(id, lngLat) {
  if (selected.has(id)) {
    const open = selected.get(id);
    selected.delete(id);
    open.remove();
    return;
  }
  map.setFeatureState({ source: 'tracks', id }, { selected: true });
  const open = popup(lngLat, data.tracks[id].popup, { closeOnClick: false });
  open.on('close', () => {
    if (selected.get(id) === open) selected.delete(id);
    map.setFeatureState({ source: 'tracks', id }, { selected: false });
  });
  selected.set(id, open);
}

for (const layer of ['places', 'tracks-hit']) {
  map.on('mouseenter', layer, () => { map.getCanvas().style.cursor = 'pointer'; });
  map.on('mouseleave', layer, () => { map.getCanvas().style.cursor = ''; });
}

/* ---------- Layers menu ---------- */

function buildLayersMenu() {
  const list = $('layerList');
  const counts = {};
  for (const place of data.places) counts[place.kind] = (counts[place.kind] ?? 0) + 1;
  for (const track of data.tracks) counts[`track-${track.kind}`] = (counts[`track-${track.kind}`] ?? 0) + 1;
  const add = (key, label, swatch, count) => {
    if (!count) return;
    const row = document.createElement('label');
    row.className = 'layer-option';
    row.innerHTML = `<input type="checkbox" checked><span class="layer-swatch"></span><span class="layer-name"></span><span class="layer-count"></span>`;
    row.querySelector('.layer-swatch').style.cssText = swatch;
    row.querySelector('.layer-name').textContent = label;
    row.querySelector('.layer-count').textContent = count;
    row.querySelector('input').addEventListener('change', event => {
      if (event.target.checked) hidden.delete(key); else hidden.add(key);
      applyFilters();
    });
    list.append(row);
  };
  for (const [kind, place] of Object.entries(PLACES)) {
    add(kind, place.label, `background:${place.color}`, counts[kind]);
  }
  const separator = document.createElement('hr');
  list.append(separator);
  for (const [kind, track] of Object.entries(TRACKS)) {
    add(`track-${kind}`, track.label, 'background:currentColor;height:3px;border-radius:2px', counts[`track-${kind}`]);
  }
  $('totals').textContent =
    `${data.places.length} places · ${counts['track-flight'] ?? 0} flights · ${counts['track-train'] ?? 0} trains`;
}

function applyFilters() {
  map.setFilter('places', placeFilter());
  const hiddenTracks = [...hidden].filter(k => k.startsWith('track-')).map(k => k.slice(6));
  const filter = ['!', ['in', ['get', 'kind'], ['literal', hiddenTracks]]];
  map.setFilter('tracks', filter);
  map.setFilter('tracks-hit', filter);
  for (const [id, open] of [...selected]) {
    if (hiddenTracks.includes(data.tracks[id].kind)) open.remove();
  }
  if (placePopup?.isOpen() && hidden.has(placePopup.kind)) placePopup.remove();
}

document.addEventListener('pointerdown', event => {
  const menu = $('layers');
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});

/* ---------- Globe ---------- */

const globeButton = $('globe');
function setGlobe(on) {
  map.setProjection({ type: on ? 'globe' : 'mercator' });
  document.body.classList.toggle('is-globe', on);
  globeButton.setAttribute('aria-pressed', String(on));
  globeButton.querySelector('.label').textContent = on ? 'Flat map' : 'Globe';
  if (on && map.getZoom() < 2.2) map.easeTo({ zoom: Math.max(map.getZoom(), 1.4), duration: 600 });
}
globeButton.addEventListener('click', () => setGlobe(globeButton.getAttribute('aria-pressed') !== 'true'));

/* ---------- Full page, like the map of War and Peace ---------- */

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
  fullscreenButton.querySelector('.label').textContent = expanded ? 'Close full screen' : 'Full screen';
  fullscreenButton.focus({ preventScroll: true });
  requestAnimationFrame(() => map.resize());
}
fullscreenButton.addEventListener('click', () => expandMap(!document.body.classList.contains('map-expanded')));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !document.body.classList.contains('map-expanded') ||
      document.querySelector('dialog[open]')) return;
  if ($('layers').open) { $('layers').open = false; return; }
  expandMap(false);
});

/* ---------- Legend ---------- */

for (const slot of document.querySelectorAll('.legend-pin[data-pin]')) {
  const img = document.createElement('img');
  img.src = pinCanvas(slot.dataset.pin).toDataURL();
  img.alt = '';
  slot.append(img);
}
function paintLegendLines() {
  for (const line of document.querySelectorAll('.legend-line[data-track]')) {
    line.style.borderColor = TRACKS[line.dataset.track][isDark() ? 'dark' : 'light'];
  }
}
paintLegendLines();
$('showLegend').addEventListener('click', () => $('legend').showModal());
/* A click on the dark backdrop around the legend closes it. */
$('legend').addEventListener('click', event => {
  const box = $('legend').getBoundingClientRect();
  if (event.target === $('legend') && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) $('legend').close();
});

/* ---------- Theme ---------- */

function applyTheme() {
  paintLegendLines();
  if (!map.isStyleLoaded() && !data) return;
  for (const [name, value] of Object.entries(BASE_PAINT[isDark() ? 'dark' : 'light'])) {
    map.setPaintProperty('base', name, value);
  }
  if (map.getLayer('tracks')) map.setPaintProperty('tracks', 'line-color', trackColor());
}
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- Start ---------- */

new ResizeObserver(() => map.resize()).observe($('map'));

Promise.all([
  fetch(DATA_URL).then(response => response.json()),
  new Promise(resolve => map.once('load', resolve)),
]).then(([loaded]) => {
  data = loaded;
  addData();
  buildLayersMenu();
  const bounds = new maplibregl.LngLatBounds();
  for (const place of data.places) bounds.extend([place.lng, place.lat]);
  map.fitBounds(bounds, { padding: 30, duration: 0, maxZoom: 3 });
  document.body.classList.add('is-ready');
}).catch(error => {
  console.error(error);
  $('status').textContent = 'The map could not be loaded.';
});

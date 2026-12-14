/* A map of places and tracks: the map of my travels (/travels/, with a
   globe) and the map of Serbia (/srbija/). Each page of the map
   (assets/travels/map.html, assets/travels/srbija.html) sets window.MAP
   before this script: where its data is, the kinds of places and tracks and
   their colours, the first view, and whether there is a globe.

   The data is written by the last cell of the notebook of each map
   (travels/talkmap.ipynb, srbija/srbija.ipynb) from the same markers and
   tracks as its folium map: places {lat, lng, kind, icon?, popup} and
   tracks {kind, popup, path}.
   Drawn with MapLibre GL JS (maplibre-gl.js, BSD-3-Clause) over the standard
   OpenStreetMap tiles; in the dark theme the same tiles are inverted. Marker
   icons are Font Awesome Free 6 solid icons (CC BY 4.0,
   https://fontawesome.com/license/free). */

const CONFIG = window.MAP;
const DATA_URL = CONFIG.data;
/* Places: kind → colour of the pin, its icon, order (higher is drawn on
   top) and name in the layers menu. */
const PLACES = CONFIG.places;
/* Tracks: kind → name and colours (light and dark theme). */
const TRACKS = CONFIG.tracks;

/* Font Awesome Free 6 solid icons, by name; the old names used by folium
   markers are mapped to them. */
const ICONS = {
  'house': { w: 576, h: 512, d: 'M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z' },
  'briefcase': { w: 512, h: 512, d: 'M184 48l144 0c4.4 0 8 3.6 8 8l0 40L176 96l0-40c0-4.4 3.6-8 8-8zm-56 8l0 40L64 96C28.7 96 0 124.7 0 160l0 96 192 0 128 0 192 0 0-96c0-35.3-28.7-64-64-64l-64 0 0-40c0-30.9-25.1-56-56-56L184 0c-30.9 0-56 25.1-56 56zM512 288l-192 0 0 32c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-32L0 288 0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-128z' },
  'building-columns': { w: 512, h: 512, d: 'M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160l0 8c0 13.3 10.7 24 24 24l400 0c13.3 0 24-10.7 24-24l0-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224l-64 0 0 196.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512l448 0c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1L448 224l-64 0 0 192-40 0 0-192-64 0 0 192-48 0 0-192-64 0 0 192-40 0 0-192zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' },
  'suitcase-rolling': { w: 384, h: 512, d: 'M144 56c0-4.4 3.6-8 8-8l80 0c4.4 0 8 3.6 8 8l0 72-96 0 0-72zm176 72l-32 0 0-72c0-30.9-25.1-56-56-56L152 0C121.1 0 96 25.1 96 56l0 72-32 0c-35.3 0-64 28.7-64 64L0 416c0 35.3 28.7 64 64 64c0 17.7 14.3 32 32 32s32-14.3 32-32l128 0c0 17.7 14.3 32 32 32s32-14.3 32-32c35.3 0 64-28.7 64-64l0-224c0-35.3-28.7-64-64-64zM112 224l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 128l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z' },
  'plane': { w: 576, h: 512, d: 'M482.3 192c34.2 0 93.7 29 93.7 64c0 36-59.5 64-93.7 64l-116.6 0L265.2 495.9c-5.7 10-16.3 16.1-27.8 16.1l-56.2 0c-10.6 0-18.3-10.2-15.4-20.4l49-171.6L112 320 68.8 377.6c-3 4-7.8 6.4-12.8 6.4l-42 0c-7.8 0-14-6.3-14-14c0-1.3 .2-2.6 .5-3.9L32 256 .5 145.9c-.4-1.3-.5-2.6-.5-3.9c0-7.8 6.3-14 14-14l42 0c5 0 9.8 2.4 12.8 6.4L112 192l102.9 0-49-171.6C162.9 10.2 170.6 0 181.2 0l56.2 0c11.5 0 22.1 6.2 27.8 16.1L365.7 192l116.6 0z' },
  'train-subway': { w: 448, h: 512, d: 'M96 0C43 0 0 43 0 96L0 352c0 48 35.2 87.7 81.1 94.9l-46 46C28.1 499.9 33.1 512 43 512l39.7 0c8.5 0 16.6-3.4 22.6-9.4L160 448l128 0 54.6 54.6c6 6 14.1 9.4 22.6 9.4l39.7 0c10 0 15-12.1 7.9-19.1l-46-46c46-7.1 81.1-46.9 81.1-94.9l0-256c0-53-43-96-96-96L96 0zM64 128c0-17.7 14.3-32 32-32l80 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-80 0c-17.7 0-32-14.3-32-32l0-96zM272 96l80 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-80 0c-17.7 0-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM64 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm288-32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' },
  'church': { w: 640, h: 512, d: 'M344 24c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 24-32 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l32 0 0 46.4L183.3 210c-14.5 8.7-23.3 24.3-23.3 41.2L160 512l96 0 0-96c0-35.3 28.7-64 64-64s64 28.7 64 64l0 96 96 0 0-260.8c0-16.9-8.8-32.5-23.3-41.2L344 142.4 344 96l32 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-32 0 0-24zM24.9 330.3C9.5 338.8 0 354.9 0 372.4L0 464c0 26.5 21.5 48 48 48l80 0 0-238.4L24.9 330.3zM592 512c26.5 0 48-21.5 48-48l0-91.6c0-17.5-9.5-33.6-24.9-42.1L512 273.6 512 512l80 0z' },
  'tree': { w: 448, h: 512, d: 'M210.6 5.9L62 169.4c-3.9 4.2-6 9.8-6 15.5C56 197.7 66.3 208 79.1 208l24.9 0L30.6 281.4c-4.2 4.2-6.6 10-6.6 16C24 309.9 34.1 320 46.6 320L80 320 5.4 409.5C1.9 413.7 0 419 0 424.5c0 13 10.5 23.5 23.5 23.5L192 448l0 32c0 17.7 14.3 32 32 32s32-14.3 32-32l0-32 168.5 0c13 0 23.5-10.5 23.5-23.5c0-5.5-1.9-10.8-5.4-15L368 320l33.4 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L344 208l24.9 0c12.7 0 23.1-10.3 23.1-23.1c0-5.7-2.1-11.3-6-15.5L237.4 5.9C234 2.1 229.1 0 224 0s-10 2.1-13.4 5.9z' },
  'mountain': { w: 512, h: 512, d: 'M256 32c12.5 0 24.1 6.4 30.8 17L503.4 394.4c5.6 8.9 8.6 19.2 8.6 29.7c0 30.9-25 55.9-55.9 55.9L55.9 480C25 480 0 455 0 424.1c0-10.5 3-20.8 8.6-29.7L225.2 49c6.6-10.6 18.3-17 30.8-17zm65 192L256 120.4 176.9 246.5l18.3 24.4c6.4 8.5 19.2 8.5 25.6 0l25.6-34.1c6-8.1 15.5-12.8 25.6-12.8l49 0z' },
  'water': { w: 576, h: 512, d: 'M269.5 69.9c11.1-7.9 25.9-7.9 37 0C329 85.4 356.5 96 384 96c26.9 0 55.4-10.8 77.4-26.1c0 0 0 0 0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 149.7 417 160 384 160c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4C42.8 92.6 61 83.5 75.3 71.6c11.1-9.5 27.3-10.1 39.2-1.7c0 0 0 0 0 0C136.7 85.2 165.1 96 192 96c27.5 0 55-10.6 77.5-26.1zm37 288C329 373.4 356.5 384 384 384c26.9 0 55.4-10.8 77.4-26.1c0 0 0 0 0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 437.7 417 448 384 448c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.4 27.3-10.1 39.2-1.7c0 0 0 0 0 0C136.7 373.2 165.1 384 192 384c27.5 0 55-10.6 77.5-26.1c11.1-7.9 25.9-7.9 37 0zm0-144C329 229.4 356.5 240 384 240c26.9 0 55.4-10.8 77.4-26.1c0 0 0 0 0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 293.7 417 304 384 304c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.5 27.3-10.1 39.2-1.7c0 0 0 0 0 0C136.7 229.2 165.1 240 192 240c27.5 0 55-10.6 77.5-26.1c11.1-7.9 25.9-7.9 37 0z' },
  'dove': { w: 512, h: 512, d: 'M160.8 96.5c14 17 31 30.9 49.5 42.2c25.9 15.8 53.7 25.9 77.7 31.6l0-31.5C265.8 108.5 250 71.5 248.6 28c-.4-11.3-7.5-21.5-18.4-24.4c-7.6-2-15.8-.2-21 5.8c-13.3 15.4-32.7 44.6-48.4 87.2zM320 144l0 30.6s0 0 0 0l0 1.3s0 0 0 0l0 32.1c-60.8-5.1-185-43.8-219.3-157.2C97.4 40 87.9 32 76.6 32c-7.9 0-15.3 3.9-18.8 11C46.8 65.9 32 112.1 32 176c0 116.9 80.1 180.5 118.4 202.8L11.8 416.6C6.7 418 2.6 421.8 .9 426.8s-.8 10.6 2.3 14.8C21.7 466.2 77.3 512 160 512c3.6 0 7.2-1.2 10-3.5L245.6 448l74.4 0c88.4 0 160-71.6 160-160l0-160 29.9-44.9c1.3-2 2.1-4.4 2.1-6.8c0-6.8-5.5-12.3-12.3-12.3L400 64c-44.2 0-80 35.8-80 80zm80-16a16 16 0 1 1 0 32 16 16 0 1 1 0-32z' },
};
const ICON_NAMES = { home: 'house', university: 'building-columns', subway: 'train-subway' };
const iconName = name => ICON_NAMES[name] ?? name;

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

/* The page around the map, when it is shown in a frame on the site. */
const frameSurface = window.frameElement?.closest('.travel-map-surface');
const frameHost = frameSurface?.closest('.travel-map-preview');
if (!frameHost) document.body.classList.add('standalone');

/* ---------- Pins ---------- */

function pinCanvas(kind, iconKey = PLACES[kind].icon) {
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
  const icon = ICONS[iconName(iconKey)] ?? ICONS[iconName(PLACES[kind].icon)];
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

function drawPin(kind, iconKey) {
  const canvas = pinCanvas(kind, iconKey);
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
  /* The first view: CONFIG.view.bounds, a box [[west, south], [east, north]]
     fitted into the map whatever its size, or else all the places. */
  bounds: CONFIG.view?.bounds,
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

/* Country borders over the world view, where the OpenStreetMap tiles show
   almost none: Natural Earth 1:50m borders (public domain, via world-atlas),
   fading out as the tiles' own borders appear. Only if CONFIG.borders is set. */
function addBorders(borders) {
  map.addSource('borders', { type: 'geojson', data: borders });
  map.addLayer({
    id: 'borders', type: 'line', source: 'borders',
    layout: { 'line-join': 'round' },
    paint: {
      'line-color': bordersColor(),
      'line-width': ['interpolate', ['linear'], ['zoom'], 0, .6, 4, 1.1],
      'line-opacity': ['interpolate', ['linear'], ['zoom'], 3.5, .85, 5.5, 0],
    },
  });
}
const bordersColor = () => isDark() ? '#8d8699' : '#a596b5';

function addData() {
  for (const place of data.places) {
    const id = pinId(place);
    if (!map.hasImage(id)) map.addImage(id, drawPin(place.kind, place.icon), { pixelRatio: 2 });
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
        properties: { kind: place.kind, popup: place.popup, pin: pinId(place), order: PLACES[place.kind]?.order ?? 0 },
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
        ...CONFIG.trackWidth.flatMap(([zoom, normal, chosen]) =>
          [zoom, ['case', ['boolean', ['feature-state', 'selected'], false], chosen, normal]])],
      'line-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 1, CONFIG.trackOpacity ?? .75],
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
      'icon-image': ['get', 'pin'],
      'icon-anchor': 'bottom',
      'icon-size': ['interpolate', ['linear'], ['zoom'], ...CONFIG.pinSize.flat()],
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
      'symbol-sort-key': ['get', 'order'],
    },
  });
}

function pinId(place) {
  return `pin-${place.kind}-${iconName(place.icon ?? PLACES[place.kind].icon)}`;
}

/* A track in the colour of its kind when it is selected; otherwise in the
   plain colour of CONFIG.plainTrack, or, without it, in its own colour too. */
function trackColor() {
  const theme = isDark() ? 'dark' : 'light';
  const own = ['match', ['get', 'kind'], ...Object.entries(TRACKS).flatMap(([kind, track]) => [kind, track[theme]]), '#888'];
  if (!CONFIG.plainTrack) return own;
  return ['case', ['boolean', ['feature-state', 'selected'], false], own, CONFIG.plainTrack[theme]];
}

/* A popup is as wide as its text: it wraps only at the edges of the map. */
function popup(lngLat, html, options = {}) {
  return new maplibregl.Popup({ maxWidth: 'calc(100vw - 24px)', ...options })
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

/* A track is selected by a click and unselected by another; a click on
   another track moves the selection there. */
function toggleTrack(id, lngLat) {
  const wasSelected = selected.has(id);
  for (const open of [...selected.values()]) open.remove();
  if (wasSelected) return;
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
  $('totals').textContent = CONFIG.totals(data, counts);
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
if (!CONFIG.globe) globeButton?.remove();
function setGlobe(on) {
  map.setProjection({ type: on ? 'globe' : 'mercator' });
  document.body.classList.toggle('is-globe', on);
  globeButton.setAttribute('aria-pressed', String(on));
  globeButton.querySelector('.label').textContent = on ? 'Flat map' : 'Globe';
  if (on && map.getZoom() < 2.2) map.easeTo({ zoom: Math.max(map.getZoom(), 1.4), duration: 600 });
}
globeButton?.addEventListener('click', () => setGlobe(globeButton.getAttribute('aria-pressed') !== 'true'));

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
  const [kind, icon] = slot.dataset.pin.split(':');  /* a kind, or kind:icon */
  img.src = pinCanvas(kind, icon || undefined).toDataURL();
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
  if (map.getLayer('borders')) map.setPaintProperty('borders', 'line-color', bordersColor());
}
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- Start ---------- */

new ResizeObserver(() => map.resize()).observe($('map'));

Promise.all([
  fetch(DATA_URL).then(response => response.json()),
  CONFIG.borders ? fetch(CONFIG.borders).then(response => response.json()) : null,
  new Promise(resolve => map.once('load', resolve)),
]).then(([loaded, borders]) => {
  data = loaded;
  if (borders) addBorders(borders);
  addData();
  buildLayersMenu();
  if (!CONFIG.view) {
    const bounds = new maplibregl.LngLatBounds();
    for (const place of data.places) bounds.extend([place.lng, place.lat]);
    map.fitBounds(bounds, { padding: 30, duration: 0, maxZoom: 3 });
  }
  document.body.classList.add('is-ready');
}).catch(error => {
  console.error(error);
  $('status').textContent = 'The map could not be loaded.';
});

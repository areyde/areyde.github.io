'use strict';

// The homepage shows three random favourite poems. Jekyll picks three when the
// site is built; on every visit this script picks three again from the full
// list in <template id="home-favorite-poem-pool">, keeping them newest first.
{
  const list = document.getElementById('home-favorite-poems');
  const template = document.getElementById('home-favorite-poem-pool');

  if (list && template) {
    const poems = Array.from(template.content.children);
    const remaining = poems.map((_, index) => index);
    const selected = [];
    while (selected.length < 3 && remaining.length) {
      const index = Math.floor(Math.random() * remaining.length);
      selected.push(remaining.splice(index, 1)[0]);
    }
    selected.sort((a, b) => a - b);
    list.replaceChildren(...selected.map(index => poems[index]));
  }
}

// A deal finder: every deal and a page for each, on hash routes. The deals are in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/            the list, with search and filters by category, store and discount
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { deals } from './data.js';
import { deal, filterDeals, list, missing, rows } from './views.js';

const app = document.getElementById('app');

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Really a Deal?`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Really a Deal? — Black Friday Deal Finder';
    app.innerHTML = list(deals);
    const shown = app.querySelector('.deals');
    const count = app.querySelector('#count');
    const apply = () => {
      const f = {
        query: app.querySelector('#q').value,
        category: app.querySelector('#cat').value,
        store: app.querySelector('#store').value,
        minOff: app.querySelector('#minoff').value,
      };
      shown.innerHTML = rows(deals, f);
      count.textContent = String(filterDeals(deals, f).length);
    };
    for (const el of app.querySelectorAll('#q, #cat, #store, #minoff')) {
      el.addEventListener('input', apply);
      el.addEventListener('change', apply);
    }
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

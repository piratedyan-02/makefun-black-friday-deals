// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const badgeClass = (v) => (v === 'SMALL CUT' ? 'badge small' : v.includes('LOW') ? 'badge low' : 'badge real');

export function filterDeals(deals, f) {
  const q = (f.query || '').trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category && f.category !== 'All' && d.category !== f.category) return false;
    if (f.store && f.store !== 'All' && d.store !== f.store) return false;
    if (f.minOff && percentOff(d) < Number(f.minOff)) return false;
    return true;
  });
}

export function rows(deals, f) {
  const shown = filterDeals(deals, f || {});
  if (shown.length === 0) return '<li class="empty">No deal matches — try clearing a filter.</li>';
  return shown
    .map(
      (d) => `<li>
  <a class="title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <span>${escape(d.store)}</span>
  <span class="price">${usd(d.price)} <s>${usd(d.was)}</s></span>
  <span class="off">${percentOff(d)}% off</span>
  <span class="${badgeClass(d.verdict)}">${escape(d.verdict)}</span>
</li>`,
    )
    .join('');
}

export function list(deals) {
  const cats = ['All', ...new Set(deals.map((d) => d.category))];
  const stores = ['All', ...new Set(deals.map((d) => d.store))];
  const opt = (v) => `<option>${escape(v)}</option>`;
  return `<h1>Is it really a deal?</h1>
<p class="intro">20 Black Friday deals, each checked on the store's own page on 28 Nov 2026 and cross-checked against
two or more deal roundups. Every deal carries its verdict: <strong>REAL DEAL</strong>, an all-time low, or a
<strong>SMALL CUT</strong> we flag instead of overselling. Prices in USD.</p>
<form class="filters" onsubmit="return false">
<label>Search <input type="search" id="q" placeholder="AirPods, TV, Dyson…"></label>
<label>Category <select id="cat">${cats.map(opt).join('')}</select></label>
<label>Store <select id="store">${stores.map(opt).join('')}</select></label>
<label>Discount <select id="minoff"><option value="0">Any</option><option value="25">25% off or more</option><option value="40">40% off or more</option><option value="50">50% off or more</option></select></label>
</form>
<p class="count"><span id="count">${deals.length}</span> of ${deals.length} deals</p>
<ul class="deals">${rows(deals, {})}</ul>`;
}

export function deal(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p><span class="${badgeClass(d.verdict)} big">${escape(d.verdict)}</span></p>
<p class="note">${escape(d.note)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} — ${percentOff(d)}% off, you save ${usd(saved(d))}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="cta" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

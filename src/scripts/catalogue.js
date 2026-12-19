const page = document.querySelector('.catalogue-page');
const grid = document.querySelector('#catalogue-grid');
const cards = [...grid.querySelectorAll('.catalogue-card')];
const search = document.querySelector('#design-search');
const sort = document.querySelector('#design-sort');
const select = document.querySelector('#category-select');
const clear = document.querySelector('#clear-search');
const more = document.querySelector('#show-more');
const links = [...document.querySelectorAll('[data-filter]')];
const batchSize = 24;
const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
let category = page.dataset.activeCategory;
let limit = batchSize;
let debounce;
const names = Object.fromEntries([...select.options].map(option => [option.value, option.textContent.replace(/ \(\d+\)$/, '')]));
function showResultsStart() {
  const toolbar = document.querySelector('.catalogue-toolbar');
  const top = toolbar.getBoundingClientRect().top;
  if (top < document.querySelector('.site-header').getBoundingClientRect().bottom + 10 || top > innerHeight * 0.65) {
    toolbar.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}
function updateURL(push = false) {
  const url = new URL(category === 'all' ? '/collections/' : `/collections/${category}/`, location.origin);
  if (search.value.trim()) url.searchParams.set('q', search.value.trim());
  if (sort.value !== 'curated') url.searchParams.set('sort', sort.value);
  history[push ? 'pushState' : 'replaceState']({}, '', url);
}
function render() {
  const query = normalize(search.value);
  const filtered = cards.filter(card => (category === 'all' || (category === 'living' ? card.dataset.collection === 'living' : card.dataset.category === category)) && normalize(card.dataset.search).includes(query));
  const ordered = [...filtered].sort((a,b) => sort.value === 'curated' ? Number(a.dataset.order)-Number(b.dataset.order) : (sort.value === 'reference' ? a.querySelector('.design-reference').textContent : a.querySelector('.design-title').textContent).localeCompare(sort.value === 'reference' ? b.querySelector('.design-reference').textContent : b.querySelector('.design-title').textContent, undefined, { numeric: true }));
  const visible = new Set(ordered.slice(0,limit));
  cards.forEach(card => { card.hidden = !visible.has(card); });
  ordered.forEach(card => grid.append(card));
  select.value = category; page.dataset.activeCategory = category;
  links.forEach(link => { const active = link.dataset.filter === category; link.classList.toggle('active',active); if(active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current'); });
  document.querySelector('#results-title').textContent = names[category];
  document.querySelector('#results-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'design' : 'designs'}${query ? ' found' : ''}`;
  document.querySelector('#showing-count').textContent = filtered.length ? `Showing ${Math.min(limit,filtered.length)} of ${filtered.length} designs` : '';
  document.querySelector('#catalogue-empty').hidden = filtered.length > 0;
  more.hidden = limit >= filtered.length;
  more.textContent = `Discover ${Math.min(batchSize,Math.max(0,filtered.length-limit))} more designs ↓`;
  clear.hidden = !search.value;
  document.title = `${category === 'all' ? 'The Collection' : names[category]} — New Era Consultants`;
}
function fromURL() {
  const segments = location.pathname.split('/').filter(Boolean);
  category = names[segments[1]] ? segments[1] : 'all';
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  sort.value = ['name','reference'].includes(params.get('sort')) ? params.get('sort') : 'curated';
  limit = batchSize; render();
}
links.forEach(link => link.addEventListener('click',event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); category = link.dataset.filter; limit = batchSize; updateURL(true); render(); showResultsStart();
}));
select.addEventListener('change', () => { category = select.value; limit = batchSize; updateURL(true); render(); showResultsStart(); });
search.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(() => { limit = batchSize; updateURL(); render(); },120); });
sort.addEventListener('change', () => { limit = batchSize; updateURL(); render(); });
clear.addEventListener('click', () => { clearTimeout(debounce); search.value = ''; limit = batchSize; updateURL(); render(); search.focus(); });
more.addEventListener('click', () => {
  const previous = new Set(cards.filter(card => !card.hidden));
  limit += batchSize; render();
  const firstNew = [...grid.children].find(card => !card.hidden && !previous.has(card));
  firstNew?.focus({ preventScroll: true });
});
document.querySelector('#reset-filters').addEventListener('click', () => { clearTimeout(debounce); category = 'all'; search.value = ''; limit = batchSize; updateURL(true); render(); search.focus(); });
addEventListener('popstate',fromURL);
document.querySelectorAll('.js-catalogue-controls').forEach(element => { element.hidden = false; });
fromURL();

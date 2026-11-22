import * as params from '@params';
const input = document.getElementById('searchInput');
const results = document.getElementById('searchResults');
const status = document.getElementById('searchStatus');
let engine;
let composing = false;
function search() {
  if (!engine || composing) return;
  const query = input.value.trim();
  results.replaceChildren();
  if (!query) { status.textContent = 'Type a keyword to explore research, notes, and moments.'; return; }
  const found = engine.search(query, { limit: params.fuseOpts?.limit ?? 12 });
  status.textContent = found.length ? found.length + (found.length === 1 ? ' result found' : ' results found') : 'No results yet. Try another keyword.';
  for (const { item } of found) {
    const li = document.createElement('li'); li.className = 'post-entry search-result';
    const link = document.createElement('a'); link.href = item.permalink;
    const title = document.createElement('h2'); title.textContent = item.title;
    const summary = document.createElement('p'); summary.textContent = item.summary;
    link.append(title, summary); li.append(link); results.append(li);
  }
}
fetch(new URL('../index.json', window.location.href))
  .then(response => { if (!response.ok) throw new Error('Index unavailable'); return response.json(); })
  .then(data => { engine = new Fuse(data, { ignoreLocation: true, threshold: params.fuseOpts?.threshold ?? 0.3, keys: params.fuseOpts?.keys ?? ['title', 'content', 'summary', 'tags'] }); search(); })
  .catch(() => { status.textContent = 'Search is unavailable. Please browse the archive or tags.'; });
input.addEventListener('input', search); input.addEventListener('search', search);
input.addEventListener('compositionstart', () => { composing = true; });
input.addEventListener('compositionend', () => { composing = false; search(); });
document.getElementById('searchbox').addEventListener('keydown', event => {
  const links = [...results.querySelectorAll('a')]; const position = links.indexOf(document.activeElement);
  if (event.key === 'Escape') { input.value = ''; search(); input.focus(); }
  if (event.key === 'ArrowDown' && links.length) { event.preventDefault(); links[Math.min(position + 1, links.length - 1)].focus(); }
  if (event.key === 'ArrowUp') { event.preventDefault(); (position > 0 ? links[position - 1] : input).focus(); }
});

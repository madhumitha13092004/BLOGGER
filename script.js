// ---- Your articles live here. Add, edit or remove objects to change the blog. ----
const posts = [
  { id: 1, title: 'Why every developer should learn CSS Grid', category: 'Web', date: '2026-11-20', read: 5, emoji: '🧩', g: ['#4f46e5', '#8b5cf6'],
    excerpt: 'Grid turns complex page layouts into a few clear lines of code.',
    body: ['For years, layouts meant floats, hacks and a lot of frustration. CSS Grid changed that by letting you describe rows and columns directly.',
           'Start with display: grid, set your columns with grid-template-columns, and let the browser do the rest. Responsive layouts become a single line using repeat and minmax.',
           'Once you are comfortable with Grid, combine it with Flexbox. Use Grid for the page structure and Flexbox for aligning items inside each part.'] },
  { id: 2, title: 'A beginner-friendly guide to AI prompts', category: 'AI', date: '2026-11-15', read: 6, emoji: '🤖', g: ['#ec4899', '#f97316'],
    excerpt: 'Better questions give better answers. Here is a simple way to ask.',
    body: ['An AI assistant is only as helpful as the instructions you give it. Vague questions get vague answers.',
           'Try this pattern: say who the answer is for, what you want, and what format you need. For example, ask for three bullet points a beginner can understand.',
           'Then iterate. Read the first answer, tell the assistant what to change, and repeat. Good results usually come from two or three rounds.'] },
  { id: 3, title: 'JavaScript habits that keep your code clean', category: 'Web', date: '2026-11-08', read: 4, emoji: '⚡', g: ['#f59e0b', '#ef4444'],
    excerpt: 'Small habits that make your code easier to read and fix.',
    body: ['Name things clearly. A variable called total is better than t, and a function called getUserName explains itself.',
           'Keep functions small and focused on one job. If you need the word "and" to describe what a function does, split it in two.',
           'Prefer const, avoid deep nesting, and handle errors on purpose. Future you will be grateful.'] },
  { id: 4, title: 'Dark mode in 10 lines of CSS', category: 'Design', date: '2026-10-30', read: 3, emoji: '🌙', g: ['#0ea5e9', '#6366f1'],
    excerpt: 'Use CSS variables and one attribute to switch themes smoothly.',
    body: ['Store your colors as CSS variables on :root, then override them under [data-theme="dark"].',
           'A single button can toggle the attribute with JavaScript. Save the choice in localStorage so it is remembered on the next visit.',
           'Finish with a short transition on background and color so the change feels smooth instead of sudden.'] },
  { id: 5, title: 'Getting started with Git in 15 minutes', category: 'Tools', date: '2026-10-22', read: 7, emoji: '🌿', g: ['#10b981', '#14b8a6'],
    excerpt: 'Commit, branch and push: the four commands you will use every day.',
    body: ['Git records the history of your project so you can undo mistakes and work with others safely.',
           'The daily loop is simple: git add to choose changes, git commit to save them with a message, and git push to share them.',
           'Use branches for new features. Merge them back when they are ready, and your main branch stays stable.'] },
  { id: 6, title: 'Design principles every frontend dev should know', category: 'Design', date: '2026-10-12', read: 5, emoji: '🎨', g: ['#8b5cf6', '#ec4899'],
    excerpt: 'Spacing, contrast and hierarchy do most of the work.',
    body: ['Good design is mostly about restraint. Use generous spacing so each element has room to breathe.',
           'Make sure text has enough contrast with its background, and limit yourself to one or two typefaces.',
           'Create hierarchy with size and weight. The most important thing on the page should be obvious in a second.'] }
];

const $ = (id) => document.getElementById(id);
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const grad = (p) => `background:linear-gradient(135deg,${p.g[0]},${p.g[1]})`;
let category = 'All', query = '';

// Theme
function setTheme(t) { document.documentElement.dataset.theme = t; $('theme').textContent = t === 'dark' ? '☀️' : '🌙'; try { localStorage.setItem('theme', t); } catch {} }
let saved = null; try { saved = localStorage.getItem('theme'); } catch {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
$('year').textContent = new Date().getFullYear();

// Featured post = newest
const featured = posts[0];
$('featured').innerHTML = `<div class="feat" data-id="${featured.id}"><div class="cover" style="${grad(featured)}">${featured.emoji}</div>
  <div class="body"><span class="tag">Featured · ${featured.category}</span><h3>${featured.title}</h3><p class="meta">${featured.excerpt}</p>
  <p class="meta">${fmt(featured.date)} · ${featured.read} min read</p></div></div>`;

// Category chips
const cats = ['All', ...new Set(posts.map(p => p.category))];
$('chips').innerHTML = cats.map(c => `<button class="${c === category ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
$('chips').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; category = b.dataset.c; document.querySelectorAll('#chips button').forEach(x => x.classList.toggle('on', x === b)); render(); };
$('search').oninput = (e) => { query = e.target.value.trim().toLowerCase(); render(); };

function render() {
  const list = posts.filter(p => (category === 'All' || p.category === category) &&
    (p.title + p.excerpt).toLowerCase().includes(query));
  $('grid').innerHTML = list.map((p, i) => `<article class="card" data-id="${p.id}" style="animation-delay:${i * 60}ms">
    <div class="cover" style="${grad(p)}">${p.emoji}</div>
    <div class="body"><span class="tag">${p.category}</span><h3>${p.title}</h3><p class="ex">${p.excerpt}</p>
    <p class="meta">${fmt(p.date)} · ${p.read} min read</p></div></article>`).join('');
  $('empty').style.display = list.length ? 'none' : 'block';
}
render();

// Reader (article view)
function openPost(id) {
  const p = posts.find(x => x.id === Number(id)); if (!p) return;
  $('article').innerHTML = `<div class="cover" style="${grad(p)}">${p.emoji}</div><div class="inner">
    <span class="tag">${p.category}</span><h2>${p.title}</h2><p class="meta">${fmt(p.date)} · ${p.read} min read</p>
    ${p.body.map(t => `<p class="t">${t}</p>`).join('')}</div>`;
  $('reader').classList.add('open'); $('reader').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
}
function closePost() { $('reader').classList.remove('open'); $('reader').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.addEventListener('click', (e) => { const c = e.target.closest('[data-id]'); if (c) openPost(c.dataset.id); });
$('close').onclick = closePost;
$('reader').onclick = (e) => { if (e.target === $('reader')) closePost(); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePost(); });

// Subscribe form (demo only: no email is actually sent)
$('form').onsubmit = (e) => { e.preventDefault(); $('msg').textContent = '🎉 Thanks! You are on the list.'; $('email').value = ''; };

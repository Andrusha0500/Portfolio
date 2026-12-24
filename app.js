{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement; root.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse = matchMedia('(hover:hover)').matches;
let lang = 'uk'; try { lang = localStorage.getItem('lang') || 'uk' } catch (e) {}
const t = (u, e) => lang === 'uk' ? u : e;          // t('українською','English')
const p = a => a[lang === 'uk' ? 0 : 1];             // з масиву ['ук','en']
const byId = id => WORKS.find(w => w.id === id);
const nice = w => w.name;
const tag = w => (w.concept ? t('концепт, ', 'concept, ') : '') + p(w.label);

const MARK = '<svg class="mark" viewBox="0 0 52 42" aria-hidden="true"><path d="M22 0v42H0z"/><path d="M26 0h13a13 13 0 0 1 4.6 25.2L52 42H37.6L26 20z"/></svg>';
const ar = '<svg viewBox="0 0 20 20"><path d="M3 10h14M11 4l6 6-6 6"/></svg>', up = '<svg viewBox="0 0 20 20"><path d="M4 16 16 4M7 4h9v9"/></svg>';
const btn = (text, attr = '', cls = '', ic = ar) => `<a class="btn ${cls}" ${attr}>${text}<i>${ic}${ic}</i></a>`;
const circ = `<span class="circ">${up}${up}</span>`;
const lines = (tag, arr, cls = '') => `<${tag} class="lines ${cls}">${arr.map((l, i) => `<span class="ln" style="--i:${i}"><span>${l}</span></span>`).join('')}</${tag}>`;
const num = s => `<span class="num" role="img" aria-label="${+s}">${[...s].map((d, i) => `<span aria-hidden="true" style="--n:${10 + +d};--i:${i}">${Array.from({ length: 20 }, (_, k) => `<b>${k % 10}</b>`).join('')}</span>`).join('')}</span>`;
const letters = s => [...s].map((c, i) => `<b style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</b>`).join('');
const set = src => { const c = /-(cover|bg)\./.test(src); return `${src.replace('img/', 'img/m/')} ${c ? 700 : 1000}w, ${src} ${c || !/(kontra|ranx|elan)-(\d|hero)/.test(src) ? 1400 : 2000}w` };  // менші копії для телефона
const img = (src, alt = '', lazy = true, sizes = '(max-width:760px) 94vw, 60vw') => `<img src="${src}" srcset="${set(src)}" sizes="${sizes}" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} draggable="false">`;
const card = (w, i = 0) => `<a class="card" href="#${w.id}" style="--i:${i}"><div class="im">${img(w.cover, nice(w))}</div><p>${nice(w)}<small>${tag(w)}</small></p></a>`;
const social = () => ['telegram', 'instagram', 'behance'].filter(k => CONTACT[k]);
const handle = k => k === 'behance' ? 'behance' : '@' + CONTACT[k].replace(/\/+$/, '').split('/').pop();
const count = k => WORKS.filter(w => w.type === k).length;
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;

/* ── шапка, меню, підвал ── */
const NAV = () => [[t('Роботи', 'Works'), 'works', 1], [t('Навички', 'Skills'), 'skills'], [t('Деталі', 'Details'), 'details'], [t('Про мене', 'About'), 'me'], [t('Бриф', 'Brief'), 'brief'], [t('Контакти', 'Contact'), 'contact']];
const nav = () => `<p class="cap">${t('Навігація', 'Navigation')}</p><ul class="nav">${NAV().map(([n, k, page], i) => `<li style="--i:${i}"><a ${page ? `href="#${k}"` : `href="#home" data-go="${k}"`}>${n}${circ}</a></li>`).join('')}</ul>`;
const side = () => `<p class="cap" style="font-size:15px;letter-spacing:0">${t('На зв’язку', 'Get in touch')}</p>${social().map(k => `<a href="${CONTACT[k]}" target="_blank" rel="noopener">${k} <span class="mut">${handle(k)}</span></a>`).join('')}<a href="mailto:${CONTACT.email}" data-copy>${CONTACT.email}</a><p>${t('Люблін, Польща', 'Lublin, Poland')}</p>`;

function chrome() {
  root.lang = lang;
  $('#header').innerHTML = `<div class="tools"><button class="lang" id="lang" aria-label="${t('Switch to English', 'Перемкнути на українську')}">${t('EN', 'UA')}</button><span class="mt">${t('Меню', 'Menu')}</span><button class="burger" id="burger" aria-label="${t('Меню', 'Menu')}" aria-expanded="false"><i></i></button></div>`;
  if (!$('#hb')) { const d = document.createElement('div'); d.id = 'hb'; $('#header').before(d) }
  $('#hb').innerHTML = `<a class="brand" href="#home" aria-label="${t('На головну', 'Home')}">${MARK}<span><b>ANDRIY<br>RUSHCHAK</b></span><span>${t('ВЕБДИЗАЙН<br>ПОСТЕРИ<br>ВІЗУАЛИ', 'WEB DESIGN<br>POSTERS<br>VISUALS')}</span></a>`;
  $('#menu').innerHTML = `<div class="panel"><div>${nav()}</div><div class="side">${side()}</div>
    <a class="mini" href="#home" data-go="brief"><small>${t('4 питання, 1 хвилина', '4 questions, 1 minute')}</small><span>${t('Розкажіть про свою задачу', 'Tell me about your project')}</span></a>
    <a class="mini pic" href="#ranx">${img('img/ranx-cover.webp')}<small>${t('новий кейс', 'new case')}</small><span>ranx</span></a></div>`;
  $('#footer').innerHTML = `<div class="dark foot"><div class="wrap"><div class="fg"><div>${nav()}</div><div class="side">${side()}</div></div>
    <div class="leg"><span>© ${new Date().getFullYear()} ${t('Андрій Рущак', 'Andriy Rushchak')}</span><span>${t('Люблін', 'Lublin')} <time id="clock"></time></span></div></div><div class="giant" aria-hidden="true">${letters('Andriy Rushchak')}</div></div>`;
  tick();
}
const tick = () => { const c = $('#clock'); if (c) c.textContent = new Intl.DateTimeFormat('uk', { timeZone: 'Europe/Warsaw', timeStyle: 'medium' }).format(new Date()) };
setInterval(tick, 1000);
const menu = on => { root.classList.toggle('open', on); $('#menu').setAttribute('aria-hidden', !on); $('#burger').setAttribute('aria-expanded', on); lenis && (on ? lenis.stop() : lenis.start()) };

/* ── головна ── */
const SK = () => [
  [t('вебдизайн', 'web design'), t('Лендинги, багатосторінкові сайти й магазини: від ідеї та прототипу до макетів для десктопа й телефона.', 'Landing pages, multi-page sites and stores: from idea and prototype to desktop and mobile layouts.')],
  [t('постери та банери', 'posters and banners'), t('Плакати, де працюють композиція, леттеринг і одна сильна ідея. Макети готові й для екрана, і для друку.', 'Posters built on composition, lettering and one strong idea. Ready for both screen and print.')],
  [t('візуали для соцмереж', 'social media visuals'), t('Сітки публікацій, у яких кожен пост працює окремо, а вся стрічка виглядає як одна картина.', 'Post grids where every post works alone while the whole feed reads as one picture.')]];
const long = id => byId(id).images.map(m => img(m.src)).join('');
const WEB = WORKS.filter(w => w.type === 'web');
const FF = { kontra: 'Alexandria', ranx: 'Sofia', 'elan-vire': 'Aleo' };

const home = () => `
<section class="hero"><div class="pile" id="pile" aria-hidden="true">${['astra', 'style-audio', 'legends'].map((k, i) => `<div style="--i:${i}">${img(byId(k).images[0].src, '', true, '17vw')}</div>`).join('')}</div><div class="wrap">
  ${lines('h1', [t('Дизайн, який', 'Design people'), t('хочеться роздивитись', 'want to look at twice')])}
  <p class="rv" style="--d:.25s">${t('Створюю сайти, постери та візуали, які запам’ятовуються з першого погляду', 'I create websites, posters and visuals that stay in mind from the first glance')}</p>
  <div class="acts rv" style="--d:.35s">${btn(t('Обговорити проєкт', 'Discuss a project'), 'href="#home" data-go="contact"')}<a class="under" href="#works">${t('Дивитися роботи', 'See the works')}</a></div></div>
  <div class="strip rv" style="--d:.45s"><div class="track" id="track">${[0, 1].map(() => WORKS.map(w => `<a href="#${w.id}" aria-label="${nice(w)}">${img(w.cover, '', false, '(max-width:760px) 200px, 22vw')}</a>`).join('')).join('')}</div></div>
</section>

<section class="about wrap">
  ${lines('h2', [t('Не просто картинка —', 'Not just a picture:'), t('ідея, шрифт і колір,', 'idea, type and colour'), `<em>${t('що працюють разом', 'working together')}</em>`])}
  <div class="stats"><div class="main">${num(String(WORKS.length).padStart(2, '0'))}<div><span>${t('вибраних<br>робіт', 'selected<br>works')}</span><small>2025–2026</small></div></div>
  <div class="subs"><div><p>${num(String(count('web')))} ${t(plural(count('web'), 'сайт', 'сайти', 'сайтів'), 'websites')}</p><small>${t('концепти: десктоп і мобільна версія', 'concepts: desktop and mobile')}</small></div>
  <div><p>${num(String(count('poster')))} ${t(plural(count('poster'), 'постер', 'постери', 'постерів'), 'posters')}</p><small>${t('і візуальна концепція для соцмереж', 'and a social media visual concept')}</small></div></div></div>
  <div class="names"><span>${t('Серед <br>проєктів', 'Among <br>projects')}</span>
    <a href="#kontra" style="font-family:Alexandria;letter-spacing:-.05em">KONTRA</a><a href="#ranx" style="font-family:Sofia;font-size:42px">RANX</a><a href="#elan-vire" style="font-family:Petit">Élan Vire</a><a href="#solemilon" style="font-weight:300">SOLÈMILON</a><a href="#astra" style="font-weight:800;letter-spacing:.06em">ASTRA</a></div>
</section>

<section class="skills" id="skills"><div class="dark stick"><div>
  ${lines('h2', [`<small style="margin:0">${t('те, що я вмію —', 'what I do:')}</small>`, t('три напрямки', 'three directions')])}
  <ul class="acc">${SK().map(([h, d], i) => `<li data-i="${i}" class="${i ? '' : 'on'}"><i></i><sup>0${i + 1}</sup><h3>${h}</h3><div><p>${d}</p></div></li>`).join('')}</ul></div>
  <div class="view"><div class="on"><div class="tilt"><div class="long">${long('kontra')}</div></div></div>
  <div style="background:#e1939d"><div class="pst"><div>${img('img/legends.webp')}${img('img/audio.webp')}</div><div>${img('img/astra.webp')}${img('img/deno.webp')}</div></div></div>
  <div><div class="soc">${img('img/solemilon.webp')}</div></div></div></div></section>

<section class="cases wrap" id="cases">
  <div class="top">${lines('h2', [`<small style="margin:0">${t('подивіться мої', 'take a look at my')}</small>`, t('вибрані роботи', 'selected works')], 'big')}<div class="rv">${MARK}<p>${t('Сайти, постери й візуали. Кожну роботу можна відкрити повністю', 'Websites, posters and visuals. Every work opens in full')}</p></div></div>
  <div class="grid"><div>${['kontra', 'ranx'].map(i => card(byId(i))).join('')}</div><div>${['elan-vire', 'legends', 'astra'].map(i => card(byId(i))).join('')}</div></div>
  <div class="rows" id="rows">${WORKS.filter(w => !['kontra', 'ranx', 'elan-vire', 'legends', 'astra'].includes(w.id)).map((w, i) => `<a href="#${w.id}" data-i="${i}"><small>0${i + 6}</small><b>${nice(w)}</b><span>${p(w.label)}</span>${circ}${img(w.cover, '', true, '80px')}</a>`).join('')}<div id="peek" aria-hidden="true">${WORKS.filter(w => !['kontra', 'ranx', 'elan-vire', 'legends', 'astra'].includes(w.id)).map(w => img(w.cover)).join('')}</div></div>
  ${btn(t('Дивитися всі роботи', 'See all works'), 'href="#works"')}
</section>

<section class="dark details" id="details"><div class="bg">${WEB.map(w => img(w.bg)).join('')}</div><div class="wrap">
  <div class="hd">${lines('h2', [t('з чого складається', 'what a site'), t('характер сайту', 'is made of')])}<p>${t('Шрифти й палітри з реальних макетів', 'Type and palettes from the real layouts')}</p></div>
  <div id="fact"></div>
  <div class="tabs">${WEB.map((w, i) => `<button data-i="${i}"><sup>0${i + 1}</sup>${nice(w)}<small>${p(w.label)}</small></button>`).join('')}</div>
</div></section>

<section class="brief wrap" id="brief">
  ${lines('h2', [`<small style="margin:0">${t('розкажіть про', 'tell me about')}</small>`, t('вашу задачу', 'your project')], 'big')}
  <p class="rv">${t('Дайте відповідь на чотири короткі питання. Вийде готовий лист, який лишиться надіслати.', 'Answer four short questions. You’ll get a ready message to send.')}</p>
  <div class="quiz" id="quiz"></div>
</section>

<section class="dark me" id="me"><div class="wrap">
  <div class="nm" aria-label="Andriy Rushchak"><span>${letters('Andriy')}</span>${MARK}<span>${letters('Rushchak')}</span></div>
  <ul><li class="rv">${t('особисто', 'personally')}<small>${t('веду кожну роботу від ескізу до фінального макета', 'I take every work from sketch to final layout')}</small></li><li class="rv">${t('з Любліна', 'from Lublin')}<small>${t('працюю онлайн, де б ви не були', 'working online, wherever you are')}</small></li></ul>
  <p class="words" id="words">${t('Мене цікавить момент, коли людина зупиняється й роздивляється. Тому в кожній роботі я шукаю одну головну ідею, а потім прибираю все, що їй заважає. Шрифт, колір і композиція мають говорити раніше, ніж текст: і на сайті, і на плакаті.', 'I care about the moment when someone stops and looks closer. So in every work I look for one main idea and then remove whatever gets in its way. Type, colour and composition should speak before the text does, on a website and on a poster alike.').split(' ').map(w => `<span>${w}</span>`).join(' ')}</p>
  <div class="nx">${lines('h2', [`<small style="margin:0">${WORKS.length} ${t(plural(WORKS.length, 'робота', 'роботи', 'робіт'), 'works')}</small>`, t('наступна — ваша', 'the next is yours')])}<p>${t('Сайти, постери, банери та візуали для соцмереж', 'Websites, posters, banners and social media visuals')}</p></div></div>
  <div class="fan" id="fan">${[0, 1].map(() => WORKS.map(w => `<a href="#${w.id}" aria-label="${nice(w)}"><div>${img(w.cover, '', true, '(max-width:760px) 150px, 18vw')}</div></a>`).join('')).join('')}</div>
</section>

<section class="contact wrap" id="contact">
  ${lines('h2', [`<small style="margin:0">${t('давайте', 'let’s')}</small>`, t('зробимо щось', 'make something'), t('разом', 'together')], 'big')}
  <p class="rv">${t('Напишіть у Telegram, на пошту або заповніть короткий бриф. Відповім і запропоную, з чого почати.', 'Message me on Telegram, email me or fill in the short brief. I’ll reply and suggest where to start.')}</p>
  <div class="rows">${social().map(k => `<a href="${CONTACT[k]}" target="_blank" rel="noopener"><b>${k}</b><span>${handle(k)}</span>${circ}</a>`).join('')}
  <a href="mailto:${CONTACT.email}" data-copy><b>${t('пошта', 'email')}</b><span>${CONTACT.email}</span>${circ}</a><a href="#home" data-go="brief"><b>${t('бриф', 'brief')}</b><span>${t('4 питання, 1 хвилина', '4 questions, 1 minute')}</span>${circ}</a><a href="#works"><b>${t('усі роботи', 'all works')}</b><span>${t('сайти, постери, соцмережі', 'websites, posters, social')}</span>${circ}</a></div>
</section>`;

/* ── усі роботи ── */
let filter = 'all';
const worksList = () => WORKS.filter(w => filter === 'all' || w.type === filter).map(card).join('');
const works = () => `<section class="wrap wk">${lines('h1', [t('Усі роботи', 'All works')])}
  <div class="flt">${[['all', t('Усі', 'All')], ['web', t('Сайти', 'Websites')], ['poster', t('Постери', 'Posters')], ['social', t('Соцмережі', 'Social')]].map(([k, n]) => `<button data-f="${k}" class="${k === filter ? 'on' : ''}">${n}</button>`).join('')}</div><div class="g2" id="wl">${worksList()}</div></section>`;

/* ── сторінка роботи ── */
const lum = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 };
const casePage = w => {
  const i = WORKS.indexOf(w), next = [1, 2].map(k => WORKS[(i + k) % WORKS.length]), web = w.type === 'web';
  const ty = { web: t('Вебдизайн', 'Web design'), poster: t('Постер', 'Poster'), social: t('Соцмережі', 'Social media') }[w.type];
  const meta = [[t('Тип', 'Type'), ty], w.concept && [t('Статус', 'Status'), t('Концепт, власна ідея', 'Concept, self-initiated')], [t('Тема', 'Theme'), p(w.niche)], [t('Що зроблено', 'Scope'), p(w.did)], w.year && [t('Рік', 'Year'), w.year]].filter(Boolean);
  const toc = [['task', t('Задача', 'Task')], ['sol', t('Рішення', 'Solution')], ['col', t('Кольори', 'Colours')], ['des', t('Дизайн', 'Design')]];
  return `<section class="wrap case"><aside class="info"><p class="crumb"><a href="#home">${t('Головна', 'Home')}</a> <span class="mut">—</span> <a href="#works">${t('Роботи', 'Works')}</a> <span class="mut">— ${nice(w)}</span></p>
  ${lines('h1', [nice(w)])}<p>${p(w.title)}</p><dl>${meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${btn(t('Хочу схоже', 'I want one like it'), 'href="#home" data-go="brief"', 'o')}
  <div class="toc"><p class="cap">${t('Зміст', 'Contents')}</p>${toc.map(([k, n]) => `<a href="#${w.id}" data-to="${k}">${n}</a>`).join('')}</div></aside>
  <div class="body"><figure class="cv rv">${img(w.id === 'elan-vire' ? 'img/elan-hero.webp' : w.cover, nice(w), false)}</figure>
  <div class="box rv" id="task"><small>${t('Задача', 'Task')}</small><p>${p(w.task)}</p></div>
  <div class="box rv" id="sol"><small>${t('Рішення', 'Solution')}</small><p>${p(w.solution)}</p></div>
  <div class="box rv" id="col"><small>${t('Кольори', 'Colours')}${web ? ` · ${t('шрифт', 'font')} ${w.font[0]}` : ''}</small><div class="cols">${w.colors.map(c => `<i style="background:${c};color:${lum(c) > 140 ? '#1a1a1a' : '#fff'}">${c}</i>`).join('')}</div></div>
  ${web ? `<figure class="full" id="des">${w.images.map((m, k) => `<img src="${m.src}" srcset="${set(m.src)}" sizes="(max-width:760px) 100vw, 65vw" width="${m.w}" height="${m.h}" alt="${nice(w)}, ${k + 1}" loading="${k < 2 ? 'eager' : 'lazy'}">`).join('')}</figure>` : `<div class="pstage" id="des" style="background:${w.id === 'legends' ? '#e1939d' : w.type === 'social' ? '#9b8a7b' : '#e4e6e8'}">${w.images.map(m => `<img src="${m.src}" srcset="${set(m.src)}" sizes="(max-width:760px) 90vw, 620px" width="${m.w}" height="${m.h}" alt="${nice(w)}">`).join('')}</div>`}
  </div></section><section class="wrap other">${lines('h2', [t('Інші роботи', 'More works')])}<div class="g2">${next.map(card).join('')}</div></section>`;
};

/* ── бриф ── */
const IC = ['<rect x="7" y="4" width="26" height="32" rx="4"/><path d="M7 12h26"/>', '<path d="M8 4h24v32H8zM13 26l6-8 5 6 3-3 5 6"/><circle cx="24" cy="12" r="2.5"/>', '<rect x="4" y="4" width="14" height="14" rx="3"/><rect x="22" y="4" width="14" height="14" rx="3"/><rect x="4" y="22" width="14" height="14" rx="3"/><rect x="22" y="22" width="14" height="14" rx="3"/>', '<path d="M20 5c9 0 16 5.500 16 13s-7 13-16 13c-2 0-4-.3-6-.8L6 35l2-8c-2.600-2.300-4-5.400-4-9C4 10.500 11 5 20 5z"/>'];
const Q = () => [
  [t('Що потрібно зробити?', 'What do you need?'), [[t('Сайт', 'Website'), t('лендинг, магазин або кілька сторінок', 'landing page, store or several pages')], [t('Постер чи банер', 'Poster or banner'), t('для друку або для екрана', 'for print or for screen')], [t('Візуал для соцмереж', 'Social media visuals'), t('публікації, сторіс, обкладинки', 'posts, stories, covers')], [t('Ще не знаю', 'Not sure yet'), t('потрібна порада', 'I need advice')]]],
  [t('Що вже є?', 'What do you already have?'), [[t('Лише ідея', 'Just an idea')], [t('Тексти й матеріали', 'Texts and materials')], [t('Логотип і стиль', 'Logo and brand style')], [t('Готовий дизайн, треба оновити', 'A design to refresh')]]],
  [t('Коли потрібно?', 'When do you need it?'), [[t('Терміново', 'Urgently')], [t('Протягом місяця', 'Within a month')], [t('Без жорсткого дедлайну', 'No hard deadline')], [t('Ще не вирішено', 'Not decided')]]]];
let q = { s: 0, a: [], name: '', contact: '', note: '' };
const letter = () => { const Z = Q(); return [t('Привіт, Андрію!', 'Hi Andriy!'), ''].concat(Z.map(([h, o], i) => `${h} ${o[q.a[i]] ? o[q.a[i]][0] : '—'}`), q.note ? ['', q.note] : [], ['', q.name, q.contact]).join('\n').trim() };
function quiz(focus) {
  const el = $('#quiz'); if (!el) return; const Z = Q(), s = q.s;
  const done = s === 4, ok = s < 3 ? q.a[s] != null : q.name.trim() && q.contact.trim();
  const inner = done ? `<h3>${t('Лист готовий', 'Your message is ready')}</h3><pre id="letter"></pre>` : s < 3 ? `<h3>${Z[s][0]}</h3><div class="opts">${Z[s][1].map(([n, d], i) => `<button data-a="${i}" class="${q.a[s] === i ? 'on' : ''}" aria-pressed="${q.a[s] === i}">${s ? '' : `<svg viewBox="0 0 40 40">${IC[i]}</svg>`}<span>${n}${d ? `<small>${d}</small>` : ''}</span></button>`).join('')}</div>`
    : `<h3>${t('Як до вас звертатися?', 'How can I reach you?')}</h3><div class="opts"><label>${t('Ім’я', 'Name')}<input id="q-name" autocomplete="name"></label><label>${t('Пошта або телефон', 'Email or phone')}<input id="q-contact"></label><label class="f">${t('Кілька слів про задачу (необов’язково)', 'A few words about the task (optional)')}<textarea id="q-note" rows="3"></textarea></label></div>`;
  el.innerHTML = `<p class="mut">${done ? t('Готово', 'Done') : t(`Питання ${s + 1} з 4`, `Question ${s + 1} of 4`)}</p><div class="bars">${[0, 1, 2, 3].map(i => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div><div class="step">${inner}</div>
  <div class="qnav"><button data-q="back" class="under" ${s ? '' : 'style="visibility:hidden"'}>${t('Назад', 'Back')}</button>${done ? `<span class="acts">${CONTACT.telegram ? `<a class="under" id="tg" target="_blank" rel="noopener">${t('Надіслати в Telegram', 'Send in Telegram')}</a>` : ''}<button class="under" data-q="copy">${t('Скопіювати текст', 'Copy the text')}</button><a class="btn" id="mail">${t('Відкрити пошту', 'Open email')}<i>${ar}${ar}</i></a></span>` : `<button class="btn" data-q="next" ${ok ? '' : 'disabled'}>${t('Далі', 'Next')}<i>${ar}${ar}</i></button>`}</div>`;
  if (done) { $('#letter').textContent = letter(); if ($('#tg')) $('#tg').href = `${CONTACT.telegram}?text=${encodeURIComponent(letter())}`; $('#mail').href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('Новий проєкт', 'New project'))}&body=${encodeURIComponent(letter())}` }
  if (s === 3) ['name', 'contact', 'note'].forEach(k => { const f = $('#q-' + k); f.value = q[k]; f.oninput = () => { q[k] = f.value; $('[data-q=next]').disabled = !(q.name.trim() && q.contact.trim()) } });
  lenis && lenis.resize();
}
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200) };
const copy = s => navigator.clipboard.writeText(s).then(() => toast(t('Скопійовано', 'Copied')), () => toast(t('Не вдалося скопіювати', 'Could not copy')));

/* ── вкладки «деталі» ── */
let tab = 0, tabT;
function setTab(i, auto) {
  const w = WEB[i]; tab = i; if (!$('#fact')) return;
  $$('.details .bg img').forEach((e, k) => e.classList.toggle('on', k === i));
  $$('.tabs button').forEach((e, k) => { e.classList.remove('on'); void e.offsetWidth; e.classList.toggle('on', k === i) });
  $('#fact').innerHTML = `<div class="fname" style="font-family:${FF[w.id]}"><span>${w.font[0]}</span></div><div class="facts"><p>${w.colors.length}<small>${t(plural(w.colors.length, 'колір', 'кольори', 'кольорів'), 'colours')}</small></p><p>${w.year}<small>${t('рік', 'year')}</small></p><div class="sw">${w.colors.map((c, k) => `<i style="background:${c};--i:${k}" title="${c}"></i>`).join('')}</div><a class="under" href="#${w.id}">${t('Дивитися роботу', 'See the work')}</a></div>`;
  clearTimeout(tabT); if (!calm) tabT = setTimeout(() => setTab((tab + 1) % WEB.length, 1), 7000);
}

/* ── маршрути ── */
let lenis = null, io, wake;
const view = () => { const h = location.hash.slice(1); return h === 'works' || byId(h) ? h : 'home' };
let cur = null, goal = null, busy = false;
function draw() {
  cur = view(); const w = byId(cur);
  $('#app').innerHTML = cur === 'home' ? home() : cur === 'works' ? works() : casePage(w);
  document.title = w ? `${w.name} — ${t('Андрій Рущак', 'Andriy Rushchak')}` : t('Андрій Рущак — портфоліо', 'Andriy Rushchak portfolio');
  if (cur === 'home') { quiz(); setTab(tab) } else clearTimeout(tabT);
  hideCursor(); watch(); lenis && lenis.resize();
}
function watch() {
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  $$('.rv,.lines,.num,.nm').forEach(e => io.observe(e));
  const g = $('.giant'), go = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { g.classList.add('on'); go.disconnect() } }); g && go.observe(g);
}
const jump = (y, soft) => lenis ? lenis.scrollTo(y, { immediate: !soft, duration: 1.4, force: true }) : scrollTo({ top: typeof y === 'number' ? y : y.getBoundingClientRect().top + scrollY, behavior: soft && !calm ? 'smooth' : 'auto' });
function route() {
  const v = view(); menu(false);
  if (v === cur) { const g = goal && $('#' + goal); goal = null; jump(g || 0, true); return }
  if (calm) { draw(); jump(goal && $('#' + goal) || 0); goal = null; return }
  if (busy) return; busy = true;
  const W = $('#wipe'); $('span', W).textContent = byId(v) ? byId(v).name : v === 'works' ? t('роботи', 'works') : 'andriy rushchak';
  W.className = 'a';
  setTimeout(() => { draw(); jump(goal && $('#' + goal) || 0); goal = null }, 850);
  setTimeout(() => { W.className = 'b'; busy = false; if (view() !== cur) route() }, 1150);
  setTimeout(() => { if (W.className === 'b') W.className = '' }, 1950);
}
addEventListener('hashchange', route);

document.addEventListener('click', e => {
  const a = e.target.closest('a,button,.acc li'); if (!a) return; const d = a.dataset;
  if (a.id === 'burger') return menu(!root.classList.contains('open'));
  if (a.id === 'lang') { lang = t('en', 'uk'); try { localStorage.setItem('lang', lang) } catch (x) {} const y = scrollY; chrome(); draw(); return jump(y) }
  if (d.copy != null) copy(CONTACT.email);
  if (d.f) { filter = d.f; $$('.flt button').forEach(b => b.classList.toggle('on', b === a)); $('#wl').innerHTML = worksList(); lenis && lenis.resize(); return }
  if (d.a != null) { q.a[q.s] = +d.a; return quiz() }
  if (d.q) { if (d.q === 'copy') return copy(letter()); q.s += d.q === 'next' ? 1 : -1; return quiz() }
  if (a.closest('.tabs')) return setTab(+d.i);
  if (a.closest('.acc')) { const s = $('#skills'); return jump(s.offsetTop + (s.offsetHeight - innerHeight) * (+d.i + .3) / 3, true) }
  if (d.to) { e.preventDefault(); const r = $('#' + d.to).getBoundingClientRect().top + scrollY - 100; return jump(r, true) }
  const h = a.getAttribute('href');
  if (h && h[0] === '#') { goal = d.go || null; if ((location.hash || '#home') === h) { e.preventDefault(); route() } }
});
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false) });
$('#menu').addEventListener('click', e => { if (e.target.id === 'menu') menu(false) });

/* ── курсор і прев'ю ── */
const C = $('#cursor'), m = { x: 0, y: 0, cx: 0, cy: 0, px: 0, py: 0 }; const hideCursor = () => C.classList.remove('on');
if (mouse) {
  addEventListener('pointermove', e => { m.x = e.clientX; m.y = e.clientY });
  document.addEventListener('pointerover', e => {
    C.classList.toggle('on', !!e.target.closest('.card .im'));
    const r = e.target.closest('#rows a'), P = $('#peek'); if (!P) return;
    P.classList.toggle('on', !!r); if (r) $$('img', P).forEach((x, i) => x.classList.toggle('on', i === +r.dataset.i));
  });
}

/* ── рух ── */
if (!calm && window.Lenis) lenis = new Lenis({ lerp: .11 });
let sx = 0, last = 0, fan = 0, ly = 0;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function frame(now) {
  const dt = Math.min(50, now - last); last = now; lenis && lenis.raf(now);
  const y = scrollY, v = y - ly, H = innerHeight; ly = y;
  root.classList.toggle('scrolled', y > 60 && !root.classList.contains('open'));
  if (Math.abs(v) > 3) root.classList.toggle('down', v > 0 && y > 120);
  if (mouse) {
    m.cx += (m.x - m.cx) * .18; m.cy += (m.y - m.cy) * .18; C.style.transform = `translate(${m.cx}px,${m.cy}px)`;
    const P = $('#peek'); if (P) { const ox = m.px; m.px += (m.x - m.px) * .12; m.py += (m.y - m.py) * .12; P.style.transform = `translate(${m.px + 24}px,${m.py - 100}px) rotate(${clamp((m.px - ox) * .6, -12, 12)}deg)` }
  }
  const T = $('#track');
  if (T && y < H * 1.2) { if (!calm) sx -= dt * .045 + Math.abs(v) * .25; const w = (T.scrollWidth + 11) / 2; if (-sx > w) sx += w; T.style.transform = `translateX(${sx}px)` }
  const B = $('#pile');
  if (B && mouse && !calm && y < H) { const dx = m.cx / innerWidth - .5, dy = m.cy / H - .5; for (let i = 0; i < 3; i++) B.children[i].style.translate = `${dx * (i + 1) * -16}px ${dy * (i + 1) * -12 - y * (i + 1) * .06}px` }
  const S = $('#skills');
  if (S) {
    const r = S.getBoundingClientRect();
    if (r.top < H && r.bottom > 0) {
      const k = clamp(-r.top / (r.height - H)) * 3, i = Math.min(2, k | 0);
      $$('.acc li').forEach((e, n) => { e.classList.toggle('on', n === i); $('i', e).style.setProperty('--p', n === i ? k - i : 0) });
      $$('.view>div').forEach((e, n) => e.classList.toggle('on', n === i));
      const L = $('.long'), box = $('.view'); L.style.transform = `translateY(${-(L.offsetHeight - box.offsetHeight * 1.4) * .55 * clamp((k + .15) / 1.2)}px)`;
      $('.pst').style.transform = `rotate(8deg) translateY(${-clamp(k - .8, 0, 1.4) * 22}%)`;
      $('.soc').style.transform = `rotate(-9deg) translateY(${-clamp(k - 1.8, 0, 1.2) * 22}%)`;
    }
  }
  const W = $('#words');
  if (W) { const r = W.getBoundingClientRect(); if (r.top < H && r.bottom > -100) { const s = W.children, k = clamp((H * .85 - r.top) / (H * .45 + r.height)) * s.length * 1.1; for (let i = 0; i < s.length; i++) s[i].style.setProperty('--o', clamp(k - i)) } }
  const F = $('#fan');
  if (F) {
    const r = F.getBoundingClientRect();
    if (r.top < H && r.bottom > 0) {
      if (!calm) fan += dt * .00022 + Math.abs(v) * .0018;
      const n = F.children.length, cw = F.children[0].offsetWidth, st = Math.max(cw * .52, (r.width + cw * 2) / n), sp = st * n;
      for (let i = 0; i < n; i++) { const x = ((i * st - fan * st) % sp + sp) % sp - cw, hv = F.children[i].matches(':hover'); const a = F.children[i], g = a.h = (a.h || 0) + ((hv ? 1 : 0) - (a.h || 0)) * .14; a.style.zIndex = hv ? 99 : n - Math.round(x / st) + 5; a.style.transform = `translate(${x}px,${r.height * .5 - (x / r.width) * r.height * .42 - g * 26}px) skewY(${8 * (1 - g)}deg) scale(${.78 + g * .22},1)` }
    }
  }
  const O = $$('.toc a');
  if (O.length) O.forEach(a => { const r = $('#' + a.dataset.to).getBoundingClientRect(), k = clamp((H * .5 - r.top) / r.height); a.style.setProperty('--p', k); a.classList.toggle('on', k > 0 && k < 1) });
  requestAnimationFrame(frame);
}

const boot = d => { if (d && d.q) q = d.q; chrome(); draw(); requestAnimationFrame(frame) };
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ q }));
hot && hot.ready ? hot.ready(boot) : boot(hot && hot.data);
}

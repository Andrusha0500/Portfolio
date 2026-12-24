/* ─────────────────────────────────────────────
   ТУТ УСЕ НАПОВНЕННЯ. Щоб додати роботу:
   1) поклади картинки в папку img
   2) скопіюй один блок нижче й заміни дані
   type: web | poster | social
   concept: true — підпис «концепт» (робота без замовника)
   Тексти: ['українською', 'in English']
   ───────────────────────────────────────────── */

const CONTACT = {
  email: 'andriy0812r@gmail.com',
  // встав посилання, і рядок сам з'явиться в контактах, меню та підвалі
  telegram: 'https://t.me/andrushaa05',
  instagram: '',
  behance: ''
};

const seq = (name, n, w, h) => Array.from({ length: n }, (_, i) => ({ src: `img/${name}-${i + 1}.webp`, w, h }));

const WORKS = [
  {
    id: 'kontra', name: 'kontra', type: 'web', concept: true, year: '2025', cover: 'img/kontra-cover.webp',
    label: ['архітектурна студія', 'architecture studio'],
    title: ['Сайт архітектурної студії', 'Architecture studio website'],
    niche: ['Архітектура', 'Architecture'],
    did: ['UI/UX, десктоп, мобільна версія', 'UI/UX, desktop, mobile'],
    task: ['Перенести характер сучасної архітектури в цифрову форму: чітко, структурно й емоційно.', 'Translate the character of modern architecture into a digital form: clear, structured and emotional.'],
    solution: ['Велика типографіка працює як фасад, фото будівель тримають масштаб, а палітра взята з матеріалів: бетон, скло, метал і тепле світло.', 'Large type works like a facade, building photography holds the scale, and the palette comes from materials: concrete, glass, metal and warm light.'],
    font: ['Alexandria', 'Alexandria'], colors: ['#1A1A1A', '#9BACBE', '#CEBB89', '#575F63', '#F9F9F9'],
    images: seq('kontra', 10, 2000, 1684), bg: 'img/kontra-bg.webp'
  },
  {
    id: 'ranx', name: 'ranx', type: 'web', concept: true, year: '2026', cover: 'img/ranx-cover.webp',
    label: ['магазин верхнього одягу', 'outerwear store'],
    title: ['Інтернет-магазин верхнього одягу', 'Outerwear online store'],
    niche: ['Мода, e-commerce', 'Fashion, e-commerce'],
    did: ['UI/UX, десктоп, мобільна версія', 'UI/UX, desktop, mobile'],
    task: ['Зробити магазин, який не лише продає куртки, а й одразу передає холодний, міський характер бренду.', 'Make a store that not only sells jackets but instantly conveys the cold, urban character of the brand.'],
    solution: ['Один герой на весь перший екран, крижана палітра, вузький щільний шрифт і гори на фоні. Товари подані як колекції, а не як таблиця.', 'One hero fills the first screen, with an icy palette, tight condensed type and mountains behind. Products appear as collections, not as a table.'],
    font: ['Sofia Extra', 'Sofia Sans Extra Condensed'], colors: ['#101010', '#52616F', '#E3F0FE', '#6F6F6F', '#F8F8F8'],
    images: seq('ranx', 10, 2000, 1692), bg: 'img/ranx-bg.webp'
  },
  {
    id: 'elan-vire', name: 'élan vire', type: 'web', concept: true, year: '2026', cover: 'img/elan-cover.webp',
    label: ['студія інтер’єрів', 'interior studio'],
    title: ['Лендинг студії дизайну інтер’єрів', 'Interior design studio landing page'],
    niche: ['Дизайн інтер’єрів', 'Interior design'],
    did: ['Лендинг, UI/UX, мобільна версія', 'Landing page, UI/UX, mobile'],
    task: ['Показати преміальну студію так, щоб сайт відчувався спокійним і дорогим, як її інтер’єри.', 'Present a premium studio so the site feels as calm and refined as its interiors.'],
    solution: ['Темне тло, світло лише на фотографіях, класична антиква й окремі літери каліграфією. Деталь, яку запам’ятовуєш.', 'A dark ground with light only in the photographs, a slab serif, and single letters in calligraphy. A detail you remember.'],
    font: ['Aleo', 'Aleo'], colors: ['#0F0F0F', '#FAFAFA', '#CEBB89'],
    images: seq('elan', 11, 2000, 1796), bg: 'img/elan-bg.webp'
  },
  {
    id: 'legends', name: 'classic legends', type: 'poster', year: '', cover: 'img/legends-cover.webp',
    label: ['постер', 'poster'],
    title: ['Автомобільний постер', 'Car poster'],
    niche: ['Авто, ретро', 'Cars, retro'], did: ['Композиція, типографіка', 'Composition, typography'],
    task: ['Зібрати в одному аркуші швидкість, ретро й любов до класики.', 'Put speed, retro and a love of classics on a single sheet.'],
    solution: ['Три кольори, діагональ через увесь формат і леттеринг, що рухається разом з авто.', 'Three colours, a diagonal across the whole format and lettering that moves with the car.'],
    colors: ['#023C27', '#EEDFB8', '#E1939D'], images: [{ src: 'img/legends.webp', w: 1400, h: 1980 }]
  },
  {
    id: 'astra', name: 'astra', type: 'poster', year: '2026', cover: 'img/astra-cover.webp',
    label: ['постер', 'poster'],
    title: ['Постер із вигаданим персонажем', 'Fictional character poster'],
    niche: ['Sci-fi, 3D', 'Sci-fi, 3D'], did: ['Композиція, типографіка', 'Composition, typography'],
    task: ['Розповісти історію героя, ніби це сторінка технічної документації з майбутнього.', 'Tell a hero’s story as if it were a page of technical documentation from the future.'],
    solution: ['Майже монохром, один блакитний акцент, штрихкоди, сітка й дрібні службові написи навколо 3D-фігури.', 'Nearly monochrome with a single blue accent, barcodes, a grid and small service labels around a 3D figure.'],
    colors: ['#E3E3E3', '#8A8A8A', '#64A5C0', '#000000'], images: [{ src: 'img/astra.webp', w: 1400, h: 1981 }]
  },
  {
    id: 'deno', name: 'deno', type: 'poster', year: '', cover: 'img/deno-cover.webp',
    label: ['постер', 'poster'],
    title: ['Постер із хромованим персонажем', 'Chrome character poster'],
    niche: ['Sci-fi, 3D', 'Sci-fi, 3D'], did: ['Композиція, типографіка', 'Composition, typography'],
    task: ['Продовжити світ Astra, але зробити героя крихким і прозорим.', 'Continue the world of Astra, but make the hero fragile and transparent.'],
    solution: ['Скляна фігура, глітч у заголовку й тонкі кола, що ведуть погляд аркушем.', 'A glass figure, a glitched title and thin circles that lead the eye across the sheet.'],
    colors: ['#C4C4C4', '#7D959C', '#2F4450', '#FFFFFF'], images: [{ src: 'img/deno.webp', w: 1384, h: 1958 }]
  },
  {
    id: 'style-audio', name: 'style audio', type: 'poster', year: '', cover: 'img/audio-cover.webp',
    label: ['постер', 'poster'],
    title: ['Музичний постер', 'Music poster'],
    niche: ['Музика', 'Music'], did: ['Композиція, типографіка', 'Composition, typography'],
    task: ['Передати енергію музики без жодного обличчя в кадрі.', 'Convey the energy of music without a single face in the frame.'],
    solution: ['Вогонь на вертушках у центрі, потертий папір зверху й знизу, рукописний заголовок.', 'Fire on the turntables at the centre, worn paper above and below, a handwritten title.'],
    colors: ['#F2F2F2', '#1C1418', '#F08A24'], images: [{ src: 'img/audio.webp', w: 1400, h: 1867 }]
  },
  {
    id: 'solemilon', name: 'solèmilon', type: 'social', year: '2026', cover: 'img/solemilon-cover.webp',
    label: ['візуал для соцмереж', 'social media visuals'],
    title: ['Візуальна концепція для маркетингової агенції', 'Visual concept for a marketing agency'],
    niche: ['Маркетинг', 'Marketing'], did: ['Сітка з дев’яти публікацій', 'A nine-post grid'],
    task: ['Зробити стрічку агенції цілісною: кожен пост окремо, але разом це одна картина.', 'Make the agency feed consistent: each post stands alone, but together they form one picture.'],
    solution: ['Портрети, розрізані між сусідніми постами, теплі тони шкіри й дуже стримана типографіка.', 'Portraits split across neighbouring posts, warm skin tones and very restrained typography.'],
    colors: ['#333333', '#9B8A7B', '#E4E2DE', '#121212'], images: [{ src: 'img/solemilon.webp', w: 1400, h: 2176 }]
  }
];

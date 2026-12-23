// サイトの初期値と、値をページに反映する処理。index.html と admin.html の両方で使います。
(() => {
const DEFAULTS = {
  "main": "#1A1850",
  "accent": "#7DF0CF",
  "ground": "#EFF1F7",
  "ink": "#15162B",
  "logo": "",
  "logoName": true,
  "heroPos": "center",
  "heroPhoto": "",
  "heroPhoto2": "",
  "heroPhoto3": "",
  "aboutPhoto": "",
  "case1Photo": "",
  "case2Photo": "",
  "case3Photo": "",
  "company": "株式会社サンプル",
  "heroTitle": "現場の仕事を、\n止めない仕組みへ。",
  "heroLead": "業務システムの設計から開発、日々の運用まで。使う人のそばで考え、長く使い続けられるかたちに整えます。",
  "heroCta": "相談してみる",
  "serviceTitle": "つくる前から、\n動き続けるところまで。",
  "s1Title": "業務システム開発",
  "s1Body": "紙や表計算での管理を見直し、現場の手順に合った画面とデータの流れをつくります。",
  "s2Title": "クラウド基盤の構築",
  "s2Body": "アクセスの増減や障害に備えたサーバー環境を設計し、いまのシステムからの移行も行います。",
  "s3Title": "運用と保守",
  "s3Body": "公開後の監視、問い合わせ対応、小さな改善まで。開発したチームがそのまま担当します。",
  "aboutTitle": "まず、現場を\n見せてもらう。",
  "aboutBody": "わたしたちは打ち合わせの前に、実際の仕事を見学します。誰が、どこで、何に困っているのか。それを知らずに書いた設計書は、使われないシステムになるからです。",
  "case1Title": "倉庫の在庫確認を、紙からスマートフォンへ",
  "case2Title": "店舗ごとの売上集計を、毎朝自動で",
  "case3Title": "工場の点検記録を、その場で共有",
  "news1": "年末年始休業のお知らせ",
  "news2": "コーポレートサイトを公開しました",
  "news3": "エンジニア職の募集を開始しました",
  "contactTitle": "困っていることから、\n聞かせてください。",
  "contactLead": "つくるものが決まっていない段階でも構いません。担当者から折り返しご連絡します。",
  "ceo": "[代表者名]",
  "founded": "[設立年月]",
  "address": "[住所]",
  "case1Client": "[お客様名] 物流",
  "case2Client": "[お客様名] 小売",
  "case3Client": "[お客様名] 製造",
  "news1Date": "2026.12.18",
  "news2Date": "2026.12.01",
  "news3Date": "2026.11.16",
  "sns1Name": "X",
  "sns1Url": "https://x.com/",
  "sns2Name": "Instagram",
  "sns2Url": "https://www.instagram.com/",
  "sns3Name": "Facebook",
  "sns3Url": "https://www.facebook.com/",
  "sns4Name": "YouTube",
  "sns4Url": "https://www.youtube.com/",
  "sns5Name": "LINE",
  "sns5Url": "",
  "sns6Name": "note",
  "sns6Url": "",
  "tel": "[電話番号]",
  "hours": "[受付時間]"
};
const COLOR_KEYS = ['main', 'accent', 'ground', 'ink'];
const IMAGE_KEYS = ["logo", "heroPhoto", "heroPhoto2", "heroPhoto3", "aboutPhoto", "case1Photo", "case2Photo", "case3Photo"];
const POSITIONS = ['center', 'top', 'bottom', 'left', 'right'];
const SNS_COUNT = 6;
const STORAGE_KEY = 'hp-mock:published';

const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');
const isUrl = (v) => /^https?:\/\/\S+$/i.test((v || '').trim());
const isImage = (v) => /^data:image\//i.test(v || '');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const y = rgb(b);
  return '#' + rgb(a).map((v, i) => Math.round(v * t + y[i] * (1 - t)).toString(16).padStart(2, '0')).join('');
};
const luminance = (h) => {
  const c = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const textOn = (h) => (contrast(h, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#101614');

// 知らない項目や壊れた値を捨てて、足りないものは初期値で補う
function normalize(saved) {
  const v = { ...DEFAULTS };
  if (!saved || typeof saved !== 'object') return v;
  for (const k of Object.keys(DEFAULTS)) {
    if (typeof saved[k] !== typeof DEFAULTS[k]) continue;
    if (COLOR_KEYS.includes(k) && !isHex(saved[k])) continue;
    if (IMAGE_KEYS.includes(k) && saved[k] && !isImage(saved[k])) continue;
    if (k === 'heroPos' && !POSITIONS.includes(saved[k])) continue;
    v[k] = saved[k];
  }
  return v;
}
function load() {
  try { return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY))); } catch { return normalize(null); }
}
// 保存できたら true。容量超過やブラウザの設定で失敗したら false
function save(v) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); return true; } catch { return false; }
}

function setPhoto(el, src) {
  let img = el.querySelector('.photo');
  if (!src) { img?.remove(); return; }
  if (!img) { img = el.ownerDocument.createElement('img'); img.className = 'photo'; img.alt = ''; el.append(img); }
  if (img.getAttribute('src') !== src) img.src = src;
}

function apply(v, doc = document) {
  const { main, accent, ground, ink } = v;
  const dark = mix(main, '#000000', 0.62);
  const vars = {
    main, accent, ground, ink, dark,
    'on-main': textOn(main), 'on-accent': textOn(accent), 'on-dark': textOn(dark),
    bar: mix(textOn(main), main, 0.3), t1: mix(main, ground, 0.1), t2: mix(main, ground, 0.28), t3: mix(main, ground, 0.6),
    muted: mix(ink, ground, 0.74), line: mix(ink, ground, 0.2), 'dark-line': mix(textOn(dark), dark, 0.25),
  };
  doc.documentElement.style.setProperty('--hero-pos', v.heroPos);
  for (const [k, c] of Object.entries(vars)) doc.documentElement.style.setProperty('--' + k, c);

  doc.title = v.company;
  doc.querySelectorAll('[data-text]').forEach((el) => {
    if (el.textContent !== v[el.dataset.text]) el.textContent = v[el.dataset.text];
  });

  doc.querySelectorAll('[data-photo]').forEach((el) => setPhoto(el, v[el.dataset.photo]));

  // トップの写真: 入れた枚数だけを使う。1枚もなければ仮画像を3枚出す
  const shots = [v.heroPhoto, v.heroPhoto2, v.heroPhoto3].filter(Boolean);
  const deck = doc.querySelector('[data-deck]');
  for (const n of [1, 2, 3]) {
    deck.classList.toggle(`m-n${n}`, (shots.length || 3) === n);
    const card = deck.querySelector(`.m-card${n}`);
    setPhoto(card, shots[n - 1]);
    card.querySelector('.m-temp').hidden = shots.length > 0;
  }

  const brand = doc.querySelector('[data-brand]');
  const logo = brand.querySelector('.logo');
  const showName = !v.logo || v.logoName;
  logo.hidden = !v.logo;
  if (v.logo) logo.src = v.logo; else logo.removeAttribute('src');
  logo.alt = showName ? '' : v.company;
  brand.querySelector('.mark').toggleAttribute('hidden', !!v.logo);
  brand.querySelector('[data-text]').hidden = !showName;

  const sns = doc.querySelector('[data-sns]');
  const links = [];
  for (let i = 1; i <= SNS_COUNT; i++) {
    const name = v[`sns${i}Name`].trim(), url = v[`sns${i}Url`].trim();
    if (!name || !isUrl(url)) continue;
    const a = doc.createElement('a');
    a.className = 'm-link';
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = name;
    a.setAttribute('aria-label', `${name}（新しいタブで開きます）`);
    links.push(a);
  }
  sns.replaceChildren(...links);
  sns.hidden = !links.length;
}

window.SiteContent = { DEFAULTS, COLOR_KEYS, SNS_COUNT, STORAGE_KEY, isHex, isUrl, contrast, normalize, load, save, apply };
})();

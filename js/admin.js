(() => {
const S = window.SiteContent;
const PRESETS = [
  {
    "label": "夜光",
    "main": "#1A1850",
    "accent": "#7DF0CF",
    "ground": "#EFF1F7",
    "ink": "#15162B"
  },
  {
    "label": "深緑",
    "main": "#0B4F4A",
    "accent": "#FF8A4C",
    "ground": "#F2F5F4",
    "ink": "#14211F"
  },
  {
    "label": "紺",
    "main": "#1D3461",
    "accent": "#F4B942",
    "ground": "#F4F6F9",
    "ink": "#161D2B"
  },
  {
    "label": "群青",
    "main": "#2743D9",
    "accent": "#B8E84A",
    "ground": "#F5F6FA",
    "ink": "#151830"
  },
  {
    "label": "葡萄",
    "main": "#6A1F42",
    "accent": "#F2A7A0",
    "ground": "#F8F5F6",
    "ink": "#26161D"
  },
  {
    "label": "墨",
    "main": "#25282B",
    "accent": "#E5E048",
    "ground": "#F5F5F5",
    "ink": "#191B1D"
  },
  {
    "label": "銀",
    "main": "#2E3640",
    "accent": "#6FA0FF",
    "ground": "#F1F3F5",
    "ink": "#1A1F26"
  },
  {
    "label": "空",
    "main": "#25709B",
    "accent": "#FFD166",
    "ground": "#FAFCFD",
    "ink": "#17242F"
  }
];
const COLORS = [
  ['main', 'メインカラー', '最初の画面、問い合わせ欄'],
  ['accent', 'アクセントカラー', '目立たせたいボタン'],
  ['ground', '背景色', 'ページ全体の地の色'],
  ['ink', '文字色', '見出しと本文'],
];
const IMAGES = [
  [
    "logo",
    "ロゴ",
    "高さ120px以上、背景が透明なPNGかSVG"
  ],
  [
    "heroPhoto",
    "トップの写真 1",
    "縦長 1200 × 1500px"
  ],
  [
    "heroPhoto2",
    "トップの写真 2",
    "縦長 1200 × 1500px"
  ],
  [
    "heroPhoto3",
    "トップの写真 3",
    "縦長 1200 × 1500px"
  ],
  [
    "aboutPhoto",
    "会社情報の写真",
    "1400 × 1090px"
  ],
  [
    "case1Photo",
    "ご利用例1の写真",
    "1500 × 1410px"
  ],
  [
    "case2Photo",
    "ご利用例2の写真",
    "1200 × 675px"
  ],
  [
    "case3Photo",
    "ご利用例3の写真",
    "1200 × 675px"
  ]
];
const POSITIONS = [['center', '中央'], ['top', '上'], ['bottom', '下'], ['left', '左'], ['right', '右']];
const SECTIONS = [
  {
    "label": "トップ",
    "fields": [
      [
        "company",
        "会社名"
      ],
      [
        "heroTitle",
        "見出し"
      ],
      [
        "heroLead",
        "紹介文"
      ],
      [
        "heroCta",
        "ボタンの文字"
      ]
    ]
  },
  {
    "label": "商品・サービス",
    "fields": [
      [
        "navServices",
        "メニューの名前"
      ],
      [
        "serviceTitle",
        "見出し"
      ],
      [
        "s1Title",
        "1つ目 名前"
      ],
      [
        "s1Body",
        "1つ目 説明"
      ],
      [
        "s2Title",
        "2つ目 名前"
      ],
      [
        "s2Body",
        "2つ目 説明"
      ],
      [
        "s3Title",
        "3つ目 名前"
      ],
      [
        "s3Body",
        "3つ目 説明"
      ]
    ]
  },
  {
    "label": "会社情報",
    "fields": [
      [
        "aboutTitle",
        "見出し"
      ],
      [
        "aboutBody",
        "本文"
      ],
      [
        "ceo",
        "代表者"
      ],
      [
        "founded",
        "設立"
      ],
      [
        "address",
        "所在地"
      ]
    ]
  },
  {
    "label": "ご利用例",
    "fields": [
      [
        "casesTitle",
        "見出しとメニューの名前"
      ],
      [
        "case1Title",
        "1つ目 タイトル"
      ],
      [
        "case1Client",
        "1つ目 補足"
      ],
      [
        "case2Title",
        "2つ目 タイトル"
      ],
      [
        "case2Client",
        "2つ目 補足"
      ],
      [
        "case3Title",
        "3つ目 タイトル"
      ],
      [
        "case3Client",
        "3つ目 補足"
      ]
    ]
  },
  {
    "label": "お知らせ",
    "fields": [
      [
        "news1Date",
        "1件目 日付"
      ],
      [
        "news1",
        "1件目"
      ],
      [
        "news2Date",
        "2件目 日付"
      ],
      [
        "news2",
        "2件目"
      ],
      [
        "news3Date",
        "3件目 日付"
      ],
      [
        "news3",
        "3件目"
      ]
    ]
  },
  {
    "label": "お問い合わせ",
    "fields": [
      [
        "contactTitle",
        "見出し"
      ],
      [
        "contactLead",
        "案内文"
      ],
      [
        "tel",
        "電話番号"
      ],
      [
        "hours",
        "受付時間"
      ]
    ]
  }
];

let live = S.load();
let draft = { ...live };
let tab = 'color';
let device = 'pc';
let section = SECTIONS[0].label;
let message = '';

const $ = (id) => document.getElementById(id);
const panel = $('panel'), stage = $('stage'), frame = $('preview');

// 要素を作る。文字列は必ずテキストとして入る
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

// ---- 状態 ----
function changedCount() { return Object.keys(draft).filter((k) => draft[k] !== live[k]).length; }
function showStatus() {
  const n = changedCount();
  $('status').textContent = message || (n ? `未公開の変更が${n}件あります` : '未公開の変更はありません');
  $('status').classList.toggle('bad', !!message && message !== '公開しました');
  $('revert').disabled = !n;
}
function sendDraft() { frame.contentWindow?.postMessage({ type: 'site-draft', values: draft }, '*'); }
function put(values) {
  draft = { ...draft, ...values };
  message = '';
  showStatus();
  sendDraft();
}

// ---- カラー ----
function colorPanel() {
  const checks = h('div', { className: 'group' });
  const presets = h('div', { className: 'presets' });
  const rows = [];
  const refresh = () => {
    presets.replaceChildren(...PRESETS.map((p) => h('button', {
      type: 'button',
      'aria-pressed': String(S.COLOR_KEYS.every((k) => p[k].toLowerCase() === draft[k].toLowerCase())),
      onclick: () => {
        put(Object.fromEntries(S.COLOR_KEYS.map((k) => [k, p[k]])));
        rows.forEach((r) => r.sync());
        refresh();
        presets.children[PRESETS.indexOf(p)].focus();
      },
    }, h('span', { className: 'chip', 'aria-hidden': 'true' }, ['main', 'accent', 'ground'].map((k) => {
      const i = h('i'); i.style.background = p[k]; return i;
    })), p.label)));
    const check = (label, a, b, min) => {
      const ok = S.contrast(a, b) >= min;
      return h('div', { className: 'check' }, h('span', {}, label), h('strong', { className: ok ? 'good' : 'bad' }, ok ? '読みやすい' : '色が近すぎます'));
    };
    checks.replaceChildren(
      h('h2', {}, '読みやすさの確認'),
      check('文字と背景', draft.ink, draft.ground, 4.5),
      check('メインカラーと背景', draft.main, draft.ground, 3),
      h('p', { className: 'note' }, 'ボタンの文字色は、背景に合わせて白か黒に自動で切り替わります。'),
    );
  };
  for (const [key, label, use] of COLORS) {
    const picker = h('input', { type: 'color', 'aria-label': `${label}を選ぶ`, oninput: () => { put({ [key]: picker.value }); code.value = picker.value.toUpperCase(); refresh(); } });
    const code = h('input', {
      type: 'text', maxLength: 7, 'aria-label': `${label}のカラーコード`,
      oninput: () => { if (S.isHex(code.value)) { put({ [key]: code.value }); picker.value = code.value.toLowerCase(); refresh(); } },
      onblur: () => row.sync(),
    });
    const row = h('div', { className: 'color' }, picker, h('div', {}, h('h3', {}, label), h('p', { className: 'note' }, use)), code);
    row.sync = () => { picker.value = draft[key].toLowerCase(); code.value = draft[key].toUpperCase(); };
    row.sync();
    rows.push(row);
  }
  refresh();
  return [
    h('div', { className: 'group' }, h('h2', {}, '配色を選ぶ'), presets),
    h('div', { className: 'group' }, h('h2', {}, '1色ずつ調整する'), rows),
    checks,
  ];
}

// ---- ロゴ・写真 ----
const readAsDataUrl = (file) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(file);
});
// ブラウザの保存容量(約5MB)に収まるよう、大きい画像は縮小する
async function prepareImage(file, isLogo) {
  const src = await readAsDataUrl(file);
  const img = new Image();
  img.src = src;
  await img.decode();
  if (file.type === 'image/svg+xml') {
    if (file.size > 300 * 1024) throw new Error('too large');
    return src;
  }
  const max = isLogo ? 600 : 1300;
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return isLogo ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.8);
}
// PCとスマホでは写真の切り取られ方が違うため、残したい側を選べるようにする
function positionField() {
  const select = h('select', { id: 'hero-pos', onchange: () => { put({ heroPos: select.value }); render(); $('hero-pos').focus(); } },
    POSITIONS.map(([value, label]) => h('option', { value }, label)));
  select.value = draft.heroPos;
  return h('div', { className: 'field' }, h('label', { htmlFor: select.id }, 'トップの写真の見せたい位置'), select);
}
function imageRow([key, label, size]) {
  const isLogo = key === 'logo';
  const error = h('p', { className: 'note bad', role: 'alert' });
  const input = h('input', {
    type: 'file', id: `file-${key}`, accept: 'image/*',
    onchange: async () => {
      const file = input.files[0];
      if (!file) return;
      try { put({ [key]: await prepareImage(file, isLogo) }); if (tab === 'image') render(); }
      catch { error.textContent = 'この画像は読み込めませんでした。PNG、JPG、300KB以下のSVGをお試しください。'; }
      input.value = '';
    },
  });
  const isHero = key.startsWith('heroPhoto');
  const thumb = draft[key] ? h('img', { src: draft[key], alt: '', className: isLogo ? 'contain' : '' }) : isLogo ? '仮のロゴ' : '仮画像';
  if (isHero && draft[key]) thumb.style.objectPosition = draft.heroPos;
  return h('div', { className: 'image' },
    h('div', { className: 'thumb' }, thumb),
    h('div', {},
      h('div', {}, h('h2', {}, label), h('p', { className: 'note' }, `推奨 ${size}`)),
      h('div', { className: 'actions' },
        input, h('label', { className: 'button', htmlFor: input.id }, '画像を選ぶ'),
        draft[key] && h('button', { type: 'button', className: 'button', onclick: () => { put({ [key]: '' }); render(); } }, '外す')),
      isLogo && h('label', { className: 'toggle' }, h('input', { type: 'checkbox', checked: draft.logoName, onchange: (e) => put({ logoName: e.target.checked }) }), 'ロゴの横に会社名も出す'),
      key === 'heroPhoto3' && (draft.heroPhoto || draft.heroPhoto2 || draft.heroPhoto3) && positionField(),
      error));
}
const imagePanel = () => [h('p', { className: 'note' }, 'トップの写真は3枚まで入り、2枚以上なら順に入れ替わります。画像を選ぶと、プレビューにすぐ表示されます。「公開する」を押すまで、サイトには出ません。'), ...IMAGES.map(imageRow)];

// ---- 文章 ----
function textField(key, label) {
  const count = h('span', { className: 'note' });
  const showCount = () => { count.textContent = `${draft[key].replace(/\n/g, '').length}文字`; };
  const base = S.DEFAULTS[key];
  const area = h('textarea', { id: `t-${key}`, rows: base.length > 40 ? 4 : base.includes('\n') ? 2 : 1, value: draft[key], oninput: () => { put({ [key]: area.value }); showCount(); } });
  showCount();
  return h('div', { className: 'field' }, h('div', { className: 'field-head' }, h('label', { htmlFor: area.id }, label), count), area);
}
function textPanel() {
  const select = h('select', { id: 'section', onchange: () => { section = select.value; render(); $('section').focus(); } },
    SECTIONS.map((s) => h('option', { value: s.label }, s.label)));
  select.value = section;
  return [
    h('div', { className: 'field' }, h('label', { htmlFor: 'section' }, '編集する場所'), select),
    ...SECTIONS.find((s) => s.label === section).fields.map(([k, l]) => textField(k, l)),
  ];
}

// ---- SNS ----
function snsRow(i) {
  const nameKey = `sns${i}Name`, urlKey = `sns${i}Url`;
  const state = h('span', { className: 'note' });
  const refresh = () => {
    const name = draft[nameKey].trim(), url = draft[urlKey].trim();
    const wrong = url && !S.isUrl(url);
    state.textContent = !url ? '表示しない' : wrong ? 'https:// から入力してください' : name ? '表示する' : '表示名を入力してください';
    state.classList.toggle('bad', !!url && (wrong || !name));
  };
  const swap = (j) => {
    put({ [nameKey]: draft[`sns${j}Name`], [urlKey]: draft[`sns${j}Url`], [`sns${j}Name`]: draft[nameKey], [`sns${j}Url`]: draft[urlKey] });
    render();
  };
  const field = (key, label, type) => {
    const input = h('input', { type, id: `s-${key}`, value: draft[key], oninput: () => { put({ [key]: input.value }); refresh(); } });
    return h('div', { className: 'field' }, h('label', { htmlFor: input.id }, label), input);
  };
  refresh();
  return h('div', { className: 'sns' },
    h('div', { className: 'sns-head' }, h('h2', {}, `${i}つ目`), state),
    field(nameKey, '表示名', 'text'), field(urlKey, 'URL', 'url'),
    h('div', { className: 'actions' },
      h('button', { type: 'button', className: 'button', disabled: i === 1, onclick: () => swap(i - 1) }, '上へ'),
      h('button', { type: 'button', className: 'button', disabled: i === S.SNS_COUNT, onclick: () => swap(i + 1) }, '下へ')));
}
const snsPanel = () => [
  h('p', { className: 'note' }, 'サイトの一番下に、上から順に並びます。URLが空欄のものは出ません。'),
  ...Array.from({ length: S.SNS_COUNT }, (_, n) => snsRow(n + 1)),
];

// ---- 画面 ----
const PANELS = { color: colorPanel, image: imagePanel, text: textPanel, sns: snsPanel };
function render() {
  const top = panel.scrollTop;
  panel.replaceChildren(...PANELS[tab]());
  panel.scrollTop = top;
}
function segment(id, onPick) {
  const box = $(id);
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const x of box.children) x.setAttribute('aria-pressed', String(x === b));
    onPick(b.dataset.value);
  });
}
// PC表示は幅1200px以上を保ち、入らない分は縮小して見せる
function fitPreview() {
  const w = stage.clientWidth, height = stage.clientHeight;
  if (!w) return;
  const narrow = matchMedia('(max-width:859px)').matches;
  const width = narrow ? w : device === 'sp' ? 390 : Math.max(1200, w);
  const scale = Math.min(1, w / width);
  Object.assign(frame.style, { width: `${width}px`, height: `${height / scale}px`, transform: `scale(${scale})`, left: `${Math.max(0, (w - width * scale) / 2)}px` });
}

segment('tabs', (v) => { tab = v; render(); panel.scrollTop = 0; });
segment('devices', (v) => { device = v; fitPreview(); });
segment('panes', (v) => { document.body.dataset.pane = v; fitPreview(); });
new ResizeObserver(fitPreview).observe(stage);
window.addEventListener('message', (e) => { if (e.source === frame.contentWindow && e.data?.type === 'site-ready') sendDraft(); });
$('revert').addEventListener('click', () => { draft = { ...live }; message = ''; showStatus(); sendDraft(); render(); });
$('publish').addEventListener('click', () => {
  if (S.save(draft)) { live = { ...draft }; message = '公開しました'; }
  else message = '保存できませんでした。画像を減らすか、小さい画像に替えてください。';
  showStatus();
});
window.addEventListener('beforeunload', (e) => { if (changedCount()) e.preventDefault(); });

render();
showStatus();
sendDraft();
})();

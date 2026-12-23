(() => {
const { load, normalize, apply, STORAGE_KEY } = window.SiteContent;
const isPreview = new URLSearchParams(location.search).has('preview') && window.parent !== window;

apply(load());

if (isPreview) {
  // 管理画面から届いた下書きを表示する
  window.addEventListener('message', (e) => {
    if (e.source === window.parent && e.data?.type === 'site-draft') apply(normalize(e.data.values));
  });
  window.parent.postMessage({ type: 'site-ready' }, '*');
} else {
  // 別のタブで公開されたら、開いているサイトにも反映する
  window.addEventListener('storage', (e) => { if (e.key === STORAGE_KEY) apply(load()); });
}

const button = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
  button.textContent = open ? '閉じる' : 'メニュー';
};
button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); button.focus(); }
});

const deck = document.querySelector('[data-deck]');
const pause = deck.querySelector('.m-pause');
pause.addEventListener('click', () => { pause.textContent = deck.classList.toggle('m-paused') ? '動かす' : '止める'; });

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.hidden = true;
  document.getElementById('contact-sent').hidden = false;
});
})();

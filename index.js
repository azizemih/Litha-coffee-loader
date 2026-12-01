// litha-coffee-loader — a coffee-machine loading modal, no dependencies.

const CSS = `
.llc-overlay{--llc-color:#0f5a3a;--llc-coffee:#4a2c1a;--llc-p:0;
  position:fixed;inset:0;z-index:9999;display:grid;place-items:center;
  background:rgba(10,61,40,.55);font-family:Georgia,serif;transition:opacity .4s}
.llc-overlay.llc-leaving{opacity:0}
.llc-modal{background:#f7f5ef;color:#1c2a24;border-radius:18px;padding:1.5rem 2rem;
  width:min(320px,90vw);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.llc-scene{position:relative;width:240px;height:275px;margin:0 auto}
.llc-scene>*{position:absolute}
.llc-top{left:30px;top:0;width:180px;height:34px;background:var(--llc-color);filter:brightness(.7);border-radius:16px 16px 4px 4px}
.llc-body{left:30px;top:26px;width:180px;height:130px;background:var(--llc-color);color:#fff;
  font-style:italic;font-size:1.5rem;display:flex;align-items:center;justify-content:center;border-radius:6px 6px 10px 10px}
.llc-led{left:48px;top:42px;width:10px;height:10px;border-radius:50%;background:#e0a43a;animation:llc-blink .8s ease-in-out infinite}
.llc-done .llc-led{background:#6be08c;animation:none}
.llc-spout{left:108px;top:156px;width:24px;height:20px;background:var(--llc-color);filter:brightness(.7);border-radius:0 0 8px 8px}
.llc-stream{left:117px;top:176px;width:6px;height:85px;background:var(--llc-coffee);border-radius:3px;
  transform-origin:top;transform:scaleY(1);transition:opacity .3s}
.llc-done .llc-stream{opacity:0}
.llc-glass{left:85px;top:190px;width:70px;height:72px;border:3px solid #9fb3aa;border-top-color:transparent;
  border-radius:2px 2px 14px 14px;overflow:hidden;background:rgba(255,255,255,.5)}
.llc-coffee{position:absolute;left:0;right:0;bottom:0;height:calc(var(--llc-p)*100%);
  background:linear-gradient(#c58b57 0 6px,var(--llc-coffee) 6px)}
.llc-tray{left:30px;top:262px;width:180px;height:8px;background:var(--llc-color);filter:brightness(.7);border-radius:4px}
.llc-steam{left:95px;top:150px;width:50px;height:40px}
.llc-steam i{position:absolute;bottom:0;width:8px;height:22px;background:rgba(70,90,80,.35);border-radius:50%;filter:blur(3px);opacity:0}
.llc-steam i:nth-child(1){left:6px}.llc-steam i:nth-child(2){left:21px}.llc-steam i:nth-child(3){left:36px}
.llc-done .llc-steam i{animation:llc-rise 1.4s ease-out infinite}
.llc-done .llc-steam i:nth-child(2){animation-delay:.2s}.llc-done .llc-steam i:nth-child(3){animation-delay:.4s}
.llc-label{margin:1rem 0 .25rem;font-size:1.05rem;min-height:1.6rem}
@keyframes llc-blink{50%{opacity:.25}}
@keyframes llc-rise{0%{opacity:0;transform:translateY(10px)}30%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
@media (prefers-reduced-motion:reduce){.llc-led,.llc-steam i{animation:none!important}.llc-overlay{transition:none}}
`;

let stylesInjected = false;
function injectStyles() {
  if (stylesInjected) return;
  const style = document.createElement('style');
  style.setAttribute('data-litha-loader', '');
  style.textContent = CSS;
  document.head.appendChild(style);
  stylesInjected = true;
}

/**
 * Show the loader.
 * @param {object} [options]
 * @param {number} [options.duration=5000]  ms for automatic filling; use 0 to drive it yourself with setProgress()
 * @param {string} [options.color]          machine color
 * @param {string} [options.coffeeColor]    coffee color
 * @param {string} [options.text]           text while loading
 * @param {string} [options.textDone]       text when finished
 * @param {boolean} [options.closeOnDone=true]
 * @param {number} [options.closeDelay=1200] ms to wait before closing
 * @param {HTMLElement} [options.container=document.body]
 * @param {() => void} [options.onDone]     called when the glass is full
 * @returns {{ setProgress(percent:number):void, complete():void, close():void }}
 */
export function showLithaLoader(options = {}) {
  const o = {
    duration: 5000,
    color: '#0f5a3a',
    coffeeColor: '#4a2c1a',
    text: 'Votre café coule…',
    textDone: 'Votre café est prêt',
    closeOnDone: true,
    closeDelay: 1200,
    container: document.body,
    onDone: null,
    ...options,
  };

  injectStyles();

  const overlay = document.createElement('div');
  overlay.className = 'llc-overlay';
  overlay.style.setProperty('--llc-color', o.color);
  overlay.style.setProperty('--llc-coffee', o.coffeeColor);
  overlay.innerHTML = `
    <div class="llc-modal" role="dialog" aria-modal="true" aria-label="Chargement en cours">
      <div class="llc-scene" aria-hidden="true">
        <div class="llc-top"></div>
        <div class="llc-body">Litha</div>
        <div class="llc-led"></div>
        <div class="llc-spout"></div>
        <div class="llc-stream"></div>
        <div class="llc-glass"><div class="llc-coffee"></div></div>
        <div class="llc-tray"></div>
        <div class="llc-steam"><i></i><i></i><i></i></div>
      </div>
      <p class="llc-label" role="status"></p>
    </div>`;
  const label = overlay.querySelector('.llc-label');
  label.textContent = o.text; // textContent, never innerHTML: safe for user-provided text
  o.container.appendChild(overlay);

  let finished = false;
  let raf = null;

  function complete() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    overlay.style.setProperty('--llc-p', 1);
    overlay.classList.add('llc-done');
    label.textContent = o.textDone;
    if (typeof o.onDone === 'function') o.onDone();
    if (o.closeOnDone) setTimeout(close, o.closeDelay);
  }

  function setProgress(percent) {
    if (finished) return;
    const p = Math.min(1, Math.max(0, percent / 100));
    overlay.style.setProperty('--llc-p', p);
    if (p >= 1) complete();
  }

  function close() {
    cancelAnimationFrame(raf);
    overlay.classList.add('llc-leaving');
    setTimeout(() => overlay.remove(), 400);
  }

  if (o.duration > 0) {
    const start = performance.now();
    const tick = (now) => {
      setProgress(((now - start) / o.duration) * 100);
      if (!finished) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  return { setProgress, complete, close };
}

export default showLithaLoader;

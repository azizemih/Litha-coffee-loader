// litha-coffee-loader v1.1 — a coffee loader that brews in stages:
// grinding beans -> espresso -> milk -> latte-art heart. No dependencies.

const CSS = `
.llc-overlay{--llc-color:#0f5a3a;--llc-coffee:#4a2c1a;--llc-e:0;--llc-m:0;
  position:fixed;inset:0;z-index:9999;display:grid;place-items:center;
  background:rgba(10,61,40,.55);font-family:Georgia,serif;transition:opacity .4s}
.llc-overlay.llc-leaving{opacity:0}
.llc-modal{background:#f7f5ef;color:#1c2a24;border-radius:18px;padding:1.5rem 2rem;
  width:min(320px,90vw);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.llc-scene{position:relative;width:240px;height:300px;margin:0 auto;contain:layout paint}
.llc-scene>*,.llc-rig>*{position:absolute}
.llc-rig{left:0;top:25px;width:240px;height:275px}
.llc-overlay[data-stage=grind] .llc-rig{animation:llc-shake .12s linear infinite}
.llc-dark{filter:brightness(.7)}
.llc-top{left:30px;top:0;width:180px;height:34px;background:var(--llc-color);border-radius:16px 16px 4px 4px}
.llc-body{left:30px;top:26px;width:180px;height:130px;background:var(--llc-color);color:#fff;
  font-style:italic;font-size:1.5rem;display:flex;align-items:center;justify-content:center;border-radius:6px 6px 10px 10px}
.llc-led{left:48px;top:42px;width:10px;height:10px;border-radius:50%;background:#e0a43a;animation:llc-blink .8s ease-in-out infinite;transition:background .3s,box-shadow .3s}
.llc-done .llc-led{background:#6be08c;animation:none;box-shadow:0 0 8px 2px rgba(107,224,140,.5)}
.llc-spout{left:108px;top:156px;width:24px;height:20px;background:var(--llc-color);border-radius:0 0 8px 8px}
.llc-stream{left:117px;top:176px;width:6px;height:85px;background:var(--llc-coffee);border-radius:3px;overflow:hidden;
  transition:opacity .3s,background .3s}
.llc-overlay[data-stage=grind] .llc-stream,.llc-done .llc-stream{opacity:0}
.llc-stream:before{content:"";position:absolute;left:0;right:0;top:-30px;height:30px;will-change:transform;
  background:linear-gradient(transparent,rgba(255,255,255,.4),transparent)}
.llc-overlay[data-stage=pour] .llc-stream:before,.llc-overlay[data-stage=milk] .llc-stream:before{animation:llc-flow .7s linear infinite}
.llc-overlay[data-stage=milk] .llc-stream{background:#f3e3cf}
.llc-glass{left:85px;top:190px;width:70px;height:72px;border:3px solid #9fb3aa;border-top-color:transparent;
  border-radius:2px 2px 14px 14px;overflow:hidden;background:rgba(255,255,255,.5)}
.llc-done .llc-glass{animation:llc-bounce .5s ease-out}
.llc-coffee,.llc-milk{position:absolute;inset:0;will-change:transform;transition:transform .3s ease-out}
.llc-coffee{background:var(--llc-coffee);transform:translateY(calc((1 - var(--llc-e))*100%))}
.llc-milk{background:#f3e3cf;transform:translateY(calc((1 - var(--llc-e) - var(--llc-m))*100%))}
.llc-coffee:before,.llc-milk:before{content:"";position:absolute;left:-10%;top:-4px;width:120%;height:8px;
  background:inherit;border-radius:50%;opacity:0;transition:opacity .4s}
.llc-overlay[data-stage=pour] .llc-coffee:before,.llc-overlay[data-stage=milk] .llc-milk:before{
  opacity:1;animation:llc-wave 1.1s ease-in-out infinite alternate}
.llc-art{position:absolute;left:50%;top:12px;width:12px;height:12px;background:#f3e3cf;
  transform:translateX(-50%) rotate(-45deg) scale(0)}
.llc-art:before,.llc-art:after{content:"";position:absolute;width:12px;height:12px;background:#f3e3cf;border-radius:50%}
.llc-art:before{top:-6px;left:0}.llc-art:after{left:6px;top:0}
.llc-done .llc-art{animation:llc-pop .5s .2s ease-out forwards,llc-beat .6s .9s ease-in-out}
.llc-shine{position:absolute;top:0;bottom:0;left:-30px;width:16px;opacity:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent)}
.llc-done .llc-shine{animation:llc-shine .6s .1s ease-out forwards}
.llc-again{display:none;font:inherit;margin-top:.6rem;padding:.4rem 1rem;border-radius:999px;cursor:pointer;
  border:2px solid var(--llc-color);background:transparent;color:var(--llc-color)}
.llc-again:hover{background:var(--llc-color);color:#fff}
.llc-again:focus-visible{outline:3px solid #e0a43a;outline-offset:2px}
.llc-done .llc-again{display:inline-block}
.llc-overlay.llc-inline{position:absolute;background:none}
.llc-inline .llc-modal{box-shadow:none;background:transparent}
.llc-tray{left:30px;top:262px;width:180px;height:8px;background:var(--llc-color);border-radius:4px}
.llc-steam{left:95px;top:150px;width:50px;height:40px}
.llc-steam i{position:absolute;bottom:0;width:8px;height:22px;background:rgba(70,90,80,.35);border-radius:50%;filter:blur(3px);opacity:0}
.llc-steam i:nth-child(1){left:6px}.llc-steam i:nth-child(2){left:21px}.llc-steam i:nth-child(3){left:36px}
.llc-done .llc-steam i{animation:llc-rise 1.4s ease-out infinite}
.llc-done .llc-steam i:nth-child(2){animation-delay:.2s}.llc-done .llc-steam i:nth-child(3){animation-delay:.4s}
.llc-beans{left:0;top:0;width:240px;height:60px}
.llc-beans i{position:absolute;top:0;width:8px;height:12px;background:#4a2c1a;border-radius:50%;opacity:0}
.llc-overlay[data-stage=grind] .llc-beans i{animation:llc-bean .8s linear infinite}
.llc-beans i:nth-child(1){left:95px}.llc-beans i:nth-child(2){left:112px;animation-delay:.15s}
.llc-beans i:nth-child(3){left:128px;animation-delay:.3s}.llc-beans i:nth-child(4){left:104px;animation-delay:.45s}
.llc-beans i:nth-child(5){left:120px;animation-delay:.6s}
.llc-label{margin:1rem 0 .25rem;font-size:1.05rem;min-height:1.6rem}
.llc-msg{display:inline-block}
.llc-swap{animation:llc-text .4s ease-out}
@keyframes llc-blink{50%{opacity:.25}}
@keyframes llc-shake{0%,100%{transform:translateX(-1px)}50%{transform:translateX(1px)}}
@keyframes llc-bean{0%{opacity:1;transform:translateY(0)}80%{opacity:1}100%{opacity:0;transform:translateY(40px)}}
@keyframes llc-bounce{40%{transform:translateY(-8px)}70%{transform:translateY(0)}85%{transform:translateY(-3px)}}
@keyframes llc-pop{to{transform:translateX(-50%) rotate(-45deg) scale(1)}}
@keyframes llc-beat{50%{transform:translateX(-50%) rotate(-45deg) scale(1.18)}}
@keyframes llc-shine{0%{opacity:0;transform:translateX(0) skewX(-20deg)}20%{opacity:1}100%{opacity:0;transform:translateX(120px) skewX(-20deg)}}
@keyframes llc-wave{from{transform:translateX(-6px) scaleY(.8)}to{transform:translateX(6px) scaleY(1.4)}}
@keyframes llc-text{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes llc-flow{to{transform:translateY(120px)}}
@keyframes llc-rise{0%{opacity:0;transform:translateY(10px)}30%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
@media (prefers-reduced-motion:reduce){
  .llc-rig,.llc-led,.llc-steam i,.llc-beans i,.llc-glass,.llc-shine,.llc-art,.llc-coffee:before,.llc-milk:before,.llc-swap,.llc-stream:before{animation:none!important}
  .llc-coffee,.llc-milk{transition:none}
  .llc-overlay{transition:none}.llc-art{transform:translateX(-50%) rotate(-45deg) scale(1)}}
`;

const MESSAGES = {
  fr: { grind: 'Mouture des grains…', pour: 'Extraction de l’espresso…', milk: 'Ajout du lait…', done: 'Votre café est prêt', again: 'Un autre café' },
  en: { grind: 'Grinding the beans…', pour: 'Pulling the espresso…', milk: 'Adding the milk…', done: 'Your coffee is ready', again: 'Another cup' },
  ar: { grind: 'جارٍ طحن البن…', pour: 'جارٍ استخلاص الإسبريسو…', milk: 'جارٍ إضافة الحليب…', done: 'قهوتك جاهزة', again: 'كوب آخر' },
};

/** Language of the user's browser, limited to the supported ones (fr, en, ar). Falls back to English. */
export function detectLang() {
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const code = ((nav && (nav.languages && nav.languages[0] || nav.language)) || 'en').slice(0, 2).toLowerCase();
  return MESSAGES[code] ? code : 'en';
}

let stylesInjected = false;
function injectStyles() {
  if (stylesInjected) return;
  const style = document.createElement('style');
  style.setAttribute('data-litha-loader', '');
  style.textContent = CSS;
  document.head.appendChild(style);
  stylesInjected = true;
}

const clamp = (x) => Math.min(1, Math.max(0, x));

/**
 * Show the loader.
 * @param {object} [options]
 * @param {number} [options.duration=5000]   ms for automatic filling; 0 = drive it with setProgress()
 * @param {'auto'|'fr'|'en'|'ar'} [options.lang='auto'] 'auto' = the user's browser language (ar switches the text to right-to-left)
 * @param {boolean} [options.milk=true]      true = latte (espresso + milk), false = espresso only
 * @param {boolean} [options.showPercent=true]
 * @param {string} [options.color]           machine color
 * @param {string} [options.coffeeColor]     coffee color
 * @param {object} [options.messages]        override any of { grind, pour, milk, done }
 * @param {string} [options.text]            shortcut: replaces the three "in progress" messages
 * @param {string} [options.textDone]        shortcut: replaces the "done" message
 * @param {boolean} [options.closeOnDone=true]
 * @param {number} [options.closeDelay=1500] ms to wait before closing
 * @param {boolean} [options.again=false]     show an "another cup" button when done (and do not auto-close)
 * @param {boolean} [options.inline=false]    render inside `container` (which must be position:relative) instead of full screen
 * @param {HTMLElement} [options.container=document.body]
 * @param {() => void} [options.onDone]
 * @param {(stage:string) => void} [options.onStage] called when the stage changes: grind | pour | milk | done
 * @returns {{ setProgress(percent:number):void, setLang(lang:string):void, restart():void, complete():void, close():void }}
 */
export function showLithaLoader(options = {}) {
  const o = {
    duration: 5000, lang: 'auto', milk: true, showPercent: true,
    color: '#0f5a3a', coffeeColor: '#4a2c1a', messages: {},
    text: null, textDone: null, closeOnDone: true, closeDelay: 1500, again: false, inline: false,
    container: document.body, onDone: null, onStage: null,
    ...options,
  };

  let msgs;
  function buildMessages() {
    const lang = o.lang === 'auto' ? detectLang() : o.lang;
    msgs = { ...(MESSAGES[lang] || MESSAGES.en), ...o.messages };
    if (o.text) msgs.grind = msgs.pour = msgs.milk = o.text;
    if (o.textDone) msgs.done = o.textDone;
    label.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (againBtn) againBtn.textContent = msgs.again;
  }

  injectStyles();

  const overlay = document.createElement('div');
  overlay.className = 'llc-overlay' + (o.inline ? ' llc-inline' : '');
  overlay.dataset.stage = 'grind';
  overlay.style.setProperty('--llc-color', o.color);
  overlay.style.setProperty('--llc-coffee', o.coffeeColor);
  overlay.innerHTML = `
    <div class="llc-modal" role="dialog" aria-modal="true" aria-label="Litha Coffee Loading">
      <div class="llc-scene" aria-hidden="true">
        <div class="llc-beans"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="llc-rig">
          <div class="llc-top llc-dark"></div>
          <div class="llc-body">Litha</div>
          <div class="llc-led"></div>
          <div class="llc-spout llc-dark"></div>
          <div class="llc-stream"></div>
          <div class="llc-glass">
            <div class="llc-milk"></div><div class="llc-coffee"></div><div class="llc-art"></div><div class="llc-shine"></div>
          </div>
          <div class="llc-tray llc-dark"></div>
          <div class="llc-steam"><i></i><i></i><i></i></div>
        </div>
      </div>
      <p class="llc-label"><span class="llc-msg" role="status"></span><span class="llc-pct" aria-hidden="true"></span></p>
      ${o.again ? '<button type="button" class="llc-again"></button>' : ''}
    </div>`;
  const label = overlay.querySelector('.llc-label');
  const msgEl = overlay.querySelector('.llc-msg');
  const pctEl = overlay.querySelector('.llc-pct');
  const againBtn = overlay.querySelector('.llc-again');
  buildMessages();
  o.container.appendChild(overlay);

  const grindEnd = o.milk ? 0.12 : 0.15;
  const pourEnd = o.milk ? 0.65 : 1;
  let finished = false, raf = null, stage = null, lastMsg = '', lastPct = '', lastE = '', lastM = '', current = 0, closeTimer = null;

  function render(p) {
    current = p;
    const e = clamp((p - grindEnd) / (pourEnd - grindEnd));
    const m = o.milk ? clamp((p - pourEnd) / (1 - pourEnd)) : 0;
    const ev = (e * (o.milk ? 0.6 : 0.9)).toFixed(3), mv = (m * 0.3).toFixed(3);
    if (ev !== lastE) { lastE = ev; overlay.style.setProperty('--llc-e', ev); }
    if (mv !== lastM) { lastM = mv; overlay.style.setProperty('--llc-m', mv); }

    const next = p >= 1 ? 'done' : p < grindEnd ? 'grind' : p < pourEnd ? 'pour' : 'milk';
    if (next !== stage) {
      stage = next;
      overlay.dataset.stage = next;
      if (typeof o.onStage === 'function') o.onStage(next);
    }
    const pct = o.showPercent && next !== 'done' ? ` ${Math.round(p * 100)}%` : '';
    const msg = msgs[next];
    if (msg !== lastMsg) { // new message: slide/fade it in (textContent keeps custom text safe)
      lastMsg = msg;
      msgEl.textContent = msg;
      msgEl.classList.remove('llc-swap');
      void msgEl.offsetWidth; // restart the animation
      msgEl.classList.add('llc-swap');
    }
    if (pct !== lastPct) { lastPct = pct; pctEl.textContent = pct; } // percent just updates, no animation
  }

  function complete() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    render(1);
    overlay.classList.add('llc-done');
    if (typeof o.onDone === 'function') o.onDone();
    if (o.closeOnDone && !o.again) closeTimer = setTimeout(close, o.closeDelay);
  }

  function setProgress(percent) {
    if (finished) return;
    const p = clamp(percent / 100);
    if (p >= 1) return complete();
    render(p);
  }

  // Start over: empty glass, back to the first stage
  function restart() {
    cancelAnimationFrame(raf);
    clearTimeout(closeTimer);
    finished = false; stage = null; lastMsg = ''; lastPct = '';
    overlay.classList.remove('llc-done');
    render(0);
    startTimer();
  }

  function startTimer() {
    if (!(o.duration > 0)) return;
    const start = performance.now();
    const tick = (now) => {
      setProgress(((now - start) / o.duration) * 100);
      if (!finished) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  // Change the language while the loader is showing
  function setLang(lang) {
    o.lang = lang;
    buildMessages();
    lastMsg = '';
    render(current);
  }

  function close() {
    cancelAnimationFrame(raf);
    clearTimeout(closeTimer);
    overlay.classList.add('llc-leaving');
    setTimeout(() => overlay.remove(), 400);
  }

  render(0);
  startTimer();

  if (againBtn) againBtn.addEventListener('click', restart);
  if (o.again && !o.inline) overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  return { setProgress, setLang, restart, complete, close };
}

export default showLithaLoader;

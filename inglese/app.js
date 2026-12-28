import { LEVELS, LESSONS, SOUNDS, TEST, clip, allClips } from './dati.js';
import { best, advice } from './confronto.js';
import * as ear from './orecchio.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ic = {
  play: I('<path d="M4 9v6h4l5 4V5L8 9H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12"/>'),
  slow: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'),
  mic: I('<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>'),
  rec: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>'),
  x: I('<path d="M6 6l12 12M18 6L6 18"/>'), ok: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  map: I('<path d="M6 21V8M6 3v0M18 21v-5"/><circle cx="6" cy="5.5" r="2.5"/><circle cx="18" cy="13.5" r="2.5"/><path d="M18 11V3"/>'),
  ear: I('<path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4"/>'),
  back: I('<path d="M4 12a8 8 0 1 1 2.5 5.8M4 20v-5h5"/>'),
  me: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
};
const wave = '<span class="wave" aria-hidden="true"><b></b><b></b><b></b></span>';

// ---------- dati salvati ----------
const KEY = 'inglese-in-tasca-1';
const blank = () => ({ lv: null, done: {}, srs: {}, sounds: {}, days: [] });
let D = blank();
try { D = { ...D, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* primo avvio o dati non leggibili */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { toast('Qui i progressi non si possono salvare.'); } };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const studied = () => { if (!D.days.includes(today())) D.days.push(today()); save(); };
const streak = () => { let d = today(), n = 0; if (!D.days.includes(d)) d--; while (D.days.includes(d--)) n++; return n; };

const PHRASES = new Map(LESSONS.flatMap(l => l.p.map(p => [p[0], { en: p[0], it: p[1], lv: l.lv }])));
const GAPS = [1, 3, 7, 16, 35, 90];
const schedule = (en, b) => { D.srs[en] = { b, d: today() + GAPS[b] }; };
const rate = (en, knew) => schedule(en, knew ? Math.min((D.srs[en]?.b ?? 0) + 1, GAPS.length - 1) : 0);
const due = () => Object.keys(D.srs).filter(k => PHRASES.has(k) && D.srs[k].d <= today()).sort((a, b) => D.srs[a].d - D.srs[b].d);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

let toastT;
function toast(msg, btn, fn) {
  const t = $('#toast'); clearTimeout(toastT); t.textContent = msg;
  if (btn) { const b = document.createElement('button'); b.textContent = btn; b.onclick = fn; t.append(b); }
  else toastT = setTimeout(() => { t.textContent = ''; }, 5000);
}
function ask(title, text, yes) {
  const d = $('#ask'); $('#askt').textContent = title; $('#askp').textContent = text; $('#asky').textContent = yes; d.returnValue = 'no'; d.showModal();
  return new Promise(r => d.addEventListener('close', () => r(d.returnValue === 'yes'), { once: true }));
}

// ---------- ascolto ----------
const player = new Audio(); player.preservesPitch = true;
let ended = null;
// play() risponde true se l'audio è arrivato in fondo, false se è stato interrotto: in quel caso non va fatto partire altro.
const finish = whole => { const f = ended; ended = null; f?.(whole === true); };
player.onended = () => finish(true);
player.onerror = () => { if (ended) { toast(navigator.onLine ? 'Audio non disponibile.' : 'Senza internet questa voce non c’è ancora. Puoi scaricarle tutte da «Tu».'); finish(true); } };
function playUrl(url, slow) {
  player.pause(); finish();
  return new Promise(r => {
    ended = r; player.src = url; player.defaultPlaybackRate = player.playbackRate = slow ? 0.7 : 1;
    // Se il telefono blocca l'avvio automatico resta il pulsante «Ascolta».
    player.play().catch(e => { if (e.name === 'NotAllowedError' && ended === r) finish(); });
  });
}
const play = (text, { slow = false, voice = 'E' } = {}) => playUrl(clip(voice, text), slow);

// ---------- microfono ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRec = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
let earOn = false; // l'app riconosce da sola quello che registra (orecchio.js)
ear.installed().then(y => { earOn = y && canRec; if (earOn) { ear.warm(); $$('.ctl .mic').forEach(b => { b.hidden = false; }); } });
let srOff = !SR, listening = null, recording = null;
let lastSound = 0, recorded = false; // ultimo momento in cui l'audio o la registrazione erano attivi
player.addEventListener('ended', () => { lastSound = Date.now(); });
function quiet() { if (!player.paused) lastSound = Date.now(); player.pause(); finish(); listening?.abort(); recording?.cancel(); }

// Safari può non mandare mai un risultato definitivo: si tiene l'ultimo testo parziale e, dopo una pausa, si chiude noi.
// I telefoni reggono un solo ascolto alla volta: il nuovo parte quando il precedente si è chiuso davvero (closing).
let closing = null, lastTrace = '';
const safari = 'audioSession' in navigator;
let listens = 0;
function listen(onReady, onText) {
  return new Promise((ok, no) => {
    let r, done = false, texts = null, sound = false, t, closed, began = 0, tries = 0;
    const t0 = Date.now(), trace = [`n${listens + 1}${recorded ? ' dopo-registrazione' : ''}`], note = x => trace.push(`${x}@${((Date.now() - t0) / 1000).toFixed(1)}`);
    const wait = (ms, f) => { clearTimeout(t); t = setTimeout(f, ms); };
    const end = (err, final) => {
      if (done) return; done = true; clearTimeout(t); if (listening === me) listening = null;
      // Dopo un risultato definitivo si chiude da solo: altri comandi possono lasciare Safari bloccato.
      if (r && closing) { if (!final) try { r.abort(); } catch { /* già chiuso */ } setTimeout(closed, 2000); }
      if (texts && err !== 'aborted') ok(texts); else { lastTrace = trace.join(' '); no(err === 'no-speech' && sound ? 'not-understood' : err); }
    };
    const close = () => { try { r?.stop(); } catch { /* già chiuso */ } wait(2000, () => end('no-speech')); };
    const me = { stop: close, abort: () => end('aborted') };
    // Se si interrompe appena partito, senza aver sentito niente, si riprova da soli una volta.
    const broke = err => {
      if (done) return;
      if (!texts && !sound && tries < 2 && Date.now() - began < 2000) wait(300, open); else end(err);
    };
    const open = () => {
      if (done) return;
      if (closing) { closing.then(open); return; }
      const it = r = new SR(); tries++; listens++; began = Date.now();
      const mine = closing = new Promise(f => { closed = () => { if (closing === mine) closing = null; f(); }; }), shut = closed;
      it.lang = 'en-GB'; if (!safari) it.maxAlternatives = 5; it.interimResults = true; it.continuous = false;
      it.onaudiostart = () => note('audio');
      it.onstart = () => { note('start'); if (done) return; onReady(); wait(10000, close); };
      it.onspeechstart = () => { sound = true; note('voce'); };
      it.onresult = e => {
        if (done) return;
        const all = [...e.results], heard = all.length === 1 ? [...all[0]].map(a => a.transcript) : [all.map(x => x[0].transcript).join(' ')];
        if (!heard.some(x => x.trim())) return;
        texts = heard; onText(heard[0]);
        if (all.every(x => x.isFinal)) end(null, true); else wait(1800, close);
      };
      let failed = false;
      it.onerror = e => { note('err:' + e.error); if (e.error === 'aborted' || e.error === 'no-speech') failed = true; else end(e.error); };
      it.onend = () => { note('fine'); shut(); if (r === it) broke(failed || !texts ? 'no-speech' : null); };
      wait(30000, () => end('no-start')); // tempo per rispondere alla richiesta di permesso
      try { it.start(); } catch { shut(); end('service-not-allowed'); }
    };
    listening = me;
    // Se la voce del modello è stata appena fermata, l'iPhone sta ancora chiudendo l'audio e spegnerebbe anche il microfono.
    const pause = 700 - (Date.now() - lastSound);
    if (pause > 0) { note('pausa'); wait(pause, open); } else open();
  });
}
const micErr = {
  'no-speech': 'Non ho sentito nulla. Avvicinati al microfono e riprova.',
  'not-understood': 'Ti ho sentito, ma non ho capito le parole. Riprova, un po’ più lentamente.',
  'no-start': 'Il riconoscimento vocale non è partito. Su iPhone prova ad aprire l’app in Safari, con Siri o la dettatura attive.',
  'audio-capture': 'Non trovo il microfono.',
  NotAllowedError: 'Il microfono non è autorizzato. Puoi permetterlo nelle impostazioni del browser.',
  'not-allowed': 'Il microfono non è autorizzato. Puoi permetterlo nelle impostazioni del browser, oppure ripetere a voce alta e andare avanti.',
  'service-not-allowed': 'Qui il riconoscimento vocale non è disponibile. Su iPhone prova ad aprire l’app in Safari, con Siri o la dettatura attive nelle Impostazioni. Intanto puoi registrarti e confrontarti con il modello.',
  orecchio: 'Non sono riuscito a elaborare la registrazione. Riprova.',
  network: 'Il riconoscimento vocale ha bisogno di internet. Intanto puoi registrarti e confrontarti con il modello.',
};
async function record(onStart = () => {}) {
  let gone = false; recording = { cancel() { gone = true; recording = null; } };
  const mine = recording, s = await navigator.mediaDevices.getUserMedia({ audio: true });
  const off = () => { s.getTracks().forEach(t => t.stop()); lastSound = Date.now(); recorded = true; };
  if (gone) { off(); return null; }
  return new Promise(ok => {
    const m = new MediaRecorder(s), parts = [], t = setTimeout(() => m.state !== 'inactive' && m.stop(), 12000);
    m.ondataavailable = e => parts.push(e.data);
    m.onstop = () => { clearTimeout(t); off(); if (recording === mine) recording = null; ok(gone ? null : new Blob(parts, { type: m.mimeType })); };
    mine.stop = () => m.state !== 'inactive' && m.stop();
    mine.cancel = () => { gone = true; mine.stop(); };
    m.start(); onStart();
  });
}

// Proposta di scaricare il riconoscitore dell'app.
function offerEar(host, done) {
  const box = document.createElement('div'); box.className = 'stack';
  box.innerHTML = '<p>L’app può riconoscere la tua voce <b>da sola</b>, senza passare dal browser: si scarica una volta (circa 60 MB, meglio con il Wi-Fi) e poi funziona anche senza internet.</p><button class="go">Scarica il riconoscitore</button>';
  const b = $('button', box);
  b.onclick = async () => {
    b.disabled = true;
    try { await ear.download(p => { b.textContent = `Scarico… ${p}%`; }); b.textContent = 'Preparo…'; earOn = true; ear.warm(); done(); }
    catch (e) { b.disabled = false; b.textContent = 'Riprova a scaricare'; toast(`Non sono riuscito a scaricarlo (${e.message || e}).`); }
  };
  host.append(box);
}

// Riquadro «ascolta e parla». hidden: la frase resta coperta finché non si parla.
function speakBox(host, text, { hidden = false, mid = false, onHeard = () => {} } = {}) {
  host.innerHTML = `<p class="say ${mid ? 'mid' : ''}" lang="en" ${hidden ? 'hidden' : ''}>${esc(text)}</p>
    <div class="ctl"><button data-a="play" ${hidden ? 'hidden' : ''}>${ic.play}Ascolta</button><button data-a="slow" ${hidden ? 'hidden' : ''}>${ic.slow}Più lento</button>
    <button class="mic" data-a="mic"></button><button class="wide" data-a="rec">${ic.rec}<span>Registrati e riascoltati</span></button></div>
    <div class="fb" aria-live="polite"></div>`;
  const say = $('.say', host), mic = $('.mic', host), rec = $('[data-a=rec]', host), fb = $('.fb', host);
  const setMic = (on, say = 'Ti ascolto…') => { mic.classList.toggle('on', on); mic.innerHTML = on ? `${wave}${say}` : `${ic.mic}Tocca e parla`; };
  const sync = () => { mic.hidden = srOff && !earOn; rec.hidden = !canRec || hidden; rec.classList.toggle('mic', srOff && !earOn); };
  const show = () => { hidden = false; say.hidden = false; $$('[data-a=play],[data-a=slow]', host).forEach(b => { b.hidden = false; }); sync(); };
  setMic(false); sync();
  $('[data-a=play]', host).onclick = () => { quiet(); play(text); };
  $('[data-a=slow]', host).onclick = () => { quiet(); play(text, { slow: true }); };
  const own = async () => {
    const b = await record(() => setMic(true, 'Parla, poi tocca qui'));
    if (!b) throw 'aborted';
    mic.disabled = true; mic.textContent = 'Un attimo…';
    try { const t = await ear.transcribe(b); if (!t) throw 'no-speech'; mine = b; return [t]; } catch (e) { if (typeof e === 'string') throw e; lastTrace = e.message; throw 'orecchio'; } finally { mic.disabled = false; }
  };
  let mine = null;
  mic.onclick = async () => {
    if (listening) { listening.stop(); return; }
    if (recording) { recording.stop?.(); return; }
    quiet(); setMic(true); mic.textContent = 'Un attimo…'; fb.textContent = ''; mine = null; lastTrace = '';
    try {
      const r = best(text, earOn ? await own() : await listen(() => setMic(true), t => { fb.innerHTML = `<p class="soft" lang="en">${esc(t)}…</p>`; }));
      if (!host.isConnected) return;
      show();
      say.innerHTML = r.words.map(w => `<span class="${w.ok ? 'y' : 'n'}">${esc(w.w)}</span>`).join(' ');
      const miss = r.words.filter(w => !w.ok).map(w => w.w.replace(/[.,?!]+$/, '')), tip = miss.map(w => [w, advice(w)]).find(x => x[1]);
      fb.innerHTML = r.score === 1 ? '<h3>Si è capito tutto. Ottimo!</h3>'
        : `<h3>${r.score >= .7 ? 'Quasi: riprova la parte in rosso.' : 'Riascolta e riprova, senza fretta.'}</h3><p class="soft">Ho sentito: <span lang="en">«${esc(r.heard)}»</span></p>`
        + (tip ? `<p>In <b lang="en">${esc(tip[0])}</b>: ${esc(tip[1][0])}.</p>` : '');
      if (r.score < 1 && !/\s/.test(text.trim())) fb.insertAdjacentHTML('beforeend', '<p class="soft">Una parola da sola è difficile da riconoscere anche per il telefono: fidati soprattutto del confronto con il modello.</p>');
      if (mine) { const b = document.createElement('button'); b.className = 'plain'; b.textContent = 'Riascolta la tua voce'; const blob = mine; b.onclick = async () => { quiet(); const u = URL.createObjectURL(blob); await playUrl(u); URL.revokeObjectURL(u); }; fb.append(b); }
      onHeard(r);
    } catch (x) {
      const e = typeof x === 'string' ? x : x?.name || 'errore'; if (earOn) recording = null;
      if (e === 'aborted' || !host.isConnected) { if (!host.isConnected) return; }
      else {
        if (['service-not-allowed', 'not-allowed', 'network', 'language-not-supported'].includes(e)) srOff = e !== 'network' || !navigator.onLine;
        fb.innerHTML = `<p>${esc(micErr[e] || 'Il riconoscimento vocale non ha risposto. Riprova.')}</p><p class="small soft">Codice: ${esc(e)} ${esc(lastTrace)}</p>`;
        if (!earOn && canRec && 'caches' in window) offerEar(fb, () => { fb.innerHTML = '<p>Pronto. Ora tocca e parla.</p>'; sync(); });
      }
      sync();
    }
    setMic(false);
  };
  rec.onclick = async () => {
    const label = $('span', rec);
    if (recording?.stop) { recording.stop(); return; }
    quiet(); fb.textContent = ''; label.textContent = 'Sto registrando: tocca per finire';
    try {
      const b = await record();
      label.textContent = 'Registrati e riascoltati';
      if (b && host.isConnected) {
        const url = URL.createObjectURL(b);
        fb.textContent = 'Prima il modello, poi tu. Senti la differenza?';
        if (await play(text) && host.isConnected) await playUrl(url);
        URL.revokeObjectURL(url);
      }
    } catch { recording = null; label.textContent = 'Registrati e riascoltati'; fb.textContent = micErr['not-allowed']; }
  };
  return { show };
}

// ---------- motore delle lezioni ----------
function run({ lv = D.lv || 'A1', steps, exit, total }) {
  document.body.dataset.lv = lv;
  $('#app').innerHTML = `<div class="run"><div class="top"><button aria-label="Esci">${ic.x}</button><div class="bar" role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"><i></i></div></div><div class="step"></div><div class="foot"></div></div>`;
  $('.top button').onclick = () => go(exit);
  let n = -1;
  const next = () => {
    if (++n >= steps.length) return go(exit);
    quiet();
    const pc = Math.round(100 * n / (total || steps.length - 1 || 1)), bar = $('.bar'), host = document.createElement('div');
    bar.setAttribute('aria-valuenow', pc); bar.firstChild.style.width = pc + '%';
    host.className = 'step'; $('.step').replaceWith(host);
    const foot = $('.foot'); foot.replaceChildren();
    const api = {
      next, steps,
      button(label, fn = next, cls = 'go', off = false) { const b = document.createElement('button'); b.textContent = label; b.className = cls; b.disabled = off; b.onclick = fn; foot.append(b); return b; },
      clear() { foot.replaceChildren(); },
    };
    steps[n](host, api); scrollTo(0, 0);
    const h = $('h1,h2', host); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };
  next();
}

const sNote = l => (h, a) => {
  h.innerHTML = `<p class="kind">${l.lv}</p><h1>${esc(l.t)}</h1><p>${esc(l.note)}</p>
    <div class="tip"><h3>In questa lezione</h3><p class="soft">${l.p.length} frasi da ascoltare e ripetere, ${l.x.length} esercizi, poi una conversazione. Circa dieci minuti.</p></div>`;
  a.button('Cominciamo');
};
const sPhrase = ([en, it, tip]) => (h, a) => {
  h.innerHTML = `<h2 class="kind">Ascolta e ripeti</h2><div class="stack"></div><p>${esc(it)}</p><p class="tip">${esc(tip)}</p>`;
  const box = $('.stack', h); speakBox(box, en); $('.say', box).after(h.children[2]);
  a.button('Avanti', a.next, ''); play(en);
};
const sQuiz = (x, onAnswer, silent) => (h, a) => {
  h.innerHTML = `<h2>${esc(x.q)}</h2>${x.l ? `<div class="ctl"><button>${ic.play}Riascolta</button><button>${ic.slow}Più lento</button></div>` : ''}<div class="opts"></div><div class="fb" aria-live="polite"></div>`;
  if (x.l) { const [p, s] = $$('.ctl button', h); p.onclick = () => play(x.l); s.onclick = () => play(x.l, { slow: true }); play(x.l); }
  const opts = $('.opts', h), on = silent ? null : a.button('Avanti', undefined, 'go', true);
  const pick = (o, b) => {
    const right = o === x.o[0]; onAnswer?.(right, a);
    if (silent) return a.next();
    $$('button', opts).forEach(k => { k.disabled = true; if (k.dataset.o === x.o[0]) k.className = 'y'; }); if (!right) b.className = 'n';
    $('.fb', h).innerHTML = `<h3>${right ? 'Giusto!' : 'Non proprio.'}</h3><p>${esc(x.why)}</p>${x.l && !right ? `<p class="soft">La frase era: <span lang="en">«${esc(x.l)}»</span></p>` : ''}`;
    on.disabled = false; on.focus({ preventScroll: true }); $('.fb', h).scrollIntoView({ block: 'nearest' });
  };
  for (const o of mix(x.o)) { const b = document.createElement('button'); b.textContent = b.dataset.o = o; b.onclick = () => pick(o, b); opts.append(b); }
  if (silent) a.button('Non lo so', () => pick(null), '');
};
const sRecall = (p, onRate) => (h, a) => {
  h.innerHTML = `<h2 class="kind">Dillo in inglese, senza guardare</h2><p class="say mid">${esc(p.it)}</p><div class="stack"></div>`;
  let open = false;
  const vote = good => {
    open = true; a.clear();
    const f = k => () => { rate(p.en, k); save(); onRate?.(k); a.next(); };
    a.button('Da rivedere', f(false), good === false ? 'go' : ''); a.button('La sapevo', f(true), good === false ? '' : 'go');
  };
  const box = speakBox($('.stack', h), p.en, { hidden: true, mid: true, onHeard: r => { if (!open) vote(r.score >= .8); } });
  a.button('Mostra la risposta', () => { quiet(); box.show(); play(p.en); vote(); });
};
const sTalk = d => (h, a) => {
  h.innerHTML = `<h2 class="kind">Conversazione</h2><p>${esc(d.s)}</p><ol class="talk"></ol><div class="now"></div>`;
  const list = $('.talk', h), now = $('.now', h); let i = 0;
  const bubble = ([w, en, it]) => {
    const li = document.createElement('li'); if (w === 'B') li.className = 'me';
    li.innerHTML = `<p lang="en">${esc(en)}</p><p class="small soft">${esc(it)}</p>${w === 'A' ? `<button class="plain">${ic.play}Riascolta</button>` : ''}`; list.append(li);
    const b = $('button', li); if (b) b.onclick = () => { if (!now.hidden) { quiet(); play(en, { voice: 'G' }); } };
  };
  const turn = async () => {
    a.clear(); now.replaceChildren(); now.hidden = true;
    const line = d.l[i];
    if (!line) { a.button('Fine della conversazione'); return; }
    if (line[0] === 'A') {
      bubble(line); list.lastChild.scrollIntoView({ block: 'center' });
      const skip = a.button('Avanti', () => { quiet(); }); i++;
      await play(line[1], { voice: 'G' });
      if (h.isConnected && skip.isConnected) turn();
      return;
    }
    now.hidden = false; now.innerHTML = `<p class="kind">Tocca a te</p><div class="stack"></div><p class="soft">${esc(line[2])}</p>`;
    speakBox($('.stack', now), line[1], { mid: true }); $('.say', now).after(now.lastChild);
    a.button('Avanti', () => { quiet(); bubble(line); i++; turn(); }, '');
    now.scrollIntoView({ block: 'end' });
  };
  now.hidden = true; a.button('Inizia', turn);
};

function startLesson(l) {
  if (!l) return go('percorso');
  caches?.open('inglese-voci').then(c => [...l.p.map(p => clip('E', p[0])), ...l.d.l.map(([w, t]) => clip(w === 'A' ? 'G' : 'E', t))].forEach(async u => { if (!await c.match(u)) c.add(u).catch(() => {}); })).catch(() => {});
  const st = { right: 0, recall: mix(l.p).slice(0, 3).map(p => p[0]) };
  const count = r => { if (r) st.right++; };
  const recall = st.recall.map(en => sRecall(PHRASES.get(en)));
  run({ lv: l.lv, exit: 'percorso', steps: [sNote(l), ...l.p.map(sPhrase), ...l.x.map(x => sQuiz(x, count)), ...recall, sTalk(l.d), (h, a) => {
    l.p.forEach(p => { if (!D.srs[p[0]]) schedule(p[0], 0); });
    D.done[l.id] = today(); studied();
    const nx = LESSONS[LESSONS.indexOf(l) + 1];
    h.innerHTML = `<p class="kind">Lezione completata</p><h1>Well done!</h1><p>${st.right === l.x.length ? 'Tutti gli esercizi giusti al primo colpo.' : `${st.right} esercizi giusti su ${l.x.length}.`} Le frasi di oggi tornano domani nel ripasso: è così che restano in testa.</p>
      <div class="tip"><h3>Un compito facile</h3><p>Prima di dormire ridì a voce alta: <b lang="en">${esc(l.p[0][0])}</b></p></div>`;
    a.button('Torna al percorso', a.next, nx ? '' : 'go'); if (nx) a.button('Prossima lezione', () => go('lezione/' + nx.id));
  }] });
}

function startSound(s) {
  if (!s) return go('suoni');
  const st = { right: 0 }, count = r => { if (r) st.right++; };
  const drill = s.pairs ? mix([...s.pairs, ...s.pairs]).slice(0, 6).map(pair => (h, a) => {
    const said = pair[Math.random() * 2 | 0];
    h.innerHTML = `<h2>Quale parola senti?</h2><div class="ctl"><button class="wide">${ic.play}Riascolta</button></div><div class="pair">${pair.map(w => `<button lang="en">${w}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
    $('.ctl button', h).onclick = () => play(said); play(said);
    const on = a.button('Avanti', undefined, 'go', true);
    $$('.pair button', h).forEach(b => {
      b.onclick = async () => {
        const w = b.textContent;
        if (on.disabled) {
          count(w === said); on.disabled = false;
          $$('.pair button', h).forEach(k => { if (k.textContent === said) k.className = 'y'; else if (k === b) k.className = 'n'; });
          $('.fb', h).innerHTML = `<h3>${w === said ? 'Giusto!' : `Era «${said}».`}</h3><p class="soft">Tocca le due parole per sentire la differenza.</p>`;
          if (w !== said && await play(w) && h.isConnected) play(said);
        } else play(w);
      };
    });
  }) : s.x.map(x => sQuiz(x, count));
  const say = ([en, it]) => (h, a) => {
    h.innerHTML = `<h2 class="kind">Ora dillo tu</h2><div class="stack"></div><p>${esc(it)}</p>`;
    speakBox($('.stack', h), en); a.button('Avanti', a.next, ''); play(en);
  };
  run({ exit: 'suoni', steps: [(h, a) => {
    h.innerHTML = `<p class="kind">Suono ${esc(s.ipa)}</p><h1 lang="en">${esc(s.t)}</h1><p>${esc(s.how)}</p><p class="tip"><b>Errore tipico.</b> ${esc(s.err)}</p>
      <h3>Tocca e ascolta</h3><div class="words">${s.w.map(([en, it]) => `<button data-w="${esc(en)}"><b lang="en">${esc(en)}</b><span>${esc(it)}</span></button>`).join('')}</div>`;
    $$('[data-w]', h).forEach(b => { b.onclick = () => play(b.dataset.w); }); a.button('Allena l’orecchio');
  }, ...drill, ...s.w.slice(0, 3).map(say), say(s.s), (h, a) => {
    D.sounds[s.id] = Math.max(D.sounds[s.id] || 0, Math.round(100 * st.right / drill.length)); studied();
    h.innerHTML = `<p class="kind">Allenamento finito</p><h1>${st.right} su ${drill.length} a orecchio</h1><p>${st.right === drill.length ? 'Orecchio perfetto. Adesso cerca questo suono nelle frasi delle lezioni.' : 'Normale: l’orecchio si abitua con qualche giorno di pratica. Se non senti la differenza è difficile dirla, quindi torna qui domani.'}</p>`;
    a.button('Rifai', () => startSound(s), ''); a.button('Altri suoni');
  }] });
}

function startReview() {
  const st = { knew: 0, keys: due().slice(0, 15) }, list = st.keys.map(k => PHRASES.get(k));
  if (!list.length) return go('ripasso');
  run({ exit: 'ripasso', steps: [...list.map(p => sRecall(p, k => { if (k) st.knew++; studied(); })), (h, a) => {
    h.innerHTML = `<p class="kind">Ripasso finito</p><h1>${plural(st.knew, 'frase ricordata', 'frasi ricordate')} su ${list.length}</h1><p>Quelle che sapevi torneranno tra qualche giorno, le altre già domani.</p>`;
    a.button('Fatto');
  }] });
}

function startTest() {
  let lv = 0, right = 0;
  const batch = i => TEST[LEVELS[i].id].map((x, k) => sQuiz(x, (r, a) => {
    if (r) right++;
    if (k < 3) return;
    const pass = right >= 3; right = 0;
    if (pass && i < LEVELS.length - 1) { lv = i + 1; a.steps.push(...batch(i + 1)); } else a.steps.push(result);
  }, true));
  const result = (h, a) => {
    const L = LEVELS[lv]; D.lv = L.id; save(); document.body.dataset.lv = L.id; $('.bar i').style.width = '100%';
    h.innerHTML = `<p class="kind">Il tuo punto di partenza</p><h1>${L.id}, ${esc(L.name)}</h1><p>In questo livello impari a: ${esc(L.can.toLowerCase())}</p>
      <p>È un'indicazione rapida, non una certificazione: misura grammatica e ascolto, non come parli. Se le lezioni ti sembrano troppo facili o difficili, cambia livello quando vuoi.</p>`;
    a.button('Vai alle lezioni', () => go('percorso'));
  };
  run({ lv: 'A2', exit: D.lv ? 'tu' : '', total: 20, steps: [(h, a) => {
    h.innerHTML = `<h1>Troviamo il tuo livello</h1><p>Da quattro a venti domande, sempre più difficili. Il test si ferma quando ha capito dove sei, di solito in meno di cinque minuti.</p><p>Se una risposta non la sai, non tirare a indovinare: tocca «Non lo so». Alcune domande si ascoltano.</p>`;
    a.button('Comincia');
  }, ...batch(0)] });
}

// ---------- schermate ----------
const TABS = [['percorso', 'Percorso', ic.map], ['suoni', 'Suoni', ic.ear], ['ripasso', 'Ripasso', ic.back], ['tu', 'Tu', ic.me]];
function page(tab, html) {
  document.body.dataset.lv = D.lv; const n = due().length;
  $('#app').innerHTML = `<main>${html}</main><nav aria-label="Sezioni">${TABS.map(([id, t, i]) => `<button data-go="${id}" ${id === tab ? 'aria-current="page"' : ''}>${i}${t}${id === 'ripasso' && n ? `<i aria-label="${n} da ripassare">${n}</i>` : ''}</button>`).join('')}</nav>`;
  scrollTo(0, 0);
}
const levelButtons = on => `<div class="lvs" role="group" aria-label="Livello">${LEVELS.map(l => `<button data-lv="${l.id}" data-set="${l.id}" aria-pressed="${l.id === on}" aria-label="${l.id}, ${l.name}">${l.id}</button>`).join('')}</div>`;
const setLevel = () => $$('[data-set]').forEach(b => { b.onclick = () => { D.lv = b.dataset.set; save(); route(); $(`[data-set=${D.lv}]`)?.focus(); }; });

const views = {
  benvenuto() {
    document.body.dataset.lv = 'A2';
    $('#app').innerHTML = `<main class="stack"><h1>L'inglese si impara parlando</h1><p>Ascolti una voce inglese, ripeti, e il telefono ti dice quali parole si capiscono. Con le spiegazioni pensate per chi parla italiano.</p>
      <button class="go" data-go="test">Trova il mio livello</button><section><h2>Oppure scegli tu da dove partire</h2>${levelButtons(null)}
      <ul class="stack small">${LEVELS.map(l => `<li><b>${l.id}, ${l.name}.</b> <span class="soft">${l.can}</span></li>`).join('')}</ul></section></main>`;
    setLevel();
  },
  percorso() {
    const L = LEVELS.find(l => l.id === D.lv), list = LESSONS.filter(l => l.lv === D.lv), nx = list.find(l => !D.done[l.id]), n = streak();
    page('percorso', `<h1>Inglese in tasca</h1><p class="soft">${n ? `${plural(n, 'giorno', 'giorni')} di fila. Continua così.` : 'Bastano dieci minuti al giorno.'}</p>${levelButtons(D.lv)}
      <h2>${L.id}, ${L.name}</h2><p class="soft">${L.can}</p>
      <ol class="tube">${list.map(l => `<li class="${D.done[l.id] ? 'done' : ''} ${l === nx ? 'next' : ''}"><button data-go="lezione/${l.id}"><span class="stop">${D.done[l.id] ? ic.ok : ''}</span><span><h3>${esc(l.t)}</h3><span class="soft small" lang="en">${esc(l.p[0][0])}</span></span></button></li>`).join('')}</ol>
      ${nx ? '' : '<p>Hai finito questa linea. Passa al livello successivo, oppure rifai una lezione cercando di non guardare il testo.</p>'}`);
    setLevel();
  },
  suoni() {
    page('suoni', `<h1>I suoni difficili</h1><p class="soft">Quelli che in italiano non esistono. Prima l'orecchio, poi la bocca: cinque minuti l'uno.</p>
      <div class="grid">${SOUNDS.map(s => `<button data-go="suono/${s.id}"><span class="sym">${esc(s.sym.replace('|', ', '))}</span><span lang="en">${esc(s.t)}</span>${s.id in D.sounds ? `<span class="best">Orecchio ${D.sounds[s.id]}%</span>` : ''}</button>`).join('')}</div>`);
  },
  ripasso() {
    const n = due().length, all = Object.keys(D.srs).filter(k => PHRASES.has(k)), nextD = all.length ? Math.min(...all.map(k => D.srs[k].d)) - today() : 0;
    page('ripasso', `<div class="stack"><h1>${n ? `${plural(n, 'frase', 'frasi')} da ripassare` : all.length ? 'Per oggi hai finito' : 'Il ripasso arriva dopo la prima lezione'}</h1>
      <p>${n ? 'Leggi in italiano, dillo in inglese ad alta voce, poi controlla.' : all.length ? `Il prossimo ripasso è ${nextD === 1 ? 'domani' : `tra ${nextD} giorni`}. Le frasi tornano a distanze sempre più lunghe, poco prima che tu le dimentichi.` : 'Ogni frase che impari torna qui il giorno dopo, poi dopo tre, sette, sedici giorni.'}</p>
      <button class="go" data-go="${n ? 'ripassa' : 'percorso'}">${n ? 'Comincia' : 'Vai alle lezioni'}</button></div>`);
  },
  tu() {
    page('tu', `<h1>Tu</h1><section style="margin-top:20px"><ul class="rows"><li>Giorni di fila<b>${streak()}</b></li><li>Giorni di studio<b>${D.days.length}</b></li><li>Lezioni completate<b>${Object.keys(D.done).length} su ${LESSONS.length}</b></li><li>Frasi nel ripasso<b>${Object.keys(D.srs).length}</b></li></ul></section>
      <section><h2>Livello</h2>${levelButtons(D.lv)}<button data-go="test">Rifai il test</button></section>
      <section class="stack"><h2>Senza internet</h2><p class="soft" id="vst">Le voci si salvano quando le ascolti.</p><button id="vdl" style="justify-self:start">Scarica tutte le voci</button></section>
      <section class="stack" id="ear"><h2>Riconoscimento della voce</h2></section>
      <section class="stack"><h2>Microfono e dati</h2><p class="soft">I progressi restano solo su questo telefono. Se hai scaricato il riconoscitore dell'app, la tua voce non lascia mai il telefono. Altrimenti «Tocca e parla» usa il browser, che di solito invia l'audio ai server di chi lo produce (Google o Apple). Le registrazioni di «Registrati e riascoltati» non lasciano il telefono e non vengono conservate.</p>
      <p class="soft">Il riconoscimento dice se la frase si capisce, non dà un voto all'accento.</p><p>Il microfono non ti sente? <a href="prova.html">Fai la prova del microfono</a></p><button id="wipe" class="danger" style="justify-self:start">Cancella i progressi</button></section>
      <section><p class="soft small">Voci sintetiche: modello Kokoro 82M (licenza Apache 2.0). Riconoscimento: Moonshine tiny e ONNX Runtime (licenza MIT). Carattere Figtree, licenza SIL Open Font License 1.1. Versione <span id="ver">non salvata</span>.</p></section>`);
    setLevel(); voices(); if (canRec && 'caches' in window) earBox();
    globalThis.caches?.keys().then(k => { const v = k.filter(x => /^inglese-[0-9a-f]{6}$/.test(x)).pop(); if (v && $('#ver')) $('#ver').textContent = v.slice(8); });
    $('#wipe').onclick = async () => { if (await ask('Cancellare i progressi?', 'Lezioni, ripasso e livello ripartono da zero. Non si può annullare.', 'Cancella')) { D = blank(); save(); go(''); } };
  },
};

async function earBox() {
  const box = $('#ear'), on = await ear.installed(); if (!box?.isConnected) return;
  box.replaceChildren($('h2', box));
  if (!on) { offerEar(box, earBox); return; }
  box.insertAdjacentHTML('beforeend', '<p class="soft">L’app riconosce la voce da sola, anche senza internet: tocchi, parli, tocchi di nuovo.</p><button class="danger" style="justify-self:start">Togli il riconoscitore (60 MB)</button>');
  $('button', box).onclick = async () => { await ear.remove(); earOn = false; earBox(); };
}

let loading = false;
async function voices() {
  const all = [...allClips().keys()], st = $('#vst'), b = $('#vdl');
  if (!('caches' in window)) { b.hidden = true; return; }
  const c = await caches.open('inglese-voci'), key = u => new URL(u, location.href).href;
  const missing = async () => { const have = new Set((await c.keys()).map(r => r.url)); return all.filter(u => !have.has(key(u))); };
  const paint = n => { const s = $('#vst'); if (!s) return; s.textContent = n ? `Voci sul telefono: ${all.length - n} di ${all.length}.` : 'Tutte le voci sono sul telefono: puoi studiare anche senza internet.'; $('#vdl').hidden = !n; $('#vdl').disabled = loading; };
  paint((await missing()).length); if (!st.isConnected) return;
  b.onclick = async () => {
    const todo = await missing(); let left = todo.length, bad = 0; loading = true; paint(left);
    await Promise.all(Array.from({ length: 6 }, async () => { for (let u; (u = todo.pop());) { try { await c.add(u); left--; } catch { bad++; } paint(left); } }));
    loading = false; paint(left); if (bad) toast('Alcune voci non si sono scaricate. Riprova con internet attivo.');
  };
}

// ---------- navigazione ----------
function go(to) { if (location.hash.slice(1) === to) route(); else location.hash = to; }
function route() {
  quiet(); const [v, id] = location.hash.slice(1).split('/');
  if (v === 'test') return startTest();
  if (!D.lv) return views.benvenuto();
  if (v === 'lezione') return startLesson(LESSONS.find(l => l.id === id));
  if (v === 'suono') return startSound(SOUNDS.find(s => s.id === id));
  if (v === 'ripassa') return startReview();
  (Object.hasOwn(views, v) && v !== 'benvenuto' ? views[v] : views.percorso)();
}
addEventListener('hashchange', route);
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const had = !!navigator.serviceWorker.controller?.scriptURL.includes('/inglese/');
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('C’è una versione nuova.', 'Aggiorna', () => location.reload()); });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

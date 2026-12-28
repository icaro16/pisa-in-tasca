// Riconoscimento della voce sul telefono, senza Safari e senza server: Moonshine tiny (inglese) con onnxruntime-web.
// Lo stesso file fa da modulo per l'app e, dentro il Worker, da motore.
export const EAR = 'inglese-orecchio', DIR = 'orecchio/';
export const FILES = { 'ort.mjs': 77000, 'ort.wasm': 14849000, 'tokens.txt': 549000, 'encoder_model.ort': 13282000, 'decoder_model_merged.ort': 30412000 };
const url = f => new URL(DIR + f, import.meta.url).href;

if (typeof document === 'undefined') {
  let ready;
  const bytes = async f => { const c = await caches.open(EAR), r = await c.match(url(f)) || await fetch(url(f)); if (!r.ok) throw Error(f); return new Uint8Array(await r.arrayBuffer()); };
  const load = async () => {
    const ort = await import(url('ort.mjs'));
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = (await bytes('ort.wasm')).buffer; ort.env.logLevel = 'error';
    const opt = { executionProviders: ['wasm'] };
    const enc = await ort.InferenceSession.create(await bytes('encoder_model.ort'), opt), dec = await ort.InferenceSession.create(await bytes('decoder_model_merged.ort'), opt);
    const vocab = new TextDecoder().decode(await bytes('tokens.txt')).split('\n').map(l => l.split(/\s/)[0]);
    return { ort, enc, dec, vocab };
  };
  const hear = async pcm => {
    const { ort, enc, dec, vocab } = await (ready ||= load()), big = (a, dims) => new ort.Tensor('int64', BigInt64Array.from(a, BigInt), dims);
    const h = (await enc.run({ input_values: new ort.Tensor('float32', pcm, [1, pcm.length]), attention_mask: big(new Array(pcm.length).fill(1), [1, pcm.length]) })).last_hidden_state;
    const T = h.dims[1], mask = big(new Array(T).fill(1), [1, T]), out = []; let past = {}, id = 1;
    for (const n of dec.inputNames) if (n.startsWith('past')) past[n] = new ort.Tensor('float32', new Float32Array(0), [1, 8, 0, 36]);
    for (let i = 0, max = Math.ceil(pcm.length / 16000 * 7) + 4; i < max; i++) {
      const o = await dec.run({ encoder_attention_mask: mask, input_ids: big([id], [1, 1]), encoder_hidden_states: h, use_cache_branch: new ort.Tensor('bool', [i > 0], [1]), ...past });
      const l = o.logits.data; id = 0; for (let k = 1; k < l.length; k++) if (l[k] > l[id]) id = k;
      if (id === 2) break; out.push(id);
      // Le chiavi dell'encoder si calcolano al primo passo e poi restano quelle.
      for (const n in past) if (i === 0 || n.includes('.decoder.')) past[n] = o[n.replace('past_key_values', 'present')];
    }
    const s = out.map(t => atob(vocab[t] || '')).join('');
    return new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0))).replace(/▁/g, ' ').replace(/<<?[^>]*>>?/g, '').trim();
  };
  onmessage = async ({ data: { id, pcm } }) => {
    try { if (pcm) postMessage({ id, text: await hear(pcm) }); else { await (ready ||= load()); postMessage({ id }); } }
    catch (e) { ready = null; postMessage({ id, error: String(e?.message || e) }); }
  };
}

// ---------- lato app ----------
let worker, seq = 0; const calls = new Map();
function ask(pcm) {
  if (!worker) {
    worker = new Worker(import.meta.url, { type: 'module' });
    const fail = e => { for (const c of calls.values()) c.no(Error(e.message || 'worker')); calls.clear(); worker.terminate(); worker = null; };
    worker.onmessage = ({ data }) => { const c = calls.get(data.id); calls.delete(data.id); if (data.error) c?.no(Error(data.error)); else c?.ok(data.text); };
    worker.onerror = fail;
  }
  return new Promise((ok, no) => { const id = ++seq; calls.set(id, { ok, no }); worker.postMessage({ id, pcm }, pcm ? [pcm.buffer] : []); });
}
export const warm = () => ask().catch(() => {});

export async function installed() {
  try { const c = await caches.open(EAR); return (await Promise.all(Object.keys(FILES).map(f => c.match(url(f))))).every(Boolean); } catch { return false; }
}
export async function download(onProgress) {
  const c = await caches.open(EAR), total = Object.values(FILES).reduce((a, b) => a + b); let got = 0;
  for (const [f, size] of Object.entries(FILES)) {
    if (!await c.match(url(f))) {
      const r = await fetch(url(f)); if (!r.ok) throw Error(`${f} ${r.status}`);
      const parts = [], rd = r.body.getReader(); let n = 0;
      for (let x; !(x = await rd.read()).done;) { parts.push(x.value); n += x.value.length; onProgress(Math.min(99, Math.round(100 * (got + n) / total))); }
      await c.put(url(f), new Response(new Blob(parts), { headers: { 'Content-Type': f.endsWith('.mjs') ? 'text/javascript' : 'application/octet-stream' } }));
    }
    got += size;
  }
  navigator.storage?.persist?.().catch?.(() => {});
}
export const remove = async () => { worker?.terminate(); worker = null; await caches.delete(EAR); };

// Dalla registrazione al testo. '' se non c'è voce.
export async function transcribe(blob) {
  const a = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await blob.arrayBuffer()), x = a.getChannelData(0), W = 320;
  const vol = []; for (let i = 0; i + W <= x.length; i += W) { let e = 0; for (let k = i; k < i + W; k++) e += x[k] * x[k]; vol.push(Math.sqrt(e / W)); }
  const top = Math.max(0, ...vol); if (top < 0.004) return '';
  // Solo la parte parlata, con un po' di silenzio attorno, a volume normale.
  const loud = v => v > top * 0.06, s = Math.max(0, (vol.findIndex(loud) - 10) * W), e = Math.min(x.length, (vol.findLastIndex(loud) + 15) * W);
  const gain = Math.min(20, 0.12 / top), pcm = new Float32Array(4800 + e - s + 6400);
  for (let i = s; i < e; i++) pcm[4800 + i - s] = Math.max(-1, Math.min(1, x[i] * gain));
  return ask(pcm);
}

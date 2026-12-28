// Confronta la frase da dire con quella capita dal riconoscimento vocale.
const N = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const T = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const num = n => n < 20 ? N[n] : n < 100 ? T[n / 10 | 0] + (n % 10 ? ' ' + N[n % 10] : '') : String(n);
// Grafie diverse e parole dal suono identico: per l'orecchio sono la stessa cosa.
const SAME = {
  gonna: 'going to', wanna: 'want to', gotta: 'got to', cannot: 'can not', ok: 'okay', alright: 'all right',
  right: 'write', no: 'know', two: 'to', too: 'to', there: 'their', for: 'four', hear: 'here', knot: 'not', whole: 'hole',
  bye: 'by', buy: 'by', meat: 'meet', peace: 'piece', missus: 'mrs', our: 'hour', wait: 'weight', son: 'sun', bored: 'board',
  apologize: 'apologise', realize: 'realise', realized: 'realised', practice: 'practise', travelling: 'traveling',
  '3rd': 'third', '13th': 'thirteenth', theater: 'theatre', goodbye: 'good by', oclock: 'oclock',
};
const same = w => Object.hasOwn(SAME, w) ? SAME[w] : w;

export function tokens(s) {
  return s.toLowerCase().replace(/[’‘`]/g, "'").replace(/o'clock/g, 'oclock')
    .replace(/\b(\d{1,2})[:.](\d\d)\b/g, (_, h, m) => num(+h) + (+m ? ' ' + num(+m) : ' oclock'))
    .replace(/\b\d{1,2}\b/g, d => num(+d))
    .replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/'d\b/g, ' would').replace(/\blet's\b/g, 'let us').replace(/'s\b/g, ' is')
    .replace(/[^a-z0-9 ]+/g, ' ').trim().split(/\s+/).filter(Boolean)
    .flatMap(w => same(w).split(' '));
}

// Per ogni parola visibile della frase dice se è stata capita. score va da 0 a 1.
export function compare(target, heard) {
  const words = target.split(/\s+/), a = [], owner = [];
  words.forEach((w, i) => tokens(w).forEach(t => { a.push(t); owner.push(i); }));
  const b = tokens(heard), hit = a.map(() => false);
  if (a.join('') === b.join('')) hit.fill(true);
  else {
    const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    for (let i = 0, j = 0; i < a.length && j < b.length;)
      if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const ok = words.map((_, i) => owner.every((o, k) => o !== i || hit[k]));
  return { words: words.map((w, i) => ({ w, ok: ok[i] })), score: hit.filter(Boolean).length / (a.length || 1) };
}

export function best(target, alternatives) {
  return alternatives.map(h => ({ heard: h, ...compare(target, h) })).sort((x, y) => y.score - x.score)[0];
}

// Consiglio legato alla parola non capita: [testo, id del suono da allenare].
export function advice(word) {
  const w = word.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z']/g, '');
  const voiced = /^(this|that|that's|the|they|them|then|there|there's|these|those|than|with|mother|father|brother|weather|together|another|other|either|though)$/;
  if (voiced.test(w)) return ['lingua tra i denti e voce accesa', 'dh'];
  if (/th/.test(w)) return ['lingua tra i denti, e soffia', 'th'];
  if (/^h/.test(w) && !/^(hour|hours|honest|honestly|honour|heir)$/.test(w)) return ['soffia bene la «h» iniziale', 'h'];
  if (/^(worked|watched|stayed|cooked|wanted|lived|ordered|turned|slipped|cleaned|waited|happened|stopped|asked|needed|played|finished|started|convinced|tried)$/.test(w)) return ['attenzione alla fine «-ed»', 'ed'];
  if (/^(know|write|listen|walk|talk|island|climb|receipt|could|would|should|friend|straight|right|nights|lights|cough|weigh)$/.test(w)) return ['c’è una lettera muta', 'mute'];
  if (/ing$/.test(w)) return ['chiudi nel naso, senza far sentire la «g»', 'ng'];
  if (/^w(?!r|ho)/.test(w)) return ['arrotonda le labbra: non è una «v»', 'w'];
  if (/ee|ea(?!d|r|th|k)/.test(w) && !/^(been|idea|really|great)$/.test(w)) return ['allunga la «i»', 'i'];
  if (/^s[mnl]/.test(w)) return ['«s» sorda, come in «sole»', 's'];
  return null;
}

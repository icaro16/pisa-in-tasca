// Contenuti del corso. Inglese britannico, spiegazioni in italiano.
// Frase: [inglese, italiano, consiglio]. Domanda: la prima opzione è sempre quella giusta (l'app le mescola).
// l: testo da ascoltare. Dialogo: 'A' è l'app, 'B' è chi studia.
// Dopo ogni modifica ai testi in inglese, rigenerare le voci: vedi strumenti/voci.py.

export const LEVELS = [
  { id: 'A1', name: 'Primi passi', can: 'Presentarti, ordinare, chiedere la strada.' },
  { id: 'A2', name: 'Cavarsela', can: 'Raccontare ieri, viaggiare, fare programmi.' },
  { id: 'B1', name: 'Conversare', can: 'Parlare di esperienze, dare opinioni, risolvere problemi.' },
  { id: 'B2', name: 'Con scioltezza', can: 'Usare phrasal verbs, fare ipotesi, discutere al lavoro.' },
  { id: 'C1', name: 'Sfumature', can: 'Essere diplomatici, raccontare bene, dare enfasi.' },
];

export const LESSONS = [
  // ---------- A1 ----------
  {
    id: 'a1-1', lv: 'A1', t: 'Piacere di conoscerti',
    note: "In inglese il soggetto non si salta mai: in italiano dici «sono italiano», in inglese devi dire «I'm Italian». E usa le forme brevi: «I am» per esteso suona rigido, un madrelingua dice quasi sempre «I'm».",
    p: [
      ["Hi, nice to meet you.", "Ciao, piacere di conoscerti.", "Fai sentire la «h» di «Hi»: è solo un soffio d'aria, come quando appanni un vetro."],
      ["I'm from Italy.", "Vengo dall'Italia.", "«Italy» ha l'accento sulla prima sillaba: ÌT-a-ly."],
      ["Where are you from?", "Di dove sei?", "La voce scende alla fine: le domande con where, what, who di solito non salgono."],
      ["What do you do?", "Che lavoro fai?", "Non significa «che cosa fai adesso?»: è il modo normale di chiedere la professione."],
      ["I work in an office.", "Lavoro in un ufficio.", "«Work» non fa rima con «fork»: la vocale è quella di «her» e «bird»."],
      ["How do you spell that?", "Come si scrive?", "Utilissima con i nomi: gli inglesi se lo chiedono di continuo."],
    ],
    x: [
      { q: "Come dici «ho trent'anni»?", o: ["I'm thirty.", "I have thirty years.", "I've thirty."], why: "In inglese l'età si «è», non si «ha»: I'm thirty, oppure I'm thirty years old." },
      { q: "___ you from London?", o: ["Are", "Do", "Is"], why: "Con il verbo «be» la domanda si fa invertendo: you are → are you?" },
      { l: "She's a teacher.", q: "Che cosa hai sentito?", o: ["She's a teacher.", "He's a teacher.", "She's the teacher."], why: "Con i mestieri si mette sempre «a»: She's a teacher, mai «she's teacher»." },
    ],
    d: { s: "Sei a una festa a Londra e qualcuno ti saluta.", l: [
      ["A", "Hello! I don't think we've met.", "Ciao! Non credo che ci conosciamo."],
      ["B", "Hi, nice to meet you.", "Ciao, piacere di conoscerti."],
      ["A", "Nice to meet you too. Where are you from?", "Piacere mio. Di dove sei?"],
      ["B", "I'm from Italy. And you?", "Vengo dall'Italia. E tu?"],
      ["A", "I'm from Bristol. What do you do?", "Sono di Bristol. Che lavoro fai?"],
      ["B", "I work in an office. What about you?", "Lavoro in un ufficio. E tu?"],
    ] },
  },
  {
    id: 'a1-2', lv: 'A1', t: 'Al bar',
    note: "«I want a coffee» è grammatica giusta, ma suona brusco. Gli inglesi addolciscono sempre: «Can I have…?» oppure «I'd like…», e soprattutto «please». Un «please» in più non guasta mai.",
    p: [
      ["Can I have a coffee, please?", "Posso avere un caffè, per favore?", "«Can I» si lega: suona quasi come una parola sola, «canài»."],
      ["I'd like a sandwich.", "Vorrei un panino.", "La «d» di «I'd» si sente appena, ma cambia tutto: «I like» vuol dire «mi piace»."],
      ["Still or sparkling?", "Naturale o frizzante?", "Te lo chiederanno per l'acqua: «still» è quella naturale."],
      ["Anything else?", "Qualcos'altro?", "Il «th» di «anything» si fa con la punta della lingua tra i denti."],
      ["That's all, thank you.", "È tutto, grazie.", "Lingua tra i denti due volte: «that's» con la voce, «thank» solo con l'aria."],
      ["Can I pay by card?", "Posso pagare con la carta?", "«By card», non «with card». La «r» di «card» nell'inglese britannico non si pronuncia."],
    ],
    x: [
      { q: "Il modo più gentile di ordinare un tè:", o: ["Could I have a tea, please?", "I want a tea.", "Give me a tea."], why: "«Could I have…, please?» va bene ovunque. «Give me» suona come un ordine." },
      { q: "I'd like ___ apple.", o: ["an", "a", "one"], why: "Davanti a un suono vocale «a» diventa «an»: an apple, an hour, ma a university." },
      { l: "I'd like some water.", q: "Che cosa hai sentito?", o: ["I'd like some water.", "I like some water.", "I'd like some butter."], why: "Quella piccola «d» vuol dire «vorrei»." },
    ],
    d: { s: "Sei al banco di un caffè a Manchester.", l: [
      ["A", "Hi there, what can I get you?", "Salve, che cosa ti porto?"],
      ["B", "Can I have a coffee, please?", "Posso avere un caffè, per favore?"],
      ["A", "Of course. Anything else?", "Certo. Qualcos'altro?"],
      ["B", "I'd like a sandwich, and some water.", "Vorrei un panino e dell'acqua."],
      ["A", "Still or sparkling?", "Naturale o frizzante?"],
      ["B", "Still, please. Can I pay by card?", "Naturale, per favore. Posso pagare con la carta?"],
    ] },
  },
  {
    id: 'a1-3', lv: 'A1', t: 'Chiedere la strada',
    note: "Per fermare una persona sconosciuta si comincia con «Excuse me». «Sorry» serve per scusarsi, o per dire «può ripetere?». Non ti preoccupare se non capisci tutto: ascolta solo «left», «right» e «straight on».",
    p: [
      ["Excuse me, where is the station?", "Mi scusi, dov'è la stazione?", "«Station» si dice STÈI-shn: la fine «-tion» è quasi senza vocale."],
      ["Is it far from here?", "È lontano da qui?", "Soffia bene la «h» di «here», altrimenti si sente «ear», orecchio."],
      ["Go straight on.", "Vada sempre dritto.", "Il «gh» di «straight» è muto."],
      ["Turn left at the traffic lights.", "Giri a sinistra al semaforo.", "«Traffic lights» è plurale anche se il semaforo è uno."],
      ["It's on the right.", "È sulla destra.", "Anche in «right» il «gh» è muto."],
      ["Sorry, can you say that again?", "Scusi, può ripetere?", "La frase più utile di tutte. Usala senza vergogna."],
    ],
    x: [
      { q: "Vuoi fermare un passante. Che cosa dici?", o: ["Excuse me!", "Sorry me!", "Please!"], why: "«Excuse me» attira l'attenzione con educazione." },
      { q: "The bank is ___ to the hotel.", o: ["next", "beside", "between"], why: "«Next to» vuol dire accanto. «Beside» significa lo stesso, ma senza «to»: beside the hotel." },
      { l: "It's on the left.", q: "Dove si trova?", o: ["A sinistra", "A destra", "Dritto"], why: "Left è sinistra, right è destra." },
    ],
    d: { s: "Ti sei perso a York e fermi un passante.", l: [
      ["B", "Excuse me, where is the station?", "Mi scusi, dov'è la stazione?"],
      ["A", "Go straight on, then turn left at the traffic lights.", "Vada sempre dritto, poi giri a sinistra al semaforo."],
      ["B", "Sorry, can you say that again?", "Scusi, può ripetere?"],
      ["A", "Sure. Straight on, then left at the lights.", "Certo. Dritto, poi a sinistra al semaforo."],
      ["B", "Is it far from here?", "È lontano da qui?"],
      ["A", "No, it's only a five minute walk.", "No, sono solo cinque minuti a piedi."],
      ["B", "Great, thank you very much.", "Benissimo, grazie mille."],
    ] },
  },
  {
    id: 'a1-4', lv: 'A1', t: 'La mia giornata',
    note: "Per le abitudini si usa il presente semplice. La trappola è la «s» della terza persona: I work, ma she works. E le parole come always, usually e never vanno prima del verbo: I usually get up early.",
    p: [
      ["I get up at seven o'clock.", "Mi alzo alle sette.", "«Get up» si lega: «ghè-tap»."],
      ["I usually have breakfast at home.", "Di solito faccio colazione a casa.", "«Have breakfast», mai «make breakfast», a meno che tu non la stia preparando."],
      ["She works from home.", "Lei lavora da casa.", "Non dimenticare la «s» di «works»."],
      ["What time do you finish work?", "A che ora finisci di lavorare?", "«Do you» parlando veloce diventa quasi «dju»."],
      ["I don't like cooking.", "Non mi piace cucinare.", "Dopo «like» il verbo prende di solito «-ing»."],
      ["I never go to bed late.", "Non vado mai a letto tardi.", "«Never» è già negativo: niente «don't»."],
    ],
    x: [
      { q: "He ___ to work by bus.", o: ["goes", "go", "going"], why: "Terza persona: he, she, it vogliono la «s». «Go» diventa «goes»." },
      { q: "«Non mangio mai carne» si dice…", o: ["I never eat meat.", "I don't never eat meat.", "I eat never meat."], why: "Una sola negazione, e «never» va prima del verbo." },
      { l: "Do you live near here?", q: "Che cosa ti chiede?", o: ["Se abiti qui vicino", "Se parti da qui", "Se ti piace qui"], why: "«Live», con la i breve, è abitare. «Leave», con la i lunga, è partire." },
    ],
    d: { s: "Una collega nuova ti chiede della tua giornata.", l: [
      ["A", "What time do you get up in the morning?", "A che ora ti alzi la mattina?"],
      ["B", "I get up at seven o'clock.", "Mi alzo alle sette."],
      ["A", "Do you have breakfast at home?", "Fai colazione a casa?"],
      ["B", "Yes, I usually have breakfast at home.", "Sì, di solito faccio colazione a casa."],
      ["A", "And what do you do in the evening?", "E la sera che cosa fai?"],
      ["B", "I watch TV. I never go to bed late.", "Guardo la TV. Non vado mai a letto tardi."],
    ] },
  },
  // ---------- A2 ----------
  {
    id: 'a2-1', lv: 'A2', t: 'Che cosa hai fatto ieri?',
    note: "Se dici quando è successo (yesterday, last week, in 2020) usa il passato semplice: I went, I saw, I watched. Attenzione alla fine «-ed»: quasi mai si pronuncia «ed». «Watched» è una sillaba sola: «wotcht».",
    p: [
      ["What did you do yesterday?", "Che cosa hai fatto ieri?", "Il passato sta già in «did»: il verbo dopo torna normale."],
      ["I went to the cinema with a friend.", "Sono andato al cinema con un amico.", "«Friend» ha la «i» muta: «frend»."],
      ["We watched a really good film.", "Abbiamo visto un film davvero bello.", "«Watched» è una sola sillaba e finisce in «t»."],
      ["Did you have a good time?", "Ti sei divertito?", "«Have a good time» è «divertirsi». «Did you» diventa quasi «didju»."],
      ["I didn't sleep very well.", "Non ho dormito molto bene.", "Dopo «didn't» il verbo resta alla forma base: «didn't sleep», mai «didn't slept»."],
      ["I stayed at home and cooked dinner.", "Sono rimasto a casa e ho cucinato.", "«Stayed» finisce in «d», «cooked» finisce in «t»."],
    ],
    x: [
      { q: "___ you see Anna last night?", o: ["Did", "Have", "Do"], why: "«Last night» è un momento finito: domanda con «did»." },
      { q: "I ___ my keys yesterday.", o: ["lost", "have lost", "losed"], why: "Con «yesterday» ci vuole il passato semplice, e «lose» è irregolare: lose, lost, lost." },
      { l: "I wanted to call you.", q: "Quante sillabe ha il verbo che hai sentito, «wanted»?", o: ["Due", "Una", "Tre"], why: "Solo dopo «t» e «d» la «-ed» forma una sillaba in più: want-ed, need-ed." },
    ],
    d: { s: "Lunedì mattina, si parla del fine settimana.", l: [
      ["A", "Hi! Did you have a good weekend?", "Ciao! Hai passato un buon fine settimana?"],
      ["B", "Yes, I went to the cinema with a friend.", "Sì, sono andato al cinema con un amico."],
      ["A", "Oh nice! What did you see?", "Oh, bello! Che cosa avete visto?"],
      ["B", "I don't remember the name, but it was really good.", "Non ricordo il titolo, ma era davvero bello."],
      ["A", "And what did you do on Sunday?", "E domenica che cosa hai fatto?"],
      ["B", "I stayed at home and cooked dinner.", "Sono rimasto a casa e ho cucinato."],
    ] },
  },
  {
    id: 'a2-2', lv: 'A2', t: 'In albergo',
    note: "Quando fai una richiesta, comincia da «Could you…?» o «Could I…?». E se qualcosa non funziona, «I'm afraid…» o «There's a problem with…» suonano molto meglio di «The shower is broken!».",
    p: [
      ["I have a reservation for two nights.", "Ho una prenotazione per due notti.", "Il «gh» di «nights» è muto."],
      ["What time is breakfast?", "A che ora è la colazione?", "«Breakfast» si dice «brèk-fst», non «breik-fast»."],
      ["Could I have an extra towel, please?", "Potrei avere un asciugamano in più, per favore?", "La «l» di «could» è muta: fa rima con «good»."],
      ["There's a problem with the shower.", "C'è un problema con la doccia.", "«Shower» fa rima con «power», non con «lower»."],
      ["The heating doesn't work.", "Il riscaldamento non funziona.", "«Heating» ha la i lunga e la «h» soffiata."],
      ["Could you call me a taxi?", "Potrebbe chiamarmi un taxi?", "«Could you» parlando si fonde: «cudju»."],
    ],
    x: [
      { q: "«C'è un cinema qui vicino?»", o: ["Is there a cinema near here?", "There is a cinema near here?", "Is it a cinema near here?"], why: "Nelle domande «there is» si inverte: is there…?" },
      { q: "How ___ towels do you need?", o: ["many", "much", "lot"], why: "Gli asciugamani si contano: many. Con ciò che non si conta: how much water." },
      { l: "Breakfast is from seven to ten.", q: "Quando c'è la colazione?", o: ["Dalle sette alle dieci", "Dalle sei alle dieci", "Dalle sette alle due"], why: "From… to… vuol dire da… a…" },
    ],
    d: { s: "Arrivi alla reception di un albergo a Edimburgo.", l: [
      ["A", "Good evening. How can I help you?", "Buonasera. Come posso aiutarla?"],
      ["B", "Hello, I have a reservation for two nights.", "Buonasera, ho una prenotazione per due notti."],
      ["A", "Lovely. Here's your key. You're on the third floor.", "Perfetto. Ecco la chiave. È al terzo piano."],
      ["B", "Thank you. What time is breakfast?", "Grazie. A che ora è la colazione?"],
      ["A", "It's from seven to ten. Is there anything else?", "Dalle sette alle dieci. Serve altro?"],
      ["B", "Yes, could I have an extra towel, please?", "Sì, potrei avere un asciugamano in più, per favore?"],
    ] },
  },
  {
    id: 'a2-3', lv: 'A2', t: 'Programmi e inviti',
    note: "Per i programmi già fissati si usa il presente in «-ing»: I'm meeting Tom tonight. Per le intenzioni, «going to»: I'm going to learn English. Per decidere sul momento, «I'll»: I'll have the soup.",
    p: [
      ["Are you doing anything tonight?", "Fai qualcosa stasera?", "Il modo classico di preparare un invito."],
      ["Would you like to come with us?", "Ti va di venire con noi?", "«Would you» diventa «wudju». La «l» di «would» è muta."],
      ["I'd love to, but I can't.", "Mi piacerebbe molto, ma non posso.", "Rifiutare con garbo: prima l'entusiasmo, poi il «but»."],
      ["I'm meeting my sister at eight.", "Vedo mia sorella alle otto.", "Un appuntamento fissato: presente in «-ing»."],
      ["How about Friday evening?", "Che ne dici di venerdì sera?", "Dopo «how about» un nome, oppure un verbo in «-ing»."],
      ["I'm looking forward to it.", "Non vedo l'ora.", "Si chiude così quasi ogni invito accettato."],
    ],
    x: [
      { q: "Squilla il telefono e decidi di rispondere tu:", o: ["I'll get it!", "I'm going to get it!", "I get it!"], why: "Decisione presa in quel momento: «I'll». «I get it» invece vuol dire «ho capito»." },
      { q: "Would you like ___ a coffee?", o: ["to have", "having", "have"], why: "«Would like» vuole «to» più il verbo." },
      { l: "I can't come tomorrow.", q: "Che cosa ha detto?", o: ["Che domani non può venire", "Che domani può venire", "Che domani deve venire"], why: "Nell'inglese britannico «can't» ha una «a» lunga: «kaant». «Can» nella frase è breve e debole." },
    ],
    d: { s: "Un amico ti invita a cena.", l: [
      ["A", "Hey, are you doing anything tonight?", "Ehi, fai qualcosa stasera?"],
      ["B", "Yes, I'm meeting my sister at eight.", "Sì, vedo mia sorella alle otto."],
      ["A", "Oh, what a shame. We're going out for dinner.", "Oh, che peccato. Noi andiamo fuori a cena."],
      ["B", "I'd love to come, but I can't. How about Friday evening?", "Mi piacerebbe venire, ma non posso. Che ne dici di venerdì sera?"],
      ["A", "Friday's perfect. Let's meet at half past seven.", "Venerdì è perfetto. Vediamoci alle sette e mezza."],
      ["B", "Great! I'm looking forward to it.", "Ottimo! Non vedo l'ora."],
    ] },
  },
  {
    id: 'a2-4', lv: 'A2', t: 'Non mi sento bene',
    note: "Molti dolori finiscono in «-ache», che si pronuncia «eik»: headache, stomach ache, toothache. Con le parti del corpo si usa il possessivo: my leg hurts, non «the leg hurts».",
    p: [
      ["I don't feel very well.", "Non mi sento molto bene.", "«Feel» con la i lunga: con la i breve sarebbe «fill», riempire."],
      ["I have a terrible headache.", "Ho un forte mal di testa.", "«Head-eik». Soffia la «h»."],
      ["My throat hurts.", "Mi fa male la gola.", "Il «th» di «throat» con la lingua tra i denti. «Hurts» ha la vocale di «her»."],
      ["How long have you had it?", "Da quanto tempo ce l'hai?", "Te lo chiederà il medico. Si risponde con «for» e la durata."],
      ["I've had a cough for three days.", "Ho la tosse da tre giorni.", "«Cough» si dice «cof»: il «gh» qui suona «f»."],
      ["I'm allergic to penicillin.", "Sono allergico alla penicillina.", "Accento su «ler»: al-LÈR-gic. Una frase da sapere a memoria se ti riguarda."],
    ],
    x: [
      { q: "«Mi fa male la schiena»", o: ["My back hurts.", "The back hurts me.", "I have hurt the back."], why: "Possessivo più «hurts», senza «me»." },
      { q: "You ___ see a doctor. (un consiglio)", o: ["should", "would", "are"], why: "«Should» è il «dovresti» dei consigli." },
      { l: "Take one tablet twice a day.", q: "Quante compresse al giorno, in tutto?", o: ["Due", "Una", "Tre"], why: "Once è una volta, twice due volte, three times tre volte." },
    ],
    d: { s: "Entri in farmacia, in inglese «the chemist's» o «pharmacy».", l: [
      ["A", "Hello, can I help you?", "Buongiorno, posso aiutarla?"],
      ["B", "Yes, I don't feel very well. My throat hurts.", "Sì, non mi sento molto bene. Mi fa male la gola."],
      ["A", "I'm sorry to hear that. How long have you had it?", "Mi dispiace. Da quanto tempo?"],
      ["B", "For three days. I have a headache too.", "Da tre giorni. Ho anche mal di testa."],
      ["A", "Are you allergic to anything?", "È allergico a qualcosa?"],
      ["B", "Yes, I'm allergic to penicillin.", "Sì, sono allergico alla penicillina."],
      ["A", "That's fine. Take these, and see a doctor if it gets worse.", "Va bene. Prenda queste, e se peggiora vada dal medico."],
    ] },
  },
  // ---------- B1 ----------
  {
    id: 'b1-1', lv: 'B1', t: 'Ci sei mai stato?',
    note: "È la trappola numero uno per gli italiani: «sono stato a Londra» può essere «I've been to London» (nella vita, senza dire quando) oppure «I went to London in May» (quando lo dici). Se c'è un momento finito, mai il present perfect.",
    p: [
      ["Have you ever been to Scotland?", "Sei mai stato in Scozia?", "«Been to», non «been in», quando vai e torni. «Been» qui suona breve: «bin»."],
      ["I've never tried it before.", "Non l'ho mai provato prima.", "La «v» di «I've» è leggera, ma prova a farla sentire."],
      ["I went there two years ago.", "Ci sono andato due anni fa.", "C'è «ago»: quindi passato semplice."],
      ["I've lived here for ten years.", "Vivo qui da dieci anni.", "In italiano è un presente, in inglese no: l'azione è cominciata prima e continua."],
      ["It was worth the trip.", "È valsa la pena del viaggio.", "«Worth» ha la vocale di «work», poi la lingua tra i denti."],
      ["I've just got back.", "Sono appena tornato.", "«Just» sta tra «have» e il verbo."],
    ],
    x: [
      { q: "I ___ her since 2015.", o: ["have known", "know", "am knowing"], why: "Un'azione che dura fino a oggi vuole il present perfect. «Since» più la data di inizio, «for» più la durata." },
      { q: "When ___ you arrive?", o: ["did", "have", "were"], why: "Con «when» chiedi un momento preciso del passato: «did»." },
      { l: "I've worked there for years.", q: "Lavora ancora lì?", o: ["Sì, ci lavora ancora", "No, ha smesso", "Non ha ancora cominciato"], why: "«I've worked» con «for» arriva fino a oggi. «I worked there for years» invece è finito." },
    ],
    d: { s: "In treno, il vicino di posto attacca discorso.", l: [
      ["A", "Have you ever been to Scotland?", "Sei mai stato in Scozia?"],
      ["B", "Yes, I went there two years ago.", "Sì, ci sono andato due anni fa."],
      ["A", "Lucky you! What was it like?", "Beato te! Com'era?"],
      ["B", "It rained every day, but it was worth the trip.", "Ha piovuto ogni giorno, ma ne è valsa la pena."],
      ["A", "Did you try haggis?", "Hai provato l'haggis?"],
      ["B", "No, I've never tried it. Is it good?", "No, non l'ho mai provato. È buono?"],
      ["A", "It's better than it sounds, honestly.", "È meglio di quel che sembra, davvero."],
    ] },
  },
  {
    id: 'b1-2', lv: 'B1', t: 'Secondo me',
    note: "Attenzione: «I'm agree» non esiste, si dice «I agree». E «actually» non vuol dire «attualmente» ma «in realtà»: è la parolina con cui gli inglesi introducono un parere diverso senza offendere.",
    p: [
      ["I think it depends on the situation.", "Penso che dipenda dalla situazione.", "«Depend on», non «depend from»."],
      ["I completely agree with you.", "Sono completamente d'accordo con te.", "«Agree» è un verbo: mai «I'm agree»."],
      ["I see what you mean, but I'm not sure.", "Capisco cosa intendi, ma non sono sicuro.", "Prima riconosci l'idea dell'altro, poi arriva il «but»."],
      ["Actually, I think it's a good idea.", "In realtà, penso che sia una buona idea.", "Tre sillabe nel parlato: ÀK-shu-li."],
      ["As far as I know, it's free.", "Per quanto ne so, è gratis.", "«As» è debolissimo: «əz far əz ai nou»."],
      ["What do you think about it?", "Che cosa ne pensi?", "Mai «how do you think»: quello chiederebbe con quale metodo pensi."],
    ],
    x: [
      { q: "«Attualmente lavoro a Roma»", o: ["I'm currently working in Rome.", "Actually I work in Rome.", "I actually working in Rome."], why: "«Attualmente» è «currently». «Actually» vuol dire «in realtà»." },
      { q: "«Non sono d'accordo»", o: ["I don't agree.", "I'm not agree.", "I'm not agreed."], why: "«Agree» si comporta come ogni altro verbo: don't agree." },
      { l: "I'm not sure that's true.", q: "Che cosa pensa chi parla?", o: ["Ha dei dubbi", "È d'accordo", "Non ha capito"], why: "Un inglese che dice «I'm not sure» spesso sta dicendo «no», con garbo." },
    ],
    d: { s: "Si parla di lavorare da casa.", l: [
      ["A", "I think everyone should work from home.", "Penso che tutti dovrebbero lavorare da casa."],
      ["B", "I see what you mean, but I'm not sure.", "Capisco cosa intendi, ma non sono sicuro."],
      ["A", "Really? Why not?", "Davvero? Perché no?"],
      ["B", "I think it depends on the job.", "Penso che dipenda dal lavoro."],
      ["A", "That's a fair point. What about you?", "Giusta osservazione. E tu?"],
      ["B", "Actually, I like seeing my colleagues.", "In realtà, mi piace vedere i miei colleghi."],
    ] },
  },
  {
    id: 'b1-3', lv: 'B1', t: 'Al telefono',
    note: "Al telefono ci si presenta con «This is…» o «It's…», mai con «I am…» o «Here is…». E «ti richiamo» è «I'll call you back». Senza il viso davanti la pronuncia conta di più: parla un po' più lentamente, non più forte.",
    p: [
      ["Could I speak to Mrs Brown, please?", "Potrei parlare con la signora Brown, per favore?", "«Mrs» si dice «MÌ-siz»."],
      ["Could you hold on a moment?", "Può attendere un momento?", "«Hold on» si lega: «houl-don»."],
      ["I'm afraid she's not here at the moment.", "Mi dispiace, al momento non c'è.", "«I'm afraid» qui non è paura: è «purtroppo»."],
      ["Can I take a message?", "Vuole lasciare un messaggio?", "Alla lettera: «posso prendere un messaggio?»."],
      ["I'll call you back later.", "La richiamo più tardi.", "«I'll» si chiude con una «l» scura: la lingua si ritira indietro."],
      ["The line is really bad.", "La linea è molto disturbata.", "«Bad» con la bocca ben aperta, altrimenti si sente «bed»."],
    ],
    x: [
      { q: "Rispondi al telefono: «Sono Paola»", o: ["This is Paola.", "I am Paola here.", "Here is Paola."], why: "Al telefono si usa «This is…» oppure «It's…»." },
      { q: "I look forward to ___ from you.", o: ["hearing", "hear", "heard"], why: "In «look forward to» il «to» è una preposizione: dopo ci vuole «-ing»." },
      { l: "I'll put you through.", q: "Che cosa sta per succedere?", o: ["Ti passa la persona", "Chiude la chiamata", "Ti richiama"], why: "«Put someone through» è passare la telefonata." },
    ],
    d: { s: "Chiami un'azienda per parlare con una persona.", l: [
      ["A", "Good morning, Green and Sons. How can I help?", "Buongiorno, Green and Sons. Come posso aiutarla?"],
      ["B", "Good morning. Could I speak to Mrs Brown, please?", "Buongiorno. Potrei parlare con la signora Brown, per favore?"],
      ["A", "I'm afraid she's in a meeting. Can I take a message?", "Mi dispiace, è in riunione. Vuole lasciare un messaggio?"],
      ["B", "No, thank you. I'll call back later.", "No, grazie. Richiamo più tardi."],
      ["A", "She should be free after three.", "Dovrebbe essere libera dopo le tre."],
      ["B", "Sorry, the line is really bad. Did you say three?", "Scusi, la linea è molto disturbata. Ha detto le tre?"],
      ["A", "Yes, that's right. After three o'clock.", "Sì, esatto. Dopo le tre."],
    ] },
  },
  {
    id: 'b1-4', lv: 'B1', t: 'Qualcosa non va',
    note: "Per protestare in inglese si parte piano: «I'm sorry, but…», «I'm afraid…», «there seems to be…». Non è debolezza, è il modo più efficace per ottenere quello che vuoi.",
    p: [
      ["I'm sorry, but this isn't what I ordered.", "Mi scusi, ma non è quello che ho ordinato.", "«Ordered» suona «ò-ded»: nessuna delle due «r» si sente."],
      ["There seems to be a mistake.", "Sembra che ci sia un errore.", "Più elegante di «You made a mistake»."],
      ["I've been waiting for an hour.", "Aspetto da un'ora.", "In «hour» la «h» è muta: «an hour». «Been» è debole: «bin»."],
      ["Could you look into it for me?", "Potrebbe verificare?", "«Look into» vuol dire indagare, controllare."],
      ["I'd like to speak to the manager.", "Vorrei parlare con il responsabile.", "Accento all'inizio: MÀ-ni-ger."],
      ["Can I get a refund?", "Posso avere un rimborso?", "Come nome l'accento è su «RÌ-fund»."],
    ],
    x: [
      { q: "If it ___ tomorrow, we'll stay in.", o: ["rains", "will rain", "rained"], why: "Dopo «if» niente «will»: presente nella prima parte, «will» nella seconda." },
      { q: "I ___ for you since ten o'clock!", o: ["have been waiting", "am waiting", "wait"], why: "Un'azione che dura da un po' e continua: have been più «-ing»." },
      { l: "I'm afraid we're fully booked.", q: "C'è posto?", o: ["No, è tutto pieno", "Sì, c'è posto", "Bisogna prenotare un libro"], why: "«Fully booked» vuol dire tutto prenotato." },
    ],
    d: { s: "Al ristorante ti arriva il piatto sbagliato.", l: [
      ["A", "Here you are. Enjoy your meal.", "Ecco a lei. Buon appetito."],
      ["B", "I'm sorry, but this isn't what I ordered.", "Mi scusi, ma non è quello che ho ordinato."],
      ["A", "Oh, I do apologise. What did you order?", "Oh, le chiedo scusa. Che cosa aveva ordinato?"],
      ["B", "I ordered the fish, and I've been waiting for an hour.", "Ho ordinato il pesce, e aspetto da un'ora."],
      ["A", "I'm so sorry. I'll sort it out straight away.", "Mi dispiace molto. Sistemo subito."],
      ["B", "Thank you. I really appreciate it.", "Grazie. Lo apprezzo molto."],
    ] },
  },
  // ---------- B2 ----------
  {
    id: 'b2-1', lv: 'B2', t: 'Phrasal verbs di tutti i giorni',
    note: "I madrelingua dicono «put off», non «postpone», e «find out», non «discover». Nei phrasal verbs l'accento cade quasi sempre sulla particella: put it OFF, sort it OUT. E il pronome va in mezzo: «turn it off», mai «turn off it».",
    p: [
      ["We've run out of milk.", "Abbiamo finito il latte.", "Accento su «out». «Out of» diventa «au-tov»."],
      ["Let's put it off until Monday.", "Rimandiamolo a lunedì.", "Si lega tutto: «pu-ti-tof»."],
      ["I can't figure out what happened.", "Non riesco a capire che cosa sia successo.", "«Figure» in britannico è «FÌ-ghe»."],
      ["We get on really well.", "Andiamo molto d'accordo.", "In americano si dice anche «get along»."],
      ["Something's come up, I'm running late.", "È successo un imprevisto, sono in ritardo.", "Perfetta per un messaggio dell'ultimo minuto."],
      ["You can count on me.", "Puoi contare su di me.", "«Count on», e non «count to me»."],
    ],
    x: [
      { q: "It's too loud. Can you ___?", o: ["turn it down", "turn down it", "turn it off down"], why: "Con un pronome la particella va sempre dopo: turn it down." },
      { q: "I'm trying to give up ___.", o: ["smoking", "to smoke", "smoke"], why: "Dopo un phrasal verb il verbo prende «-ing»." },
      { l: "The meeting's been called off.", q: "Che cosa è successo alla riunione?", o: ["È stata annullata", "È stata rimandata", "È appena cominciata"], why: "Call off è annullare, put off è rimandare." },
    ],
    d: { s: "Un'amica ti chiama: dovete organizzare una cena.", l: [
      ["A", "Are we still on for tonight?", "Allora è confermato per stasera?"],
      ["B", "Sorry, something's come up. Could we put it off?", "Scusa, è successo un imprevisto. Possiamo rimandare?"],
      ["A", "No problem at all. Is everything all right?", "Nessun problema. Va tutto bene?"],
      ["B", "Yes, I just have to sort something out at work.", "Sì, devo solo sistemare una cosa al lavoro."],
      ["A", "How are things with your new boss?", "Come va con il nuovo capo?"],
      ["B", "Surprisingly good. We get on really well.", "Sorprendentemente bene. Andiamo molto d'accordo."],
    ] },
  },
  {
    id: 'b2-2', lv: 'B2', t: 'Se avessi saputo…',
    note: "Nelle ipotesi sul passato, dopo «if» ci vuole «had», mai «would»: If I had known, I would have called. Nel parlato si schiaccia tutto: «would have» diventa «would've», e suona come «wud-ov».",
    p: [
      ["If I were you, I'd take the job.", "Se fossi in te, accetterei il lavoro.", "«If I were you» è la forma fissa dei consigli."],
      ["If I'd known, I would have called you.", "Se l'avessi saputo, ti avrei chiamato.", "Il «have» è debole: quasi «wud-əv»."],
      ["I wish I had more time.", "Vorrei avere più tempo.", "Dopo «wish» si torna indietro di un tempo: had, non have."],
      ["You should have told me.", "Avresti dovuto dirmelo.", "«Should've told»: accento su «told»."],
      ["It could have been worse.", "Poteva andare peggio.", "Ottimismo molto inglese."],
      ["What would you have done?", "Tu che cosa avresti fatto?", "«Would you have» scorre veloce, accento su «done»."],
    ],
    x: [
      { q: "If I ___ more time, I'd learn Japanese.", o: ["had", "would have", "have"], why: "Mai «would» subito dopo «if» in un'ipotesi: il passato basta." },
      { q: "I wish I ___ so much last night.", o: ["hadn't eaten", "didn't eat", "wouldn't eat"], why: "Rimpianto per il passato: wish più had e participio." },
      { l: "He should have been here by now.", q: "Che cosa vuol dire?", o: ["Doveva già essere qui, e non c'è", "È qui da un po'", "Arriverà tra poco di sicuro"], why: "«Should have» più participio parla di qualcosa che non è avvenuto." },
    ],
    d: { s: "Hai perso un volo e lo racconti a un amico.", l: [
      ["A", "So you missed the flight in the end?", "Quindi alla fine hai perso il volo?"],
      ["B", "Yes. If I'd left earlier, I would have caught it.", "Sì. Se fossi partito prima, l'avrei preso."],
      ["A", "You should have called me. I'd have driven you.", "Dovevi chiamarmi. Ti avrei accompagnato."],
      ["B", "I wish I had known that!", "Magari l'avessi saputo!"],
      ["A", "Did they put you on another flight?", "Ti hanno messo su un altro volo?"],
      ["B", "Yes, two hours later. It could have been worse.", "Sì, due ore dopo. Poteva andare peggio."],
    ] },
  },
  {
    id: 'b2-3', lv: 'B2', t: "L'inglese veloce",
    note: "Se capisci l'inglese scritto ma non quello parlato, il problema sono le parole «deboli». To, of, and, for, have, can nella frase si riducono quasi a niente. Riduci anche tu: batti il ritmo sulle parole importanti e lascia cadere le altre.",
    p: [
      ["What are you going to do?", "Che cosa hai intenzione di fare?", "Parlando: «wotcha gonna do». Riconoscilo, anche se non vuoi usarlo."],
      ["I could have done it on my own.", "Avrei potuto farlo da solo.", "«Could-əv», con accento su «done» e «own»."],
      ["A cup of tea and a piece of cake.", "Una tazza di tè e una fetta di torta.", "«Cup of» diventa «cà-pə», «and» si riduce a una «n»."],
      ["I've got to go in a minute.", "Tra un minuto devo andare.", "«Got to» diventa «gotta»."],
      ["It's not as easy as it looks.", "Non è facile come sembra.", "Lega tutto: «ə-zì-zi-ə-zit-luks»."],
      ["Do you want to grab a bite to eat?", "Ti va di mangiare un boccone?", "«Want to» diventa «wanna». La «i» di «bite» è «ai»."],
    ],
    x: [
      { q: "Nel parlato, «could've» si scrive per esteso…", o: ["could have", "could of", "could had"], why: "Suona come «could of», e perfino molti inglesi lo scrivono così: è un errore." },
      { q: "Quale parola porta l'accento in «I can swim very well», detto senza enfasi, tra queste tre?", o: ["swim", "can", "I"], why: "Il verbo pieno porta l'accento. «Can» è debole: «kən»." },
      { l: "I would have told you.", q: "Che cosa hai sentito?", o: ["I would have told you.", "I would tell you.", "I will have told you."], why: "Quel «əv» appena accennato è «have»." },
    ],
    d: { s: "Pausa in ufficio, chiacchiere veloci.", l: [
      ["A", "Do you want to grab a bite to eat?", "Ti va di mangiare un boccone?"],
      ["B", "I'd love to, but I've got to finish this first.", "Mi piacerebbe, ma prima devo finire questo."],
      ["A", "How long is it going to take you?", "Quanto ci metterai?"],
      ["B", "Half an hour or so. It's not as easy as it looks.", "Una mezz'ora. Non è facile come sembra."],
      ["A", "Shall I get you something?", "Ti prendo qualcosa?"],
      ["B", "A cup of tea would be great, thanks.", "Una tazza di tè sarebbe perfetta, grazie."],
    ] },
  },
  {
    id: 'b2-4', lv: 'B2', t: 'In riunione',
    note: "In una riunione inglese il disaccordo è coperto di cortesia. «With all due respect» precede sempre una critica, e «that's an interesting idea», detto piano, spesso vuol dire «no». Impara anche a interrompere senza sembrare aggressivo.",
    p: [
      ["Sorry to interrupt, but can I add something?", "Scusate l'interruzione, posso aggiungere una cosa?", "«Interrupt» ha l'accento in fondo: in-tə-RÀPT."],
      ["Could you elaborate on that?", "Potresti approfondire?", "Accento su «lab»: e-LÀB-o-rate."],
      ["I'm not entirely convinced.", "Non sono del tutto convinto.", "Diplomatico per «non mi convince»."],
      ["Let's get back to the main point.", "Torniamo al punto principale.", "«Back to» scorre insieme: la «ck» non esplode."],
      ["We need to weigh up the pros and cons.", "Dobbiamo valutare i pro e i contro.", "«Weigh» suona come «way»: il «gh» è muto."],
      ["Can we agree on the next steps?", "Possiamo concordare i prossimi passi?", "«Next steps»: la «t» di «next» quasi sparisce."],
    ],
    x: [
      { q: "The report ___ by Friday.", o: ["has to be finished", "has to finish", "must to be finished"], why: "Passivo: il rapporto viene finito da qualcuno. E «must» non vuole mai «to»." },
      { q: "«Discutiamo il budget»", o: ["Let's discuss the budget.", "Let's discuss about the budget.", "Let's discuss on the budget."], why: "«Discuss» non vuole preposizioni. «About» si usa con «talk»." },
      { l: "I'm not entirely convinced.", q: "Che cosa vuole dire davvero?", o: ["L'idea non gli piace", "È quasi d'accordo", "Non ha ascoltato"], why: "La cortesia inglese attenua: di solito è un «no» garbato." },
    ],
    d: { s: "Riunione di progetto: un collega vuole anticipare il lancio.", l: [
      ["A", "I think we should launch in March.", "Penso che dovremmo lanciare a marzo."],
      ["B", "Sorry to interrupt, but can I add something?", "Scusate l'interruzione, posso aggiungere una cosa?"],
      ["A", "Of course, go ahead.", "Certo, prego."],
      ["B", "I'm not entirely convinced. We need more time for testing.", "Non sono del tutto convinto. Ci serve più tempo per i test."],
      ["A", "That's a good point. What do you suggest?", "Giusta osservazione. Che cosa proponi?"],
      ["B", "Let's weigh up the pros and cons, and decide on Friday.", "Valutiamo i pro e i contro e decidiamo venerdì."],
    ] },
  },
  // ---------- C1 ----------
  {
    id: 'c1-1', lv: 'C1', t: "L'arte di attenuare",
    note: "A questo livello la grammatica c'è: conta il tono. Gli inglesi attenuano con «a bit», «rather», «tend to», «I was wondering». Il passato qui non indica il tempo, crea distanza: «I was wondering if you could…» è più gentile di «I wonder».",
    p: [
      ["I was wondering if you could give me a hand.", "Mi chiedevo se potessi darmi una mano.", "«Wondering» suona «WÀN-dring». Con la «o» aperta diventerebbe «wandering», vagare."],
      ["It might be worth having another look.", "Forse varrebbe la pena di ridare un'occhiata.", "Traduzione dall'inglese: «è da rifare». «Worth» vuole «-ing»."],
      ["That's not quite what I had in mind.", "Non è proprio quello che avevo in mente.", "«Quite», una sillaba. Non confonderlo con «quiet»."],
      ["I may be wrong, but it seems a bit risky.", "Potrei sbagliarmi, ma mi sembra un po' rischioso.", "«A bit» rimpicciolisce la critica."],
      ["People tend to underestimate the cost.", "La gente tende a sottovalutare il costo.", "Il verbo finisce in «-mèit», il nome «estimate» in «-mət»."],
      ["I'd rather you didn't mention it.", "Preferirei che non ne parlassi.", "Dopo «I'd rather you» ci vuole il passato."],
    ],
    x: [
      { q: "I'd rather you ___ tomorrow.", o: ["came", "come", "will come"], why: "«Would rather» più un'altra persona vuole il passato, anche se si parla del futuro." },
      { q: "Il capo dice: «It's a bit of a challenge». Vuol dire che…", o: ["è molto difficile", "è divertente", "è un gioco"], why: "L'understatement: più il problema è serio, più la parola è piccola." },
      { l: "I was hoping you might reconsider.", q: "Che cosa sta facendo?", o: ["Ti chiede ora di ripensarci", "Racconta una speranza passata", "Si congratula con te"], why: "Il passato crea distanza e cortesia: la richiesta è attuale." },
    ],
    d: { s: "Devi dire a un collega che il suo testo va rivisto.", l: [
      ["A", "So, what did you make of my proposal?", "Allora, che ne pensi della mia proposta?"],
      ["B", "It's a strong start. It might be worth having another look at the figures.", "È un buon inizio. Forse varrebbe la pena di ricontrollare i numeri."],
      ["A", "Oh. Do you think they're wrong?", "Oh. Pensi che siano sbagliati?"],
      ["B", "I may be wrong, but they seem a bit optimistic.", "Potrei sbagliarmi, ma mi sembrano un po' ottimistici."],
      ["A", "Fair enough. Could you help me with them?", "Va bene, hai ragione. Potresti aiutarmi?"],
      ["B", "Of course. I'd rather we did it before the meeting.", "Certo. Preferirei farlo prima della riunione."],
    ] },
  },
  {
    id: 'c1-2', lv: 'C1', t: 'Modi di dire che si usano davvero',
    note: "Dimentica «it's raining cats and dogs»: non lo dice quasi più nessuno. Qui trovi espressioni che sentirai sul serio. Usane una alla volta: un idioma ben piazzato fa effetto, tre di fila suonano come un libro.",
    p: [
      ["Let's play it by ear.", "Vediamo sul momento.", "Alla lettera «suonare a orecchio». «Ear» senza «h»!"],
      ["It slipped my mind.", "Mi è passato di mente.", "«Slipped» finisce in «t»: una sola sillaba."],
      ["You've hit the nail on the head.", "Hai colto nel segno.", "Accento su «nail» e «head». Soffia le «h»."],
      ["I'm on the fence about it.", "Sono indeciso.", "Alla lettera, «sullo steccato»: né di qua né di là."],
      ["We're not on the same page.", "Non la vediamo allo stesso modo.", "Molto usato al lavoro."],
      ["That rings a bell.", "Mi dice qualcosa.", "Quando un nome ti suona familiare."],
    ],
    x: [
      { q: "«I'm feeling under the weather» vuol dire…", o: ["non mi sento bene", "ho freddo", "sono fuori sotto la pioggia"], why: "Si dice quando si è un po' indisposti." },
      { q: "It cost me an arm and a ___.", o: ["leg", "hand", "foot"], why: "Come il nostro «un occhio della testa»." },
      { l: "Let's call it a day.", q: "Che cosa propone?", o: ["Di smettere per oggi", "Di telefonare domani", "Di fissare una data"], why: "«Call it a day»: per oggi basta così." },
    ],
    d: { s: "Con un'amica, tra dubbi e viaggi.", l: [
      ["A", "Did you book the tickets?", "Hai prenotato i biglietti?"],
      ["B", "Oh no, it completely slipped my mind.", "Oh no, mi è proprio passato di mente."],
      ["A", "Don't worry. Do you still want to go?", "Tranquillo. Vuoi ancora andarci?"],
      ["B", "To be honest, I'm on the fence about it.", "A dire il vero, sono indeciso."],
      ["A", "Is it the price that's bothering you?", "È il prezzo che ti frena?"],
      ["B", "You've hit the nail on the head. Let's play it by ear.", "Hai colto nel segno. Vediamo sul momento."],
    ] },
  },
  {
    id: 'c1-3', lv: 'C1', t: 'Raccontare una storia',
    note: "Una storia in inglese vive di tre tempi: «was doing» per lo sfondo, «did» per i fatti, «had done» per quello che era successo prima. E di piccoli segnali: «so», «anyway», «you'll never guess». Rallenta prima del finale.",
    p: [
      ["You'll never guess what happened to me.", "Non indovinerai mai che cosa mi è successo.", "La «h» di «what» non si sente: si parte direttamente dalla «w», con le labbra arrotondate."],
      ["I was just about to leave when the phone rang.", "Stavo per uscire quando è squillato il telefono.", "«About to» vuol dire «sul punto di»."],
      ["It turned out that he had been right all along.", "È venuto fuori che aveva sempre avuto ragione.", "«Turned out» si lega: «tern-daut»."],
      ["To make a long story short, we got lost.", "Per farla breve, ci siamo persi.", "Si dice anche «to cut a long story short», più britannico."],
      ["I couldn't believe my eyes.", "Non credevo ai miei occhi.", "«Eyes» finisce con una «s» sonora, che ronza: altrimenti si sente «ice»."],
      ["Looking back, it was quite funny.", "Ripensandoci, è stato piuttosto divertente.", "Un'ottima frase di chiusura."],
    ],
    x: [
      { q: "When we arrived, the film ___.", o: ["had already started", "already started", "has already started"], why: "Era cominciato prima del nostro arrivo: past perfect." },
      { q: "___ home, I realised I'd lost my keys.", o: ["Walking", "Walked", "While walked"], why: "«Walking home» sostituisce «while I was walking home»." },
      { l: "I used to live there.", q: "Vive ancora lì?", o: ["No, ma un tempo sì", "Sì, ci si è abituato", "No, non ci ha mai vissuto"], why: "«Used to» più verbo: un'abitudine del passato. «Be used to» più «-ing» è «essere abituato a»." },
    ],
    d: { s: "Racconti a un'amica una disavventura.", l: [
      ["A", "You look exhausted. What happened?", "Hai l'aria distrutta. Che cosa è successo?"],
      ["B", "You'll never guess. I was about to leave when the lights went out.", "Non indovinerai mai. Stavo per uscire quando è andata via la luce."],
      ["A", "Oh no! In the whole building?", "Oh no! In tutto il palazzo?"],
      ["B", "That's what I thought, but it turned out I hadn't paid the bill.", "Così pensavo, ma è venuto fuori che non avevo pagato la bolletta."],
      ["A", "You're joking! So what did you do?", "Stai scherzando! E allora che cosa hai fatto?"],
      ["B", "I had dinner by candlelight. Looking back, it was quite nice.", "Ho cenato a lume di candela. Ripensandoci, è stato piuttosto bello."],
    ] },
  },
  {
    id: 'c1-4', lv: 'C1', t: 'Dare enfasi',
    note: "L'italiano sposta le parole, l'inglese sposta l'accento. «I didn't say HE stole it» e «I didn't say he STOLE it» dicono due cose diverse. Quando vuoi colpire davvero, usa «What I need is…», «It was… who…» o l'inversione: «Never have I…».",
    p: [
      ["What I really need is a holiday.", "Quello di cui ho davvero bisogno è una vacanza.", "Piccola pausa dopo «is», poi tutto il peso su «holiday»."],
      ["It was my brother who told me.", "È stato mio fratello a dirmelo.", "Accento forte su «brother»."],
      ["Never have I seen such a mess.", "Non ho mai visto un tale disordine.", "Con «never» all'inizio il verbo si inverte, come in una domanda."],
      ["I do understand, but I still disagree.", "Capisco, davvero, ma continuo a non essere d'accordo.", "«Do» qui è pieno e accentato: rafforza il verbo."],
      ["Not only is it cheaper, but it's also better.", "Non solo costa meno, ma è anche migliore.", "Dopo «not only» si inverte: «is it», non «it is»."],
      ["The more I practise, the easier it gets.", "Più mi esercito, più diventa facile.", "Il motto di questa app."],
    ],
    x: [
      { q: "Hardly ___ down when the phone rang.", o: ["had I sat", "I had sat", "I sat"], why: "Con hardly, never e rarely in testa c'è l'inversione." },
      { q: "«I didn't say YOU broke it.» Il peso su YOU suggerisce che…", o: ["l'ha rotto qualcun altro", "non si è rotto", "non l'ho detto io"], why: "L'accento mette in contrasto proprio quella parola: non tu, un altro." },
      { l: "The sooner we leave, the better.", q: "Che cosa vuole?", o: ["Partire il prima possibile", "Restare ancora un po'", "Partire al momento giusto"], why: "«The… the…» più comparativo: prima è, meglio è." },
    ],
    d: { s: "Discussione accesa, ma civile, sul trasloco dell'ufficio.", l: [
      ["A", "So you're against the new office?", "Quindi sei contrario al nuovo ufficio?"],
      ["B", "Not at all. What worries me is the timing.", "Per niente. Quello che mi preoccupa sono i tempi."],
      ["A", "But it was you who wanted to move quickly.", "Ma eri tu che volevi traslocare in fretta."],
      ["B", "I did say that, but things have changed.", "È vero, l'ho detto, ma le cose sono cambiate."],
      ["A", "Honestly, the sooner we move, the better.", "Sinceramente, prima traslochiamo, meglio è."],
      ["B", "I do understand, but I still think we should wait.", "Capisco, davvero, ma penso ancora che dovremmo aspettare."],
    ] },
  },
];

// Suoni difficili per chi parla italiano. pairs: coppie che cambiano per un solo suono.
export const SOUNDS = [
  { id: 'th', sym: 'th', ipa: '/θ/', t: 'think, three', err: "Molti italiani dicono «tink» o «fink».",
    how: "Metti la punta della lingua tra i denti, appena fuori. Soffia l'aria senza usare la voce: devi sentire un fruscio, non uno scoppio.",
    w: [["think", "pensare"], ["three", "tre"], ["month", "mese"], ["birthday", "compleanno"]],
    pairs: [["three", "tree"], ["thank", "tank"], ["theme", "team"], ["thought", "taught"]], s: ["I think it's Thursday the thirteenth.", "Credo che sia giovedì tredici."] },
  { id: 'dh', sym: 'th', ipa: '/ð/', t: 'this, mother', err: "Spesso diventa una «d»: «dis», «moder».",
    how: "Stessa posizione, lingua tra i denti, ma accendi la voce. Se tocchi la gola devi sentirla vibrare.",
    w: [["this", "questo"], ["mother", "madre"], ["weather", "tempo atmosferico"], ["together", "insieme"]],
    pairs: [["they", "day"], ["then", "den"], ["those", "doze"], ["there", "dare"]], s: ["My mother and father live together with my brother.", "Mia madre e mio padre vivono con mio fratello."] },
  { id: 'h', sym: 'h', ipa: '/h/', t: 'house, happy', err: "In italiano la «h» è muta, in inglese no: senza, «hungry» diventa «angry».",
    how: "Appanna un vetro con il fiato: quello è il suono. Nessuna gola raschiata, solo aria. Fanno eccezione hour, honest, honour e heir, con la «h» muta.",
    w: [["house", "casa"], ["happy", "felice"], ["behind", "dietro"], ["hungry", "affamato"]],
    pairs: [["hair", "air"], ["heat", "eat"], ["hill", "ill"], ["hold", "old"]], s: ["He hopes his house is behind the hill.", "Spera che la sua casa sia dietro la collina."] },
  { id: 'i', sym: 'i', ipa: '/ɪ/ /iː/', t: 'ship, sheep', err: "L'italiano ha una sola «i», l'inglese due. Così «live» diventa «leave».",
    how: "Per «sheep» allunga la i e sorridi. Per «ship» rilassa la bocca: è breve, quasi a metà strada verso la «e».",
    w: [["ship", "nave"], ["sheep", "pecora"], ["busy", "occupato"], ["people", "persone"]],
    pairs: [["ship", "sheep"], ["live", "leave"], ["fill", "feel"], ["sit", "seat"]], s: ["Please sit in this seat for a minute.", "Prego, si sieda a questo posto un minuto."] },
  { id: 'ae', sym: 'a', ipa: '/æ/ /ʌ/', t: 'cat, cut', err: "Per un italiano sono la stessa «a».",
    how: "Per «cat» apri bene la bocca, tra la «a» e la «e». Per «cut» la bocca resta quasi chiusa e il suono è corto, come una «a» detta senza impegno.",
    w: [["cat", "gatto"], ["cut", "tagliare"], ["money", "soldi"], ["happy", "felice"]],
    pairs: [["cat", "cut"], ["bag", "bug"], ["fan", "fun"], ["ran", "run"]], s: ["My uncle has a black cat and some ducks.", "Mio zio ha un gatto nero e delle anatre."] },
  { id: 'e', sym: 'a', ipa: '/æ/ /e/', t: 'bad, bed', err: "«Bad» detto con la «e» italiana diventa «bed», letto.",
    how: "In «bed» la «e» è quella normale. In «bad» abbassa di più la mandibola: devi sentire la bocca che si apre.",
    w: [["bad", "cattivo"], ["bed", "letto"], ["family", "famiglia"], ["friend", "amico"]],
    pairs: [["bad", "bed"], ["pan", "pen"], ["sand", "send"], ["bag", "beg"]], s: ["That man had a bad dream in bed.", "Quell'uomo ha fatto un brutto sogno a letto."] },
  { id: 'o', sym: 'o', ipa: '/əʊ/ /ɒ/', t: 'note, not', err: "«Don't» e «won't» detti con la «o» italiana si capiscono male.",
    how: "In «note» la o si muove: comincia al centro della bocca e si chiude verso la «u». In «not» è corta, aperta e ferma.",
    w: [["home", "casa"], ["don't", "non (fare)"], ["phone", "telefono"], ["not", "non"]],
    pairs: [["note", "not"], ["road", "rod"], ["goat", "got"], ["won't", "want"]], s: ["I don't know if Joe is going home alone.", "Non so se Joe torna a casa da solo."] },
  { id: 'schwa', sym: 'ə', ipa: '/ə/', t: 'about, teacher', err: "Gli italiani pronunciano piena ogni vocale. In inglese quelle senza accento quasi spariscono.",
    how: "È il suono più frequente dell'inglese: bocca rilassata, un «eh» appena accennato. Dai tutta l'energia alla sillaba accentata e lascia cadere le altre.",
    w: [["about", "circa, riguardo a"], ["teacher", "insegnante"], ["problem", "problema"], ["banana", "banana"]],
    x: [
      { l: "comfortable", q: "Quante sillabe senti in «comfortable»?", o: ["Tre", "Quattro", "Cinque"], why: "Si dice CÀMF-tə-bl: la parte «or» sparisce." },
      { l: "photograph", q: "Dov'è l'accento in «photograph»?", o: ["PHO-to-graph", "pho-TO-graph", "pho-to-GRAPH"], why: "Ma attenzione: in «photographer» si sposta su TO." },
      { l: "vegetable", q: "Quante sillabe senti in «vegetable»?", o: ["Tre", "Quattro", "Cinque"], why: "VÈG-tə-bl." },
    ], s: ["The teacher and the doctor are from America.", "L'insegnante e il medico vengono dall'America."] },
  { id: 'ed', sym: '-ed', ipa: '/t/ /d/ /ɪd/', t: 'worked, wanted', err: "«Work-ed» in due sillabe è uno degli errori italiani più riconoscibili.",
    how: "Dopo un suono sordo (k, p, s, sh, ch, f) è una «t»: worked. Dopo un suono sonoro è una «d»: lived. Solo dopo «t» e «d» si aggiunge una sillaba: wanted.",
    w: [["worked", "lavorato"], ["lived", "vissuto"], ["wanted", "voluto"], ["stopped", "fermato"]],
    x: [
      { l: "asked", q: "Come finisce «asked»?", o: ["con «t»", "con «d»", "con una sillaba in più"], why: "Dopo la «k» sorda: una «t», e la parola resta di una sillaba." },
      { l: "needed", q: "Come finisce «needed»?", o: ["con una sillaba in più", "con «t»", "con «d»"], why: "Il verbo finisce in «d»: serve una sillaba in più, need-id." },
      { l: "played", q: "Come finisce «played»?", o: ["con «d»", "con «t»", "con una sillaba in più"], why: "Dopo una vocale c'è la voce: «d»." },
    ], s: ["I worked, cooked, cleaned and waited.", "Ho lavorato, cucinato, pulito e aspettato."] },
  { id: 'fin', sym: 'k|g', ipa: '/k/ /g/', t: 'back, bag', err: "In italiano le parole finiscono quasi sempre in vocale: così «bag» diventa «bagghe».",
    how: "Chiudi la parola sulla consonante e fermati lì. Un trucco: davanti a b, d, g, v la vocale è più lunga, davanti a p, t, k, f è più corta.",
    w: [["big", "grande"], ["good", "buono"], ["job", "lavoro"], ["book", "libro"]],
    pairs: [["back", "bag"], ["right", "ride"], ["bet", "bed"], ["dock", "dog"]], s: ["Bob had a big red bag on his back.", "Bob aveva una grande borsa rossa sulla schiena."] },
  { id: 'w', sym: 'w', ipa: '/w/ /v/', t: 'west, vest', err: "La «w» non è una «v»: «wine» non è «vine», la vite.",
    how: "Per la «w» arrotonda le labbra come per dare un bacio e aprile di scatto; i denti non toccano nulla. Per la «v» i denti toccano il labbro, come in italiano.",
    w: [["water", "acqua"], ["work", "lavoro"], ["village", "paese"], ["quiet", "silenzioso"]],
    pairs: [["west", "vest"], ["worse", "verse"], ["wine", "vine"], ["went", "vent"]], s: ["We were very well on Wednesday.", "Mercoledì stavamo molto bene."] },
  { id: 'ng', sym: 'ng', ipa: '/ŋ/', t: 'thing, sing', err: "Spesso si aggiunge una «g» o una vocale: «singh», «goinghe».",
    how: "È la «n» di «banco»: il fondo della lingua tocca il palato e l'aria esce dal naso. Fermati lì, senza far scoppiare la «g».",
    w: [["morning", "mattina"], ["song", "canzone"], ["long", "lungo"], ["nothing", "niente"]],
    pairs: [["thin", "thing"], ["kin", "king"], ["sin", "sing"], ["son", "sung"]], s: ["I'm going shopping in the morning.", "Domattina vado a fare la spesa."] },
  { id: 's', sym: 's', ipa: '/s/ /z/', t: 'ice, eyes', err: "«Smile» e «snow» in bocca italiana cominciano spesso con il ronzio di «sbaglio»: «zmile».",
    how: "All'inizio di smile, snow e slow la «s» è sorda, come in «sole»: un serpente. Alla fine di eyes, plays e is invece ronza, come in «rosa» detto al Nord: un'ape.",
    w: [["smile", "sorriso"], ["snow", "neve"], ["slow", "lento"], ["easy", "facile"]],
    pairs: [["ice", "eyes"], ["price", "prize"], ["place", "plays"], ["rice", "rise"]], s: ["She smiles when it snows in small towns.", "Sorride quando nevica nei paesini."] },
  { id: 'mute', sym: 'k', ipa: 'mute', t: 'know, listen', err: "L'inglese non si legge come si scrive. Molte lettere sono lì solo per tradizione.",
    how: "Le più comuni: «k» davanti a «n» (know), «w» davanti a «r» (write), «b» dopo «m» (climb), «l» in walk, talk, could, «t» in listen e castle.",
    w: [["know", "sapere"], ["write", "scrivere"], ["listen", "ascoltare"], ["walk", "camminare"]],
    x: [
      { l: "island", q: "Quale lettera è muta in «island»?", o: ["la s", "la l", "la d"], why: "Si dice ÀI-lənd." },
      { l: "climb", q: "Quale lettera è muta in «climb»?", o: ["la b", "la l", "la m"], why: "Fa rima con «time»." },
      { l: "receipt", q: "Quale lettera è muta in «receipt»?", o: ["la p", "la c", "la t"], why: "Si dice ri-SÌT: è lo scontrino." },
    ], s: ["I know you should listen, not talk.", "So che dovresti ascoltare, non parlare."] },
];

// Test iniziale: quattro domande per livello. Con almeno tre giuste si passa al livello seguente.
export const TEST = {
  A1: [
    { q: "She ___ my sister.", o: ["is", "are", "am"] },
    { q: "___ you like coffee?", o: ["Do", "Are", "Does"] },
    { q: "There ___ two chairs in the kitchen.", o: ["are", "is", "have"] },
    { l: "My brother lives in London.", q: "Ascolta. Che cosa ha detto?", o: ["Mio fratello vive a Londra", "Mia madre vive a Londra", "Mio fratello parte per Londra"] },
  ],
  A2: [
    { q: "I ___ to the beach last Sunday.", o: ["went", "go", "have gone"] },
    { q: "This bag is ___ than that one.", o: ["cheaper", "more cheap", "cheapest"] },
    { q: "We ___ dinner when he arrived.", o: ["were having", "are having", "have"] },
    { l: "The train leaves at a quarter to nine.", q: "Ascolta. A che ora parte il treno?", o: ["8:45", "9:15", "9:45"] },
  ],
  B1: [
    { q: "I've lived in this house ___ 2010.", o: ["since", "for", "from"] },
    { q: "If I have time, I ___ you tonight.", o: ["will call", "would call", "called"] },
    { q: "The man ___ lives next door is a doctor.", o: ["who", "which", "whose"] },
    { l: "I didn't use to like fish, but now I do.", q: "Ascolta. Che cosa dice del pesce?", o: ["Ora gli piace", "Non gli è mai piaciuto", "Una volta gli piaceva"] },
  ],
  B2: [
    { q: "If I ___ earlier, I wouldn't have missed the bus.", o: ["had left", "would have left", "left"] },
    { q: "She's used to ___ up early.", o: ["getting", "get", "got"] },
    { q: "He denied ___ the money.", o: ["taking", "to take", "take"] },
    { l: "He must have forgotten about the meeting.", q: "Ascolta. Che cosa pensa chi parla?", o: ["Che di sicuro se ne è dimenticato", "Che deve dimenticarsene", "Che non può dimenticarsene"] },
  ],
  C1: [
    { q: "Not until I got home ___ that I'd lost my phone.", o: ["did I realise", "I realised", "I did realise"] },
    { q: "It's high time we ___ a decision.", o: ["made", "make", "will make"] },
    { q: "I wouldn't put it ___ him to lie about it.", o: ["past", "on", "over"] },
    { l: "I could do without all this paperwork.", q: "Ascolta. Che cosa intende?", o: ["Ne farebbe volentieri a meno", "Sa farlo senza aiuto", "Potrebbe farlo anche senza documenti"] },
  ],
};

// ---- voci: E (Emma) per frasi e parole, G (George) per l'interlocutore ----
export function clip(voice, text) {
  let h = 0x811c9dc5;
  for (const c of voice + '|' + text) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return 'voci/' + h.toString(16).padStart(8, '0') + '.m4a';
}

export function allClips() {
  const m = new Map();
  const add = (v, t) => m.set(clip(v, t), { voice: v, text: t });
  const ex = x => x && x.forEach(e => e.l && add('E', e.l));
  for (const l of LESSONS) {
    l.p.forEach(p => add('E', p[0])); ex(l.x);
    l.d.l.forEach(([w, t]) => add(w === 'A' ? 'G' : 'E', t));
  }
  for (const s of SOUNDS) {
    s.w.forEach(w => add('E', w[0])); (s.pairs || []).flat().forEach(w => add('E', w));
    add('E', s.s[0]); ex(s.x);
  }
  Object.values(TEST).forEach(ex);
  return m;
}

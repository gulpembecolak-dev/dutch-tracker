/* ============================================================
   Leesplan — Gülpembe's scriptie reading plan
   Gebaseerd op /Users/admin/Desktop/THESIS/LEESPLAN.md
   Regel: max 10 pagina's per dag · ~1 uur/dag
   Start: vrijdag 15 mei 2026 = dag 1
   ============================================================ */

const START_DATE = new Date(2026, 4, 15); // mei = month 4 (0-indexed)
const WEEKDAYS = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
const MONTHS_NL = ['jan.', 'feb.', 'mrt.', 'apr.', 'mei', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];

function fmtDate(dayNumber) {
  const d = new Date(START_DATE.getTime() + (dayNumber - 1) * 86400000);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS_NL[d.getMonth()]}`;
}

function chunks(totalPages, perDay = 10, startPage = 1) {
  const out = [];
  let p = startPage;
  while (p <= totalPages) {
    const end = Math.min(p + perDay - 1, totalPages);
    out.push([p, end]);
    p = end + 1;
  }
  return out;
}

/* ----------- plan secties (in volgorde) ----------- */
const SECTIONS = [
  // ====== FASE 1: Fundament (Schön) ======
  {
    phase: 1, theme: 'Fundament — Schön',
    book: 'reflective practitioner - schon.pdf',
    chunks: [[1, 8]],
    prompts: [
      'Wat verstaat Schön onder "reflection-in-action"? Schrijf in 3-4 zinnen je eerste begrip in eigen woorden.',
    ],
  },
  {
    phase: 1, theme: 'Fundament — Schön 1992',
    book: 'Schon1992_Article_DesigningAsReflectiveConversat.pdf',
    chunks: chunks(25),
    prompts: [
      'Schön beschrijft ontwerpen als een "gesprek met materiaal". Wat is voor jou het materiaal waarmee je het vaakst spreekt?',
      'Beschrijf één moment uit een eigen ontwerp waar een schets of model je iets terugzei dat je niet had voorzien.',
      'Hoe verandert Schöns metafoor wanneer het "materiaal" door AI gegenereerd wordt? Eerste gedachten — dit is een mogelijke scriptie-zin.',
    ],
  },
  {
    phase: 1, theme: 'Fundament — NL methodologie',
    book: '236-YSK.pdf',
    chunks: [[1, 4]],
    prompts: [
      'Welke Nederlandse termen werken voor Schöns ideeën? Maak een lijstje: NL-equivalenten voor reflection-in-action, back-talk, reframing.',
    ],
  },

  // ====== FASE 2: AI als partner / materiaal ======
  {
    phase: 2, theme: 'Nicenboim — Designing-with AI',
    book: 'Designing-with_AI_FINAL.pdf',
    chunks: chunks(200),
    prompts: [
      'Vat dit deel in 3 zinnen — wat is Nicenboim\'s centrale claim hier?',
      'Welke term wil je onthouden? Schrijf hem op + Nederlandse vertaling.',
      'Wat is "more-than-human design" in je eigen woorden? Geef één voorbeeld uit je praktijk.',
      'Welk citaat raakt je vandaag? Schrijf het over + paginanummer.',
      'Welk verschil zie je tussen Nicenboim\'s "designing-with" en Schöns "reflective conversation"?',
      'Welke pagina was vandaag het lastigst? Wat blokkeerde je begrip?',
      'Welk concept zou je vandaag aan een klasgenoot uitleggen — en hoe?',
      'Beschrijf hoe Nicenboim onderzoek doet. Past haar methode bij jouw apparaat-idee?',
      'Wat zou je vandaag aan Nicenboim willen vragen?',
      'Geef een eigen voorbeeld dat haar argument zou bevestigen of nuanceren.',
    ],
  },
  {
    phase: 2, theme: 'Nicenboim — propositions',
    book: 'Nicenboim-Designing-with-AI-PhD.pdf',
    chunks: chunks(12),
    prompts: [
      'De 12 stellingen. Welke 3 zou jij ook ondertekenen? Welke één is je het meest oneens? Waarom?',
      'Schrijf je eigen stelling (1 zin) in dezelfde toon — over jouw apparaat-idee.',
    ],
  },
  {
    phase: 2, theme: 'Birk 2024 — Designer\'s stance',
    book: 'Birk 2024 — Designer\'s Stance toward Generative AI (CHI)',
    chunks: chunks(15),
    prompts: [
      'Welke "stance" past het meest bij jou — instrumenteel, kritisch, partner-relationeel? Argumenteer kort.',
      'Hoe verschilt Birks framing van Nicenboim\'s? Welke neem jij over?',
    ],
  },
  {
    phase: 2, theme: 'Harbers — AI als ontwerpmateriaal',
    book: 'Harbers-Verantwoord-ontwerp-AI.pdf',
    chunks: chunks(30),
    prompts: [
      'Harbers spreekt over AI als ontwerpmateriaal. Welk fysiek materiaal lijkt er het meest op — klei, water, glas, taal? Waarom?',
      'Welke Nederlandse term uit Harbers wil je gebruiken in je scriptie?',
      'Geef een eigen voorbeeld waarin AI zich gedroeg als een "materiaal met eigen wil".',
    ],
  },

  // ====== FASE 3: Kritische tegenstem ======
  {
    phase: 3, theme: 'Hicks — ChatGPT Is Bullshit',
    book: 'Hicks 2024 — ChatGPT Is Bullshit',
    chunks: chunks(12),
    prompts: [
      'Hicks gebruikt Frankfurt\'s "bullshit". Past dat woord bij jouw ervaring met AI-output? Waarom wel/niet?',
      'Welk punt van Hicks zou je zelf in je scriptie willen overnemen?',
    ],
  },
  {
    phase: 3, theme: 'Birhane — Values Encoded (FAccT)',
    book: 'Birhane 2021 — Values Encoded in ML Research',
    chunks: chunks(15),
    prompts: [
      'Birhane stelt dat ML-papers waarden coderen die ze niet noemen. Welke "verborgen waarde" zie je in een tool die je dagelijks gebruikt?',
      'Wat is haar zwakste argument? Geef één tegenvoorbeeld.',
    ],
  },
  {
    phase: 3, theme: 'Birhane — LAION audit',
    book: 'Birhane 2021 — Multimodal Datasets Audit (LAION)',
    chunks: chunks(30),
    prompts: [
      'Welke specifieke bevinding uit de audit schokt je het meest? Waarom?',
      'Hoe verandert dit jouw kijk op AI-beeldgeneratie tools (Midjourney, Recraft)?',
      'Schrijf één regel die je vanaf nu wil volgen in je eigen praktijk op basis van deze tekst.',
    ],
  },
  {
    phase: 3, theme: 'Stikker — Het Internet Is Stuk',
    book: 'MarleenStikker-HetInternetIsStuk.pdf',
    chunks: chunks(260),
    prompts: [
      'Welke gedachte van Stikker raakt je vandaag het meest? Schrijf het op + bladzijde.',
      'Welk parallel zie je tussen het probleem dat Stikker beschrijft (2010s internet) en het AI-tijdperk?',
      'Wat zou Stikker over generatieve AI zeggen, denk je? Speculeer in 3 zinnen.',
      'Welke "macht" die Stikker noemt herken je in een tool die je gebruikt?',
      'Een Nederlands woord/uitdrukking uit dit deel dat je wil onthouden.',
      'Schrijf een korte tegenstem op een uitspraak die je vandaag las.',
      'Wat zou Stikker een ontwerpstudent in 2026 willen meegeven?',
    ],
  },
  {
    phase: 3, theme: 'Rasch — Frictie (leesfragment)',
    book: 'frictie.pdf',
    chunks: chunks(24),
    prompts: [
      'Rasch betoogt dat we frictie nodig hebben. Beschrijf één recent ontwerpproces waarin wrijving je werk verbeterde.',
      'Beschrijf één moment waarin gladheid (AI doet het voor je) je werk juist verzwakte.',
      'Hoe bouw je in een AI-workflow bewust tegenwicht? Drie concrete voorstellen.',
    ],
  },

  // ====== FASE 4: Technische basis (skim ok) ======
  {
    phase: 4, theme: 'Vaswani — Attention Is All You Need',
    book: 'Vaswani 2017 — Attention Is All You Need (skim: abstract + 1+3)',
    chunks: chunks(15),
    prompts: [
      'Skim-mode: vat in eigen woorden samen wat "attention" doet, alsof je het aan een ontwerpstudent uitlegt.',
      'Welke metafoor uit ontwerpen helpt om transformers te begrijpen?',
    ],
  },
  {
    phase: 4, theme: 'Rombach — Latent Diffusion',
    book: 'Rombach 2022 — Latent Diffusion (Stable Diffusion paper)',
    chunks: chunks(25),
    prompts: [
      'Een latent space — hoe zou jij dit in 2 zinnen aan een 1GDM-student uitleggen?',
      'Wat is het verschil tussen pixel-ruimte en latent-ruimte denken?',
      'Welke implicatie heeft "diffusion in latent space" voor ontwerpers?',
    ],
  },
  {
    phase: 4, theme: 'Bommasani — Foundation Models',
    book: 'Bommasani 2021 — Foundation Models (skim relevante secties)',
    chunks: chunks(200),
    prompts: [
      'Skim-modus: zoek vandaag één sectie die specifiek over design / society raakt. Citeer + paginanummer.',
      'Welke aanname in dit rapport voelt achterhaald in 2026?',
      'Een eigen voorbeeld dat hun definitie van "foundation model" zou bevestigen.',
      'Welke "downstream risk" geldt voor ontwerpers?',
      'Wat zou je uit dit rapport willen citeren in je inleiding?',
      'Een term uit dit deel waarvan je een Nederlandse vertaling zoekt.',
    ],
  },
  {
    phase: 4, theme: 'Yin — Multimodal Foundation Models Survey',
    book: 'Yin 2023 — Multimodal Foundation Models Survey',
    chunks: chunks(70),
    prompts: [
      'Welke modaliteit (tekst, beeld, audio, etc.) speelt in jouw apparaat-idee?',
      'Een citaat over multimodale interactie + paginanummer.',
      'Welke aanpak uit dit overzicht past het dichtst bij jouw idee?',
      'Wat ontbreekt volgens jou in dit overzicht?',
    ],
  },

  // ====== FASE 5: Apparaat-tools ======
  {
    phase: 5, theme: 'Ha — Sketch-RNN',
    book: 'Ha 2017 — Sketch-RNN',
    chunks: chunks(12),
    prompts: [
      'Co-tekenen: een AI die met je meeschetst. Hoe verschilt dit van een AI die voor je schetst?',
      'Welke beperking van Sketch-RNN zou jij in jouw apparaat oplossen?',
    ],
  },
  {
    phase: 5, theme: 'Zhang — ControlNet',
    book: 'Zhang 2023 — ControlNet',
    chunks: chunks(15),
    prompts: [
      'ControlNet conditioneert generatie op een schets/diepte/pose. Welk type conditie zou jij in jouw apparaat willen?',
      'Wat is het verschil tussen "controleren" en "samenwerken met" AI? Welke kant zit ControlNet?',
    ],
  },
  {
    phase: 5, theme: 'Pan — DragGAN',
    book: 'Pan 2023 — DragGAN',
    chunks: chunks(10),
    prompts: [
      'Directe manipulatie: jij sleept een punt, AI volgt. Voelt dit als "ontwerpen" of als "regisseren"?',
    ],
  },
  {
    phase: 5, theme: 'Shi — DragDiffusion',
    book: 'Shi 2024 — DragDiffusion',
    chunks: chunks(15),
    prompts: [
      'Vergelijk met DragGAN: wat is er beter? Wat is er verloren?',
      'Welke gebruikerservaring zou jouw apparaat kunnen leren van DragDiffusion?',
    ],
  },
  {
    phase: 5, theme: 'Xing — DiffSketcher',
    book: 'Xing 2023 — DiffSketcher',
    chunks: chunks(10),
    prompts: [
      'Tekst-naar-vectorschets — jouw exacte gebied. Wat zou je in jouw apparaat anders doen?',
    ],
  },
  {
    phase: 5, theme: 'Wang — PromptCharm',
    book: 'Wang 2024 — PromptCharm (mixed-initiative)',
    chunks: chunks(15),
    prompts: [
      'Mixed-initiative: wie begint, wie volgt? Hoe zit dat in jouw apparaat?',
      'Welk PromptCharm-element zou je overnemen? Welk weglaten?',
    ],
  },

  // ====== FASE 6: HCI co-creativity ======
  {
    phase: 6, theme: 'Compton — Casual Creators',
    book: 'Compton 2015 — Casual Creators (ICCC)',
    chunks: chunks(10),
    prompts: [
      'Zou jouw apparaat een "casual creator" zijn volgens Compton\'s definitie? Argumenteer.',
    ],
  },
  {
    phase: 6, theme: 'Zamfirescu — Why Johnny Can\'t Prompt',
    book: 'Zamfirescu 2023 — Why Johnny Can\'t Prompt',
    chunks: chunks(15),
    prompts: [
      'Sterk empirisch bewijs dat prompts alleen niet werken. Citeer 1 bevinding + bladzijde.',
      'Hoe versterkt dit jouw "multi-modal apparaat" argument?',
    ],
  },
  {
    phase: 6, theme: 'Wu — AI Chains',
    book: 'Wu 2022 — AI Chains',
    chunks: chunks(15),
    prompts: [
      'Decompositie van AI-interactie. Hoe zou jouw apparaat zo\'n keten kunnen ondersteunen?',
      'Welke stap in een chain zou jij visueel laten gebeuren in plaats van talig?',
    ],
  },
  {
    phase: 6, theme: 'Suh — Sensecape',
    book: 'Suh 2023 — Sensecape (ruimtelijke LLM-interface)',
    chunks: chunks(15),
    prompts: [
      'Ruimtelijke organisatie van AI-output. Past dit bij jouw apparaat-denken?',
      'Welke ruimtelijke metafoor zou jij gebruiken voor je apparaat?',
    ],
  },
  {
    phase: 6, theme: 'Jiao — Creativity Support with LLMs',
    book: 'Jiao 2024 — Creativity Support with LLMs',
    chunks: chunks(15),
    prompts: [
      'Schrijf-context, maar overdraagbaar naar visueel. Welke methode uit Jiao zou je toepassen op je eigen user-study?',
      'Wat is een meetbare uitkomst die jij voor jouw apparaat zou willen weten?',
    ],
  },

  // ====== FASE 7: Synthese & frontier ======
  {
    phase: 7, theme: 'Park — Generative Agents',
    book: 'Park 2023 — Generative Agents',
    chunks: chunks(20),
    prompts: [
      'Simulacra van mensen. Wat is voor jou het verschil met visuele co-creatie?',
      'Welk element uit Park\'s simulatie zou jij kritisch tegenover plaatsen?',
    ],
  },
  {
    phase: 7, theme: 'Bubeck — Sparks of AGI',
    book: 'Bubeck 2023 — Sparks of AGI (skim, lees om te bekritiseren)',
    chunks: chunks(150),
    prompts: [
      'Welk voorbeeld in Bubeck\'s paper overschat AI? Argumenteer.',
      'Welke claim zou je in je scriptie expliciet weerleggen?',
      'Wat is een tegenexperiment dat Bubeck\'s bewering zou ondergraven?',
      'Hoe positioneer jij je tegenover het AGI-frame?',
      'Een citaat uit Bubeck dat laat zien hoe verwachtingen worden gemaakt.',
    ],
  },

  // ====== FASE 8: Nederlandse taallaag ======
  {
    phase: 8, theme: 'Duursma — Machines met verbeeldingskracht',
    book: 'Duursma-Machines-met-verbeeldingskracht.pdf',
    chunks: chunks(108),
    prompts: [
      'Een Nederlands begrip uit Duursma dat je wil gebruiken in je scriptie.',
      'Wat zou Duursma vandaag (2026) anders schrijven dan in 2019?',
      'Vergelijk Duursma\'s toon met Stikker\'s. Welke voelt waarheidsgetrouwer?',
      'Een eigen voorbeeld uit 2026 dat Duursma\'s argument versterkt of zwakt.',
      'Welke claim is historisch achterhaald, welke is nog steeds raak?',
    ],
  },
  {
    phase: 8, theme: 'Beeldcultuur Amsterdam',
    book: 'beeldcultuur amsterdam.pdf',
    chunks: chunks(30),
    prompts: [
      'Hoe past de Antwerpse beeldcultuur in dit kader? Geef één eigen observatie.',
      'Welke "zachte waarde" van beeldcultuur kan AI volgens jou niet vatten?',
      'Een NL-uitdrukking uit dit deel die je wil onthouden.',
    ],
  },
  {
    phase: 8, theme: 'Creativiteit & datavisualisaties',
    book: 'creatvivteit data visulitaties.pdf',
    chunks: chunks(35),
    prompts: [
      'Een datavisualisatie die je recent zag — kun je hem nu anders analyseren?',
      'Verschil tussen "data tonen" en "een verhaal vertellen met data" — geef voorbeelden.',
      'Welk hoofdstuk-idee versterkt jouw apparaat-argument?',
      'Een term/woord uit dit deel om te bewaren.',
    ],
  },
  {
    phase: 8, theme: 'AI in Hoger Onderwijs',
    book: 'AI IN HOGER ONDERWIJS.pdf',
    chunks: chunks(19),
    prompts: [
      'Hoe verschilt jouw opleiding in 2026 van wat dit document beschrijft?',
      'Een aanbeveling uit dit rapport die je AP Hogeschool zou willen voorleggen.',
    ],
  },
];

/* ----------- flatten naar dagelijkse entries ----------- */
let _dayNum = 0;
const _trackerData = [];
for (const section of SECTIONS) {
  for (let i = 0; i < section.chunks.length; i++) {
    _dayNum++;
    const [from, to] = section.chunks[i];
    const promptIdx = i % section.prompts.length;
    const pageRange = from === to ? `p. ${from}` : `p. ${from}-${to}`;
    _trackerData.push({
      day: _dayNum,
      date: fmtDate(_dayNum),
      week: Math.ceil(_dayNum / 7),
      theme: `Fase ${section.phase} · ${section.theme}`,
      read: `${section.book}, ${pageRange}`,
      write: section.prompts[promptIdx],
    });
  }
}

export const trackerData = _trackerData;

(() => {
  'use strict';

  const STORAGE_KEY = 'ecoquest-progress-v2';
  const LEGACY_KEYS = ['ecoquest-demo', 'ecoquest-profile'];
  const THEME_KEY = 'ecoquest-theme';
  const XP_PER_LOGGED_ITEM = 10;
  const QUIZ_XP_PER_QUESTION = 10;
  const QUIZ_FINISH_BONUS = 20;
  const CO2E_PER_REUSE_ACTION_KG = 0.1;

  const missions = [
    { id: 1, title: 'Bottle to bloom', category: 'REUSE', emoji: '🪴', color: '#e9f8e8', time: '15 min', xp: 40, desc: 'Give an empty plastic bottle a second life as a cheerful planter.', materials: ['Clean plastic bottle', 'Scissors (ask an adult for help)', 'Soil and a small plant'], steps: ['Rinse and dry the bottle.', 'With adult help, cut it in half and smooth the edges.', 'Add soil, plant a seedling, and decorate your planter.'] },
    { id: 2, title: 'Paper sorting pro', category: 'RECYCLE', emoji: '📦', color: '#e5f8fd', time: '5 min', xp: 25, desc: 'Learn what belongs in the paper recycling bin.', materials: ['A few clean paper items', 'Your local recycling guide'], steps: ['Separate clean paper and cardboard.', 'Remove plastic wrap, tape, and food residue.', 'Check local rules before putting items in the bin.'] },
    { id: 3, title: 'Glass jar glow-up', category: 'REUSE', emoji: '✨', color: '#fff7d8', time: '20 min', xp: 50, desc: 'Turn a clean jar into a desk organizer or pencil cup.', materials: ['Clean glass jar', 'Paint or ribbon (optional)', 'Pens or art supplies'], steps: ['Remove the label and wash the jar.', 'Decorate the outside with paint or ribbon.', 'Use it to organize pencils or small supplies.'] },
    { id: 4, title: 'Sorting squad quiz', category: 'LEARN', emoji: '🧠', time: '3 min', xp: 30, desc: 'Test your knowledge of everyday waste sorting.', materials: ['Curiosity'], steps: ['Answer five quick sorting questions.', 'Read each helpful explanation.', 'Try again to build your eco streak.'] },
    { id: 5, title: 'Cardboard caddy', category: 'REUSE', emoji: '✂️', color: '#fff0df', time: '25 min', xp: 45, desc: 'Build a simple organizer from a sturdy cardboard box.', materials: ['Clean cardboard box', 'Ruler', 'Child-safe scissors', 'Decorating supplies'], steps: ['Choose a small, clean box.', 'Ask an adult to help trim it to size.', 'Decorate and use it to sort small items.'] },
    { id: 6, title: 'Spot the e-waste', category: 'LEARN', emoji: '🔋', color: '#fff0f2', time: '5 min', xp: 25, desc: 'Find out why old electronics need special drop-off points.', materials: ['A device you no longer use', 'A trusted adult'], steps: ['List old batteries and electronics at home.', 'Do not put batteries in regular trash.', 'Ask an adult to find an approved collection point.'] },
    { id: 7, title: 'Scrap paper mini art', category: 'REUSE', emoji: '🎨', color: '#f1edff', time: '12 min', xp: 35, desc: 'Use clean paper offcuts to make a collage or bookmark.', materials: ['Clean paper scraps', 'Glue stick', 'Cardboard offcut'], steps: ['Gather clean scraps and a piece of cardboard.', 'Arrange the scraps into a picture or pattern.', 'Glue them down and let the project dry.'] },
  ];

  const questions = [
    { id: 'jar-rinse', q: 'What should you do before recycling a food jar?', options: ['Rinse out leftover food', 'Put it in a plastic bag', 'Break it into pieces', 'Nothing at all'], answer: 0, why: 'A quick rinse helps keep food residue from contaminating recyclable materials.' },
    { id: 'battery', q: 'Where should a used household battery go?', options: ['Regular trash', 'An approved battery drop-off', 'Paper recycling', 'Compost'], answer: 1, why: 'Batteries need special handling. Ask an adult about local collection points.' },
    { id: 'cardboard', q: 'What is a good first step before recycling cardboard?', options: ['Soak it in water', 'Remove plastic tape if practical', 'Paint it', 'Put food inside'], answer: 1, why: 'Keeping cardboard clean and removing excess tape helps it get processed.' },
    { id: 'refill', q: 'Which choice can help reduce waste?', options: ['Use a refillable bottle', 'Buy extra packaging', 'Throw away reusable items', 'Mix all recycling together'], answer: 0, why: 'A refillable bottle can help avoid single-use packaging.' },
    { id: 'local-rules', q: 'Why can recycling rules differ between places?', options: ['Facilities accept different materials', 'Recycling is random', 'Labels are always wrong', 'Bins are decorative'], answer: 0, why: 'Local facilities use different sorting systems, so check local guidance.' },
  ];

  const samples = [
    { id: 'sample-bottle', name: 'Plastic bottle', category: 'Plastic', emoji: '🧴' },
    { id: 'sample-paper', name: 'Paper and cardboard', category: 'Cardboard', emoji: '📦' },
    { id: 'sample-jar', name: 'Glass jar', category: 'Glass', emoji: '🫙' },
    { id: 'sample-can', name: 'Metal can', category: 'Metal', emoji: '🥫' },
    { id: 'sample-food', name: 'Food scraps', category: 'Organic waste', emoji: '🍌' },
    { id: 'sample-battery', name: 'Old battery', category: 'Electronic waste', emoji: '🔋' },
  ];

  // Sale prices are deliberately broad demo estimates, not quotes or guarantees.
  const productsByCategory = {
    Plastic: [
      { id: 'bottle-planter', name: 'Self-watering bottle planter', detail: 'Use a clean PET bottle and cotton wick; ask an adult to help with any cutting.', steps: ['Wash and dry a clean plastic bottle.', 'Ask an adult to cut it into two sections and smooth every cut edge.', 'Thread a cotton wick through the bottle top, then place that top upside down in the bottom section.', 'Add water below the wick and potting soil above it; plant a seed or small plant.'], low: 120, high: 300 },
      { id: 'bottle-caddy', name: 'Desk pen caddy', detail: 'Cover a clean bottle section with paper or fabric; an adult should smooth the cut edge.', steps: ['Wash and dry the bottle.', 'Ask an adult to cut it to the height you want and safely cover the rim.', 'Wrap the outside with paper or fabric and attach it with glue.', 'Let it dry fully, then use it for pens or art supplies.'], low: 80, high: 200 },
      { id: 'bottle-drip', name: 'Slow-drip garden helper', detail: 'Reuse a clean bottle to water a garden slowly; no sale value is guaranteed.', steps: ['Wash and dry the bottle and remove its cap.', 'Ask an adult to make a few tiny holes in the cap.', 'Fill the bottle with water, replace the cap, and place it upside down near a garden plant.', 'Check the water flow and keep the bottle away from walkways.'], low: 100, high: 250 },
    ],
    Paper: [
      { id: 'paper-notebook', name: 'Hand-bound recycled notebook', detail: 'Combine clean paper offcuts with a decorated cover and simple binding.', steps: ['Collect clean sheets and trim them to the same size with adult help.', 'Fold the sheets in half and place a reused cardboard cover around them.', 'Ask an adult to punch two or three holes along the folded edge.', 'Thread string through the holes, tie it securely, and decorate the cover.'], low: 250, high: 500 },
      { id: 'paper-cards', name: 'Handmade greeting-card set', detail: 'Make a small set from clean paper scraps; add a simple envelope.', steps: ['Choose clean, dry paper scraps and flatten them.', 'Fold sturdy paper into card shapes; ask an adult to help with cutting if needed.', 'Decorate the front with paper shapes or drawings.', 'Make simple envelopes from clean paper and bundle the cards together.'], low: 100, high: 250 },
      { id: 'paper-seedpots', name: 'Seed-starting paper pots', detail: 'Fold clean, uncoated paper into small biodegradable seed pots.', steps: ['Use clean, uncoated paper and a small cup as a form.', 'Wrap the paper around the cup, fold the bottom closed, and slide the cup out.', 'Fill the paper pot with soil and add a seed.', 'Set the pot in a tray and water gently; plant the paper pot in soil when ready.'], low: 80, high: 200 },
    ],
    Cardboard: [
      { id: 'cardboard-organizer', name: 'Decorated desk organizer', detail: 'Turn sturdy clean cardboard into a small pen or stationery holder.', steps: ['Choose a clean, sturdy box and measure the compartments you want.', 'Ask an adult to cut the box or cardboard inserts to size.', 'Glue the dividers in place and let the glue dry completely.', 'Cover the outside with clean paper or fabric and use it for stationery.'], low: 100, high: 300 },
      { id: 'cardboard-giftbox', name: 'Reusable gift-box set', detail: 'Trim, fold, and decorate clean cardboard with adult help for cutting.', steps: ['Flatten a clean cardboard box and sketch a simple box net.', 'Ask an adult to cut along the outline and score fold lines.', 'Fold the sides and secure tabs with glue or reusable paper ties.', 'Decorate with paper scraps and let it dry before using.'], low: 150, high: 350 },
      { id: 'cardboard-dividers', name: 'Drawer divider set', detail: 'Measure and fit clean cardboard dividers for a small drawer.', steps: ['Measure the inside of the drawer.', 'Ask an adult to cut clean cardboard strips to fit.', 'Cut small slots halfway through the strips so they slide together.', 'Fit the dividers into a grid and adjust until they sit snugly.'], low: 100, high: 250 },
    ],
    Glass: [
      { id: 'glass-storage', name: 'Decorated storage jar', detail: 'Clean the jar and decorate the outside; only use undamaged glass.', steps: ['Check that the jar has no cracks or sharp chips; ask an adult to handle it.', 'Remove the label and wash the jar and lid.', 'Decorate only the outside with ribbon, paper, or paint.', 'Let decorations dry fully and use the jar for dry supplies.'], low: 150, high: 350 },
      { id: 'glass-planter', name: 'Small jar propagation vase', detail: 'Use a clean, unchipped jar to root a plant cutting in water.', steps: ['Choose a clean jar with no cracks or chips.', 'Fill it partway with clean water.', 'Place a suitable plant cutting in the jar with its leaves above the water.', 'Set it somewhere with suitable light and refresh the water regularly.'], low: 200, high: 450 },
      { id: 'glass-brushcup', name: 'Paintbrush or pencil holder', detail: 'Use a clean, uncracked jar as a desk organizer.', steps: ['Ask an adult to inspect the jar for chips or cracks.', 'Remove the label and wash and dry it.', 'Decorate the outside if you like, keeping the rim clear.', 'Use it to hold clean paintbrushes, pens, or pencils.'], low: 120, high: 300 },
    ],
    Metal: [
      { id: 'metal-pencilcup', name: 'Covered pencil cup', detail: 'An adult must inspect and safely cover every sharp rim before use.', steps: ['Ask an adult to check that the can is clean and has no sharp or rusty edges.', 'Have the adult cover or safely finish the rim; do not touch a cut edge.', 'Decorate the outside with paper or fabric.', 'Use it only after the adult confirms it is safe.'], low: 120, high: 280 },
      { id: 'metal-planter', name: 'Small tin planter', detail: 'Use only a clean tin with its sharp rim safely covered by an adult.', steps: ['Ask an adult to inspect and safely finish the rim and make drainage holes.', 'Wash and dry the tin.', 'Add a small amount of gravel and potting soil.', 'Plant a small herb or flower and place it on a tray.'], low: 180, high: 400 },
      { id: 'metal-caddy', name: 'Small desk caddy', detail: 'Join clean tins only with adult help and safe, covered edges.', steps: ['Collect clean tins and ask an adult to check every rim.', 'Have the adult cover all edges and join the tins with a safe adhesive.', 'Let the adhesive cure as directed.', 'Decorate the outside and use it for desk supplies.'], low: 200, high: 500 },
    ],
    'Organic waste': [
      { id: 'organic-compost', name: 'Finished sifted compost (per kg)', detail: 'This is a longer project: compost suitable plant scraps fully and safely first. Do not sell unfinished waste.', steps: ['Use a ventilated compost bin with an adult’s help.', 'Layer suitable plant scraps with dry leaves or shredded uncoated paper; skip meat, dairy, and oily food.', 'Keep it slightly moist and turn it regularly with gloves.', 'Wait until it is dark, crumbly, and no longer smells like fresh scraps; sift it before use.'], low: 25, high: 80 },
      { id: 'organic-seedkit', name: 'Compost-and-seed starter pot', detail: 'Use fully finished compost with a clean paper pot and suitable seeds.', steps: ['Make a small pot from clean, uncoated paper.', 'Fill it with fully finished, sifted compost.', 'Add a suitable seed and water gently.', 'Keep the pot in a tray and follow the seed packet’s growing instructions.'], low: 80, high: 200 },
    ],
    Textiles: [
      { id: 'textile-tote', name: 'Reusable fabric tote', detail: 'Stitch clean fabric scraps or an old shirt into a sturdy bag with adult supervision.', steps: ['Wash and dry a sturdy old shirt or clean fabric pieces.', 'Ask an adult to cut two matching panels and two handle strips.', 'With adult supervision, sew the side and bottom seams and attach the handles.', 'Turn the bag right-side out and check that the seams hold before carrying light items.'], low: 750, high: 1500 },
      { id: 'textile-pouch', name: 'Patchwork zip pouch', detail: 'Join clean fabric offcuts; an adult should help with needles and zippers.', steps: ['Wash and dry clean fabric offcuts.', 'Arrange the scraps into two matching panels and stitch them together.', 'Ask an adult to help attach a zipper and close the side seams.', 'Check the zipper moves freely and remove loose threads.'], low: 250, high: 700 },
      { id: 'textile-patches', name: 'Decorative fabric patch set', detail: 'Cut clean scraps into simple patches; ask an adult to help with sharp tools.', steps: ['Wash and dry clean fabric scraps.', 'Draw a few simple shapes and ask an adult to cut them out.', 'Fold or stitch the edges so they do not fray.', 'Use fabric glue or supervised sewing to attach each patch to a bag or notebook cover.'], low: 100, high: 300 },
    ],
    'Electronic waste': [],
    'Mixed waste': [],
  };

  const categoryDetails = {
    Plastic: { emoji: '🧴', reuse: ['Try a safe planter or desk organizer craft.', 'Check whether the item is clean and sturdy before reusing it.'], recycle: 'Empty and rinse it if needed. Check your local program because accepted plastic types vary.', safety: 'Do not cut plastic without adult help; cut edges can be sharp.' },
    Paper: { emoji: '📄', reuse: ['Use the clean side for notes or crafts.', 'Make a paper collage from offcuts.'], recycle: 'Keep paper clean and dry. Check local rules for coated or laminated paper.', safety: 'Avoid handling paper contaminated with chemicals or unknown substances.' },
    Cardboard: { emoji: '📦', reuse: ['Make a simple organizer or art project.', 'Flatten and save a sturdy box for storage.'], recycle: 'Keep it dry, remove excess tape where practical, and flatten it. Follow local rules.', safety: 'Ask an adult for help trimming thick cardboard.' },
    Glass: { emoji: '🫙', reuse: ['Use a clean jar for storage or as a pencil holder.', 'Remove labels and decorate the outside.'], recycle: 'Empty and rinse it. Local programs may accept only certain glass items.', safety: 'Never use cracked glass; let an adult handle broken glass.' },
    Metal: { emoji: '🥫', reuse: ['A clean can can become a pencil cup if an adult checks the rim.', 'Use the item for a supervised craft.'], recycle: 'Empty and rinse it, then check local sorting instructions.', safety: 'Can edges can be sharp. Ask an adult to inspect and handle them.' },
    'Organic waste': { emoji: '🍌', reuse: ['Ask whether food scraps can go into a home or community compost.', 'Use only compost systems that accept the specific scraps.'], recycle: 'Food scraps usually need a local organics or compost program; check local rules.', safety: 'Wash hands after handling food scraps. Do not compost meat unless your system allows it.' },
    'Electronic waste': { emoji: '🔋', reuse: ['If it still works, ask an adult about donating or repairing it.', 'Keep it aside for an approved collection point.'], recycle: 'Take batteries and electronics to an approved collection location; do not put batteries in regular trash.', safety: 'Do not open, charge, or handle leaking batteries or damaged electronics. Get an adult.' },
    Textiles: { emoji: '👕', reuse: ['Repair, repurpose, or donate clean wearable fabric.', 'Use a clean offcut for a simple craft.'], recycle: 'Textile drop-off options vary; check a local reuse or collection program.', safety: 'Avoid fabric contaminated with chemicals or unknown materials.' },
    'Mixed waste': { emoji: '♻️', reuse: ['Check if any part can be safely reused.', 'Separate materials only when it is safe and practical.'], recycle: 'This looks like mixed material in the demo. Check local sorting guidance before disposal.', safety: 'Ask an adult if the item is sharp, leaking, electronic, or unfamiliar.' },
  };

  const ecoCreatures = [
    { id: 'plastic', name: 'Plastip', kind: 'Plastic', hint: 'Meet a clean bottle or sturdy plastic container.', color: '#48c7d4', accent: '#ffe27a', body: 'M72 22 Q93 22 93 42 L89 94 Q87 108 65 108 L43 108 Q33 105 36 90 L42 43 Q43 24 57 24 Z', detail: '<path d="M51 24V15h26v9M47 47h39"/><path d="M33 57l-12 13 13 8m57-21 13 13-12 8"/>' },
    { id: 'glass', name: 'Jarlight', kind: 'Glass', hint: 'Discover a clean jar or glass container.', color: '#8c83f6', accent: '#b7fff0', body: 'M50 24 Q50 18 64 18 Q78 18 78 24 L78 35 Q93 48 90 77 Q87 106 64 110 Q41 106 38 77 Q35 48 50 35 Z', detail: '<path d="M50 25h28M47 43h34M29 65h10m50 0h10"/><path d="M54 82q10 9 20 0"/>' },
    { id: 'paper', name: 'Foldleaf', kind: 'Paper & Cardboard', hint: 'Find clean paper, a box, or cardboard scraps.', color: '#f7b94b', accent: '#fff3bc', body: 'M64 17 93 45 83 94 64 111 42 94 34 46Z', detail: '<path d="m64 18-2 38 30-11M62 56 42 94m20-38 21 38M47 66l17 10 17-10"/><path d="M32 50 20 43m76 7 12-7"/>' },
    { id: 'organic', name: 'Compostle', kind: 'Organic & Compost', hint: 'Explore fruit or vegetable scraps for composting.', color: '#72c76b', accent: '#f5d87d', body: 'M64 34 C31 34 31 62 36 85 Q41 108 64 108 Q87 108 92 85 C97 62 97 34 64 34Z', detail: '<path d="M63 36C45 15 52 8 63 18c10-15 22-9 9 8M39 49q-18-20-23-3 8 14 23 10m50-7q18-20 23-3-8 14-23 10"/><path d="M55 82q9 8 18 0"/>' },
    { id: 'metal', name: 'Tincanopy', kind: 'Metal', hint: 'Spot a clean can or other recyclable metal item.', color: '#f28667', accent: '#ffd978', body: 'M41 30 Q64 18 87 30 L89 91 Q64 111 39 91Z', detail: '<path d="M42 32q22 15 44 0M40 89q24 15 48 0M47 51h34"/><path d="m33 54-11 12 13 9m60-21 11 12-13 9"/>' },
    { id: 'ewaste', name: 'Voltbud', kind: 'E-Waste', hint: 'Learn the safe way to handle an old battery or device.', color: '#8d72e8', accent: '#8bf2d0', body: 'M43 30 Q43 23 53 23 H75 Q85 23 85 30 V92 Q85 103 74 103 H54 Q43 103 43 92Z', detail: '<path d="M56 23v-8h16v8M64 42 52 67h12l-5 21 18-29H65Z"/><path d="M32 51h11m42 0h11"/>' },
    { id: 'wonder', name: 'Wonderloom', kind: 'Upcycle Wonder', hint: 'Complete a reuse project to awaken this rare spirit.', color: '#ed78a1', accent: '#ffe37a', body: 'M64 15 76 36 100 30 94 53 113 68 91 80 94 105 68 97 52 114 43 90 18 88 32 67 19 47 46 44Z', detail: '<path d="M48 61q16-13 32 0M50 79q14 15 28 0M64 48v-7m-17 48-8 8m42-8 8 8"/>' },
  ];
  const creatureForCategory = { Plastic: 'plastic', Glass: 'glass', Paper: 'paper', Cardboard: 'paper', 'Organic waste': 'organic', Metal: 'metal', 'Electronic waste': 'ewaste', Textiles: 'wonder', 'Mixed waste': 'wonder', Upcycle: 'wonder' };
  const creatureThresholds = [1, 3, 6];
  const today = () => new Date().toISOString().slice(0, 10);
  const makeDefaults = () => ({ name: '', avatar: '🍓', xp: 0, streak: 1, lastVisit: today(), completedMissions: [], missionDates: {}, scanHistory: [], legacyScans: 0, recycledItemKeys: [], quizRuns: [], xpRewardedQuestions: [], quizFinishRewarded: false, xpHistory: [], actionHistory: [], ecoDex: {}, claimedRadarSpots: [] });
  function loadState() {
    let raw = null;
    try {
      raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) for (const key of LEGACY_KEYS) { raw = JSON.parse(localStorage.getItem(key) || 'null'); if (raw) break; }
    } catch { raw = null; }
    const base = makeDefaults();
    if (!raw) return base;
    const migrated = { ...base, ...raw };
    migrated.name = typeof migrated.name === 'string' ? migrated.name.slice(0, 30) : '';
    migrated.avatar = typeof migrated.avatar === 'string' ? migrated.avatar : '🍓';
    migrated.xp = Number.isFinite(Number(migrated.xp)) ? Math.max(0, Number(migrated.xp)) : 0;
    migrated.streak = Number.isFinite(Number(migrated.streak)) ? Math.max(1, Number(migrated.streak)) : 1;
    migrated.completedMissions = Array.isArray(raw.completedMissions) ? raw.completedMissions.map(Number) : (Array.isArray(raw.done) ? raw.done.map(Number) : []);
    migrated.missionDates = raw.missionDates && typeof raw.missionDates === 'object' ? raw.missionDates : {};
    migrated.scanHistory = Array.isArray(raw.scanHistory) ? raw.scanHistory : [];
    migrated.recycledItemKeys = Array.isArray(raw.recycledItemKeys) ? raw.recycledItemKeys : [];
    migrated.legacyScans = typeof raw.scans === 'number' ? raw.scans : Math.max(0, Number(raw.legacyScans) || 0);
    migrated.quizRuns = Array.isArray(raw.quizRuns) ? raw.quizRuns : [];
    migrated.xpRewardedQuestions = Array.isArray(raw.xpRewardedQuestions) ? raw.xpRewardedQuestions : (Array.isArray(raw.quizQuestionRewards) ? raw.quizQuestionRewards.map(i => questions[i]?.id).filter(Boolean) : []);
    migrated.quizFinishRewarded = Boolean(raw.quizFinishRewarded ?? raw.quizFinished);
    migrated.xpHistory = Array.isArray(raw.xpHistory) ? raw.xpHistory : [];
    migrated.actionHistory = Array.isArray(raw.actionHistory) ? raw.actionHistory : [];
    migrated.ecoDex = raw.ecoDex && typeof raw.ecoDex === 'object' && !Array.isArray(raw.ecoDex) ? raw.ecoDex : {};
    migrated.claimedRadarSpots = Array.isArray(raw.claimedRadarSpots) ? [...new Set(raw.claimedRadarSpots.filter(id => ['litter-loop', 'sort-stop', 'upcycle-bounty'].includes(id)))] : [];
    const last = migrated.lastVisit;
    if (last && last !== today()) {
      const gap = Math.round((Date.parse(today()) - Date.parse(last)) / 86400000);
      migrated.streak = gap === 1 ? migrated.streak + 1 : 1;
      migrated.lastVisit = today();
    } else if (!last) migrated.lastVisit = today();
    return migrated;
  }

  let state = loadState();
  let currentPage = 'home';
  let assistantOpen = false;
  const assistantMessages = [];
  let missionFilter = 'ALL';
  let missionSearch = '';
  let quizIndex = 0;
  let quizChoice = null;
  let quizCorrect = 0;
  let quizFinished = false;
  let leaderboardMode = 'week';
  let radarPosition = null;
  let radarStatus = 'Demo Neighborhood is ready. Nearby pins are simulated for play.';
  let lastSpiritCatch = null;
  let cameraStream = null;
  let previewUrl = '';
  let cameraMessage = '';
  let lastScanId = null;
  let hideScanResult = false;

  const $ = selector => document.querySelector(selector);
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { toast('Browser storage is unavailable; progress may not persist.'); } };
  const showName = () => state.name.trim() || 'eco explorer';
  const levelInfo = () => {
    const levels = [['Eco Seedling', 0], ['Eco Explorer', 200], ['Green Guardian', 500], ['Earth Champion', 1000], ['Eco Legend', 1800]];
    let index = 0;
    levels.forEach((entry, i) => { if (state.xp >= entry[1]) index = i; });
    return { name: levels[index][0], floor: levels[index][1], next: levels[index + 1]?.[1] ?? levels[index][1], number: index + 1 };
  };
  function getCreatureProgress(id) {
    const value = state.ecoDex[id];
    const sources = value && Array.isArray(value.sources) ? value.sources : [];
    return { sources: [...new Set(sources.filter(source => typeof source === 'string'))] };
  }
  function backfillEcoDex() {
    const add = (creatureId, source) => {
      if (!source || !ecoCreatures.some(item => item.id === creatureId)) return;
      const progress = getCreatureProgress(creatureId);
      if (!progress.sources.includes(source)) progress.sources.push(source);
      state.ecoDex[creatureId] = progress;
    };
    state.scanHistory.filter(scan => scan.logged && scan.sourceKey).forEach(scan => add(creatureForCategory[scan.category] || 'wonder', scan.sourceKey));
    state.actionHistory.filter(action => action.type === 'reuse' && action.sourceKey).forEach(action => add('wonder', action.sourceKey));
    state.completedMissions.forEach(id => {
      const mission = missions.find(item => item.id === Number(id));
      if (!mission || mission.category === 'LEARN') return;
      const title = mission.title.toLowerCase();
      const category = title.includes('bottle') ? 'Plastic' : title.includes('glass') ? 'Glass' : title.includes('cardboard') ? 'Cardboard' : title.includes('paper') ? 'Paper' : null;
      if (category) add(creatureForCategory[category], `mission:${mission.id}`);
      if (mission.category === 'REUSE') add('wonder', `mission:${mission.id}`);
    });
  }
  backfillEcoDex();
  function creatureStage(count) { return count >= creatureThresholds[2] ? 3 : count >= creatureThresholds[1] ? 2 : count >= creatureThresholds[0] ? 1 : 0; }
  function recordCreatureCapture(category, sourceKey) {
    const id = creatureForCategory[category] || 'wonder';
    const creature = ecoCreatures.find(item => item.id === id);
    const progress = getCreatureProgress(id);
    if (progress.sources.includes(sourceKey)) return null;
    const beforeStage = creatureStage(progress.sources.length);
    progress.sources.push(sourceKey);
    const stage = creatureStage(progress.sources.length);
    state.ecoDex[id] = progress;
    const bonus = 5 + (beforeStage === 0 ? 10 : 0) + (stage > beforeStage ? (stage === 2 ? 10 : stage === 3 ? 20 : 0) : 0);
    awardXP(bonus, `${creature.name} discovery`);
    return { creature, stage, beforeStage, count: progress.sources.length, xp: bonus };
  }
  function creatureArtwork(creature, stage = 0) {
    const unknown = stage === 0;
    const aura = stage >= 3 ? '<circle class="creature-aura" cx="64" cy="64" r="55"/><path class="creature-crown" d="m48 28 5-12 11 9 11-9 5 12"/>' : stage === 2 ? '<path class="creature-aura" d="M28 47q-10 17 0 34m72-34q10 17 0 34"/><path class="creature-spark" d="m27 32 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM100 29l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>' : '';
    return `<svg class="creature-svg stage-${stage} ${unknown ? 'unknown' : ''}" viewBox="0 0 128 128" role="img" aria-label="${unknown ? 'Unknown eco-creature silhouette' : `${creature.name}, evolution stage ${stage}`}">${aura}<path class="creature-body" d="${creature.body}"/><g class="creature-detail">${creature.detail}</g><ellipse class="creature-eye" cx="55" cy="64" rx="3.2" ry="4.4"/><ellipse class="creature-eye" cx="73" cy="64" rx="3.2" ry="4.4"/><path class="creature-smile" d="M57 76q7 6 14 0"/></svg>`;
  }
  function ecoDexPage() {
    const caught = ecoCreatures.filter(item => creatureStage(getCreatureProgress(item.id).sources.length) > 0).length;
    const totalCaptures = ecoCreatures.reduce((sum, item) => sum + getCreatureProgress(item.id).sources.length, 0);
    const cards = ecoCreatures.map(creature => {
      const count = getCreatureProgress(creature.id).sources.length;
      const stage = creatureStage(count);
      const threshold = stage === 0 ? creatureThresholds[0] : stage === 1 ? creatureThresholds[1] : creatureThresholds[2];
      const stageNames = ['Mysterious', 'Sprout', 'Grove', 'Guardian'];
      const next = stage < 3 ? `${count}/${threshold} discoveries to ${stageNames[stage + 1]}` : 'Fully evolved · Eco Guardian';
      return `<article class="dex-card ${stage ? 'discovered' : 'undiscovered'}" style="--creature-color:${creature.color};--creature-accent:${creature.accent}"><div class="dex-art">${creatureArtwork(creature, stage)}<span class="dex-stage">${stage ? `STAGE ${stage}` : 'UNKNOWN'}</span></div><div class="dex-info"><div class="eyebrow">${stage ? escapeHTML(creature.kind.toUpperCase()) : 'HIDDEN SPECIES'}</div><h3>${stage ? escapeHTML(creature.name) : '???'}</h3><p>${stage ? `${escapeHTML(creature.kind)} spirit · ${stageNames[stage]}` : escapeHTML(creature.hint)}</p><div class="dex-progress"><span style="width:${stage === 3 ? 100 : Math.min(100, count / threshold * 100)}%"></span></div><small>${next}</small>${stage ? `<button class="secondary-button" data-page="scanner">Find another encounter</button>` : `<button class="secondary-button" data-page="scanner">Discover this spirit</button>`}</div></article>`;
    }).join('');
    return `${pageHead('YOUR ECO-CREATURE COLLECTION', 'Eco-Dex', 'Discover eco-spirits by scanning, sorting, and completing reuse projects.')}<div class="dex-summary"><div><strong>${caught}<span> / ${ecoCreatures.length}</span></strong><small>spirits discovered</small></div><div><strong>${totalCaptures}</strong><small>unique encounters</small></div><div class="dex-summary-tip">✨ New item categories unlock spirits. Discoveries from the same item only count once.</div></div><div class="dex-grid">${cards}</div><div class="notice dex-hint">Capture progress is saved on this device. Stage 1 appears on discovery; stages 2 and 3 evolve after 3 and 6 unique encounters.</div>`;
  }

  const radarSpots = [
    { id: 'litter-loop', name: 'Litter Encounter', kind: 'Spot a loose recyclable', icon: '🧴', xp: 25, category: 'Plastic', x: 25, y: 35, meters: 120, color: 'coral' },
    { id: 'sort-stop', name: 'Recycling Drop-off', kind: 'Practice paper sorting', icon: '📦', xp: 30, category: 'Cardboard', x: 68, y: 29, meters: 280, color: 'blue' },
    { id: 'upcycle-bounty', name: 'Upcycle Bounty', kind: 'Try a reuse project', icon: '✨', xp: 40, category: 'Upcycle', x: 52, y: 72, meters: 450, color: 'gold' },
  ];
  function distanceBetween(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLon = (b.lon - a.lon) * rad;
    const part = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 6371000 * 2 * Math.atan2(Math.sqrt(part), Math.sqrt(1 - part));
  }
  function spotDistance(spot) {
    if (!radarPosition) return spot.meters;
    const bearing = (spot.x * 3 + spot.y * 2) * Math.PI / 180;
    const distance = spot.meters;
    const lat = radarPosition.lat + (distance * Math.cos(bearing)) / 111320;
    const lon = radarPosition.lon + (distance * Math.sin(bearing)) / (111320 * Math.max(.2, Math.cos(radarPosition.lat * Math.PI / 180)));
    return Math.round(distanceBetween(radarPosition, { lat, lon }));
  }
  function radarPage() {
    const pins = radarSpots.map(spot => `<button class="radar-pin ${spot.color} ${state.claimedRadarSpots.includes(spot.id) ? 'claimed' : ''}" data-radar-select="${spot.id}" style="left:${spot.x}%;top:${spot.y}%" aria-label="${escapeHTML(spot.name)}, ${spotDistance(spot)} meters away">${spot.icon}</button>`).join('');
    const cards = radarSpots.map(spot => {
      const claimed = state.claimedRadarSpots.includes(spot.id);
      return `<article class="radar-drop ${spot.color}"><div class="radar-drop-icon">${spot.icon}</div><div class="radar-drop-copy"><div class="eyebrow">${spotDistance(spot)} m · ${radarPosition ? 'SIMULATED NEAR YOU' : 'DEMO NEIGHBORHOOD'}</div><h3>${escapeHTML(spot.name)}</h3><p>${escapeHTML(spot.kind)} · +${spot.xp} XP</p></div><button class="${claimed ? 'secondary-button' : 'primary'}" data-radar-claim="${spot.id}" ${claimed ? 'disabled' : ''}>${claimed ? 'Claimed ✓' : 'Simulate walk & check in'}</button></article>`;
    }).join('');
    return `${pageHead('NEARBY ECO ADVENTURES', 'Eco-Radar', 'Find playful nearby drops and collect bonus encounters.')}<section class="radar-panel panel"><div class="radar-heading"><div><span class="radar-live-dot"></span><b>${radarPosition ? 'GPS-centered demo radar' : 'Demo Neighborhood'}</b><p id="radarStatus" role="status">${escapeHTML(radarStatus)}</p></div><button class="secondary-button" id="useLocation">${radarPosition ? 'Refresh location' : 'Use my location'}</button></div><div class="radar-map"><div class="radar-ring ring-one"></div><div class="radar-ring ring-two"></div><div class="radar-ring ring-three"></div><div class="radar-center">📍<small>YOU</small></div>${pins}<span class="radar-map-label">${radarPosition ? 'SIMULATED DROPS · SESSION ONLY' : 'DEMO MAP · NO LOCATION NEEDED'}</span></div><div class="radar-map-legend"><span>✦ Simulated activity spots</span><span>Distances are approximate</span></div></section><div class="radar-list-heading"><div><div class="eyebrow">EXPLORE AND COLLECT</div><h2>Nearby drops</h2></div><span>${state.claimedRadarSpots.length}/${radarSpots.length} claimed</span></div><div class="radar-drop-list">${cards}</div><div class="notice radar-note">Eco-Radar spots are demo activities, not verified recycling sites or reports of real litter. Location access is optional; coordinates stay in memory for this browser session and are never saved.</div>`;
  }
  function toast(message) {
    const root = $('#toastRoot');
    if (!root) return;
    root.innerHTML = `<div class="toast" role="status">${escapeHTML(message)}</div>`;
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => { root.innerHTML = ''; }, 2600);
  }
  function setTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#151d21' : '#fff9ef');
    const toggle = $('#themeToggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(next === 'dark'));
      toggle.setAttribute('aria-label', `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`);
      toggle.title = `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`;
      toggle.querySelector('.theme-icon').textContent = next === 'dark' ? '☀' : '☾';
      toggle.querySelector('.theme-label').textContent = next === 'dark' ? 'Light' : 'Dark';
    }
    if (persist) { try { localStorage.setItem(THEME_KEY, next); } catch { /* theme still works for this tab */ } }
  }
  function initTheme() {
    let stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch { /* use a sensible default */ }
    const requested = new URLSearchParams(location.search).get('theme');
    const system = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(stored || (requested === 'dark' || requested === 'light' ? requested : system), false);
  }
  function awardXP(amount, source) {
    const points = Math.max(0, Number(amount) || 0);
    if (!points) return;
    state.xp += points;
    state.xpHistory.push({ date: today(), amount: points, source });
    save();
  }
  function isComplete(id) { return state.completedMissions.includes(Number(id)); }
  function completeMission(id) {
    const mission = missions.find(item => item.id === Number(id));
    if (!mission) return;
    if (isComplete(id)) { toast('Quest already completed — nice work!'); return; }
    state.completedMissions.push(mission.id);
    state.missionDates[mission.id] = today();
    state.actionHistory.push({ date: today(), type: mission.category === 'REUSE' ? 'reuse' : mission.category === 'RECYCLE' ? 'sorting-learning' : 'learning', title: mission.title, itemCount: mission.category === 'REUSE' ? 1 : 0 });
    if (mission.category !== 'LEARN') {
      const title = mission.title.toLowerCase();
      const category = title.includes('bottle') ? 'Plastic' : title.includes('glass') ? 'Glass' : title.includes('cardboard') ? 'Cardboard' : title.includes('paper') ? 'Paper' : null;
      if (category) recordCreatureCapture(category, `mission:${mission.id}`);
      if (mission.category === 'REUSE') recordCreatureCapture('Upcycle', `mission:${mission.id}`);
    }
    awardXP(mission.xp, `Mission: ${mission.title}`);
    $('#modalRoot').innerHTML = '';
    render();
    toast(`Quest complete! +${mission.xp} XP 🌱`);
  }
  function openMission(id) {
    const mission = missions.find(item => item.id === Number(id));
    if (!mission) return;
    $('#modalRoot').innerHTML = `<div class="modal" id="modalBg"><article class="modal-card" role="dialog" aria-modal="true" aria-labelledby="missionTitle"><button class="close" id="closeModal" aria-label="Close quest">✕</button><div class="mission-emoji" style="background:${mission.color || '#f1edff'};width:60px;height:60px;font-size:30px">${mission.emoji}</div><div class="eyebrow" style="margin-top:12px">${mission.category} QUEST</div><h2 id="missionTitle">${escapeHTML(mission.title)}</h2><p>${escapeHTML(mission.desc)}</p><div class="eyebrow">◷ ${mission.time}　⚡ ${mission.xp} XP　🌱 EASY</div><h4>What you’ll need</h4><ul>${mission.materials.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul><h4>Your steps</h4><ol>${mission.steps.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol><div class="notice">🛡 Ask an adult for help with scissors, sharp edges, batteries, or anything unsafe.</div><button class="primary" id="completeMission" style="width:100%;margin-top:13px" ${isComplete(id) ? 'disabled' : ''}>${isComplete(id) ? 'Quest completed ✓' : 'Mark quest complete ✓'}</button></article></div>`;
    $('#closeModal').onclick = closeModal;
    $('#modalBg').onclick = event => { if (event.target.id === 'modalBg') closeModal(); };
    $('#completeMission').onclick = () => completeMission(id);
  }
  function closeModal() { $('#modalRoot').innerHTML = ''; }
  function pageHead(kicker, title, description) { return `<div class="heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${description}</p></div></div>`; }
  function stat(icon, value, label, note, color) { return `<div class="stat"><div class="ico ${color}">${icon}</div><div><b>${value}</b><span>${label}</span><small>${note}</small></div></div>`; }
  function missionRow(mission) { return `<button class="mission-row" data-mission="${mission.id}"><span class="mission-emoji" style="background:${mission.color || '#f1edff'}">${mission.emoji}</span><span class="mission-info"><b>${escapeHTML(mission.title)}</b><small>${mission.category.toLowerCase()} · ${mission.time}</small></span><span class="reward">${isComplete(mission.id) ? '✓ Done' : '⚡ ' + mission.xp + ' XP'}</span></button>`; }
  function missionCard(mission) { return `<button class="quest" data-mission="${mission.id}"><div class="quest-art" style="background:${mission.color || '#f1edff'}"><span>${mission.emoji}</span><span class="tag">${mission.category}${isComplete(mission.id) ? ' · DONE' : ''}</span></div><div class="quest-body"><small>◷ ${mission.time}　⚡ ${mission.xp} XP</small><h3>${escapeHTML(mission.title)}</h3><p>${escapeHTML(mission.desc)}</p><div class="row-bottom"><span>${isComplete(mission.id) ? 'Completed quest' : 'Easy quest'}</span><b>View quest　›</b></div></div></button>`; }
  function homePage() {
    const level = levelInfo();
    const progress = level.next === level.floor ? 100 : Math.min(100, (state.xp - level.floor) / (level.next - level.floor) * 100);
    const reuseCount = state.actionHistory.filter(action => action.type === 'reuse').length;
    return `<div class="heading"><div><div class="eyebrow">YOUR ECO JOURNEY · A FRESH DAY TO GROW</div><h1>Hey, ${escapeHTML(showName())}! ✌️</h1><p>Ready to make today a little greener?</p></div><button class="profile-pill" data-page="profile"><span class="berry">${escapeHTML(state.avatar)}</span><span><b>${level.name}</b><small>Level ${level.number} explorer</small></span></button></div><section class="hero"><div class="hero-copy"><div class="eyebrow">✦ YOUR LITTLE WINS MATTER</div><h2>Small actions,<br>big <em>feel-good</em> energy.</h2><p>You’ve earned <b>${state.xp} XP</b> on your journey so far. Keep going!</p><div class="progress-line"><span>LEVEL UP · ${level.name.toUpperCase()}</span><span>${state.xp} / ${level.next || state.xp} XP</span></div><div class="track"><i style="width:${progress}%"></i></div><button class="primary" data-page="missions">Explore missions　›</button></div><div class="hero-art"><span class="spark">✦</span><div class="hill"></div><div class="hill h2"></div><span class="fruit">🍓</span><span class="plant">🌿</span><span class="artnote">growing greener<br>one quest at a time</span></div></section><div class="stats">${stat('🔎', state.scanHistory.length + state.legacyScans, 'Items explored', 'logged in your journey', 'cblue')}${stat('🌱', state.completedMissions.length, 'Missions done', 'little wins!', 'clime')}${stat('⚡', state.xp, 'Total eco XP', 'leveling up', 'cyellow')}${stat('🔥', state.streak + ' days', 'Daily streak', 'visit again tomorrow', 'cpink')}</div><div class="cols"><section class="panel"><div class="panelhead"><div><div class="eyebrow">YOUR NEXT ADVENTURE</div><h3>Today’s missions</h3></div><button class="link" data-page="missions">See all →</button></div>${missions.filter(m => !isComplete(m.id)).slice(0, 3).map(missionRow).join('') || '<p class="profile-note">All quests complete! Explore a quiz or revisit a project.</p>'}</section><section class="panel scan-card"><div class="eyebrow">CURIOUS ABOUT THAT THING?</div><h3>Give your waste<br>a second look.</h3><p>Use a sample, upload a photo, or try your camera.</p><button class="primary" data-page="scanner">Open waste scanner　›</button></section></div><section class="panel"><div class="panelhead"><div><div class="eyebrow">FRIENDLY COMPETITION</div><h3>Eco explorers 🏆</h3></div><button class="link" data-page="leaderboard">View leaderboard →</button></div>${leaderRows(true)}</section><p class="profile-note">${reuseCount} reuse action${reuseCount === 1 ? '' : 's'} self-reported · scan activity never counts as verified recycling.</p>`;
  }
  function productIdeasMarkup(record) {
    if (record.category === 'Electronic waste') return `<div class="notice product-safety"><b>Skip DIY resale for e-waste.</b> Batteries and electronics can be hazardous. Ask an adult to use an approved repair or e-waste collection service; this demo does not suggest a home-made product or sale price.</div>`;
    if (record.category === 'Mixed waste') return `<div class="notice product-safety">Sort this into a single material first, or correct the category above to see safer product ideas.</div>`;
    const ideas = productsByCategory[record.category] || [];
    if (!ideas.length) return '';
    const previousProduct = ideas.find(idea => idea.id === record.recycledProductId);
    const itemAlreadyUsed = state.recycledItemKeys.includes(record.sourceKey) && !record.recycledProductId;
    const cards = ideas.map(idea => {
      const completed = record.recycledProductId === idea.id;
      const unavailable = Boolean(record.recycledProductId && !completed) || itemAlreadyUsed;
      const action = completed
        ? `<div class="price-unlocked"><b>Project complete ✓</b><strong>Estimated handmade sale price: NPR ${idea.low.toLocaleString('en-NP')}–${idea.high.toLocaleString('en-NP')}</strong><small>Approximate demo range only. Materials, quality, labor, buyer, and location change the real price.</small></div>`
        : unavailable
          ? `<span class="profile-note">This scan’s item is already recorded as ${escapeHTML(previousProduct?.name || 'another project')}.</span>`
          : `<button class="secondary-button" data-product="${idea.id}" data-scan-id="${record.id}">Mark project complete</button><small class="price-after-note">Price estimate appears after you mark it complete.</small>`;
      return `<article class="product-card"><div class="product-title"><span>♻️</span><h5>${escapeHTML(idea.name)}</h5></div><p>${escapeHTML(idea.detail)}</p><details class="product-steps"><summary>How to make it</summary><ol>${idea.steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol></details>${action}</article>`;
    }).join('');
    return `<section class="product-maker"><div class="eyebrow">TURN THIS MATERIAL INTO SOMETHING</div><h4>Products you could make</h4><p class="profile-note">Ideas are based on the selected material label, not image recognition. Complete a project to reveal a rough NPR sale-price range.</p><div class="product-list">${cards}</div><details class="price-references"><summary>How were the sample price ranges chosen?</summary><p>Ranges are rough, unverified student-project estimates, not a guaranteed sale price. Nepal listings include a Jamarko handmade recycled-paper notebook at NPR 450, handmade upcycled bags listed from about NPR 750, and vermicompost examples around NPR 35–80/kg. This app uses those as context; most individual craft ranges are illustrative.</p><div><a href="https://avendi.me/kathmandu/en/lokta-paper" target="_blank" rel="noreferrer">Recycled paper notebook example</a><a href="https://bizdirenepal.com/samsara-creation" target="_blank" rel="noreferrer">Nepal upcycled textile example</a><a href="https://pgstorenepal.com/product-category/garden-agriculture/fertilizers-soil-care/" target="_blank" rel="noreferrer">Compost price examples</a></div></details></section>`;
  }
  function scannerPage() {
    const record = hideScanResult ? null : (state.scanHistory.find(item => item.id === lastScanId) || state.scanHistory[0]);
    lastScanId = record?.id || null;
    const detail = record ? categoryDetails[record.category] || categoryDetails['Mixed waste'] : null;
    const creature = record ? ecoCreatures.find(item => item.id === (creatureForCategory[record.category] || 'wonder')) : null;
    const catchMarkup = record && lastSpiritCatch?.recordId === record.id ? `<div class="spirit-catch" role="status"><span>✨</span><div><b>${escapeHTML(lastSpiritCatch.name)} joined your Eco-Dex!</b><small>${lastSpiritCatch.stage ? `Stage ${lastSpiritCatch.stage} · +${lastSpiritCatch.xp} spirit XP` : 'New encounter recorded'}</small></div><span>🌿</span></div>` : '';
    const resultMarkup = record ? `<div class="result ${lastSpiritCatch?.recordId === record.id ? 'catch-flash' : ''}"><div class="result-top"><span style="font-size:30px">${record.emoji || detail.emoji}</span><span class="result-category">${escapeHTML(record.category)}</span></div><div class="encounter-indicator"><span>✨</span><div><b>Potential encounter · ${escapeHTML(creature.name)}</b><small>Based on the selected label; please confirm the category.</small></div></div>${catchMarkup}<h2>${escapeHTML(record.name)}</h2><p><b>Likely material:</b> ${escapeHTML(record.category)} · <span class="demo">DEMO SUGGESTION</span></p><p class="profile-note">Simulated from your file name or chosen sample; image pixels are not analyzed. No image leaves this browser.</p><h4>Reuse ideas</h4><ul>${detail.reuse.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul><h4>Recycling guidance</h4><p>${escapeHTML(detail.recycle)}</p><div class="notice">🛡 ${escapeHTML(detail.safety)}</div><label class="profile-note" for="correctCat">Correct the category if needed</label><select id="correctCat">${Object.keys(categoryDetails).map(category => `<option ${record.category === category ? 'selected' : ''}>${escapeHTML(category)}</option>`).join('')}</select>${productIdeasMarkup(record)}<div class="result-actions">${record.logged ? `<span class="log-status">${record.rewarded ? '✓ Captured & sorted · XP earned' : '✓ Item explored · no repeat XP'}</span>` : `<button class="primary catch-button" id="logItem">✨ Capture &amp; Sort · +${XP_PER_LOGGED_ITEM} XP</button>`}<button class="secondary-button" id="clearScan">Clear result</button></div><p class="profile-note">Capture records your selected category and sorting activity; it does not verify recycling or disposal.</p></div>` : '<div style="text-align:center;padding:28px 8px;color:var(--text-muted)"><div style="font-size:34px">🔎</div><p>Choose a sample or image to see helpful sorting and reuse tips.</p><p>Capture & Sort records your choice and unlocks the matching spirit.</p></div>';
    return `${pageHead('CURIOUS MINDS, CLEANER PLANET', 'Waste scanner', 'Choose a sample, upload a photo, or use your camera. Demo suggestions are made from the selected item label only.')}<div class="scanner-grid"><section class="panel"><div class="panelhead"><div><div class="eyebrow">STEP 1 · PICK AN ITEM</div><h3>Show us what you found</h3></div></div><input type="file" id="imageFile" accept="image/*" hidden><button class="drop" id="drop">${previewUrl ? `<img class="upload-img" src="${previewUrl}" alt="Selected waste item">` : '<span><span class="upl">📷</span><b>Choose a photo</b>Tap to browse · JPG, PNG, WEBP · max 8 MB</span>'}</button><div class="scanner-actions"><button class="secondary-button" id="uploadButton">Upload photo</button><button class="secondary-button" id="cameraButton">Use camera</button>${cameraStream ? '<button class="secondary-button" id="stopCamera">Stop camera</button>' : ''}</div><div id="cameraMount">${cameraStream ? '<div class="camera-wrap encounter-camera"><video id="cameraVideo" autoplay playsinline muted></video><div class="scan-reticle" aria-hidden="true"><i></i><span></span></div><div class="scan-detect"><span class="scan-live-dot"></span>CAMERA READY · DEMO SORT</div></div><button class="primary" id="captureButton" style="margin-top:9px">Capture for encounter</button>' : ''}</div><p class="camera-status" role="status">${escapeHTML(cameraMessage || 'Camera access is optional. Upload and sample choices also work when a camera is unavailable.')}</p><div class="eyebrow">TRY A SAMPLE ITEM</div><div class="sample-list">${samples.map(sample => `<button class="sample-button" data-sample="${sample.id}">${sample.emoji} ${escapeHTML(sample.name)}</button>`).join('')}</div><div id="scanError"></div><p class="profile-note">This demo never uploads your photo. It uses only a sample label or file name, not image recognition.</p></section><section class="panel"><div class="eyebrow">STEP 2 · EXPLORE AND LOG</div><h3>Encounter & guidance</h3><div id="scanResult">${resultMarkup}</div></section></div><div class="callout" style="margin-top:13px">💡 Results are suggestions. Check local rules and ask an adult about sharp, chemical, battery, or electronic items.</div>`;
  }
  function missionsPage() {
    const filtered = missions.filter(mission => (missionFilter === 'ALL' || mission.category === missionFilter) && mission.title.toLowerCase().includes(missionSearch.toLowerCase()));
    return `${pageHead('PICK A PATH, MAKE A DIFFERENCE', 'Eco missions', 'Tiny quests with a feel-good payoff. Choose one that sounds fun!')}<div class="toolbar"><div class="filters">${['ALL', 'REUSE', 'RECYCLE', 'LEARN'].map(category => `<button class="${missionFilter === category ? 'active' : ''}" data-filter="${category}">${category === 'ALL' ? 'All quests' : category[0] + category.slice(1).toLowerCase()}</button>`).join('')}</div><label class="search">⌕ <input id="missionSearch" value="${escapeHTML(missionSearch)}" placeholder="Find a quest…"></label></div><div class="grid">${filtered.map(missionCard).join('') || '<p>No quests match that search. Try another word!</p>'}</div>`;
  }
  function quizPage() {
    if (quizFinished) return `${pageHead('A LITTLE KNOWLEDGE GOES A LONG WAY', 'Quick eco quiz', 'Five questions, helpful ideas, and XP awards that cannot be farmed by replaying.')}<section class="panel quiz" style="text-align:center;padding:35px"><div style="font-size:48px">🎉</div><div class="eyebrow">QUEST COMPLETE</div><h2>You’re a sorting superstar!</h2><p class="profile-note">You got ${quizCorrect} of ${questions.length} right this round. Score saved to your profile.</p><button class="primary" id="playAgain">Play again</button></section>`;
    const question = questions[quizIndex];
    return `${pageHead('A LITTLE KNOWLEDGE GOES A LONG WAY', 'Quick eco quiz', 'Five questions, friendly feedback, and learning XP the first time you answer correctly.')}<section class="panel quiz"><div class="eyebrow">QUESTION ${quizIndex + 1} OF ${questions.length} · XP REWARDS ONCE</div><div class="quizprogress"><i style="width:${(quizIndex + 1) / questions.length * 100}%"></i></div><h2 class="question">${question.q}</h2>${question.options.map((option, index) => `<button class="answer ${quizChoice !== null ? (index === question.answer ? 'correct' : index === quizChoice ? 'wrong' : '') : ''}" data-answer="${index}" ${quizChoice !== null ? 'disabled' : ''}><span class="letter">${String.fromCharCode(65 + index)}</span>${escapeHTML(option)}</button>`).join('')}${quizChoice !== null ? `<div class="feedback"><b>${quizChoice === question.answer ? 'That’s right! 🌟' : 'Good try — here’s a helpful tip.'}</b><p>${question.why}</p><button class="primary" id="nextQ">${quizIndex === questions.length - 1 ? 'Finish quiz' : 'Next question'}　›</button></div>` : ''}</section><section class="panel" style="max-width:620px;margin:12px auto 0"><div class="eyebrow">RECENT SCORES</div>${state.quizRuns.length ? state.quizRuns.slice(-3).reverse().map(run => `<p class="profile-note">${run.date} · ${run.score}/${questions.length} correct</p>`).join('') : '<p class="profile-note">Your completed quiz scores will appear here.</p>'}</section>`;
  }
  function xpLastSevenDays() {
    const cutoff = Date.now() - 6 * 86400000;
    return state.xpHistory.filter(entry => Date.parse(entry.date) >= cutoff).reduce((total, entry) => total + entry.amount, 0);
  }
  function leaderRows(preview = false) {
    const rows = [
      { name: 'Sam Rivera', xp: leaderboardMode === 'week' ? 180 : 640, quests: 12, avatar: '🦊', demo: true },
      { name: state.name.trim() || 'You', xp: leaderboardMode === 'week' ? xpLastSevenDays() : state.xp, quests: state.completedMissions.length, avatar: state.avatar, you: true },
      { name: 'Jordan Lee', xp: leaderboardMode === 'week' ? 135 : 480, quests: 9, avatar: '🐸', demo: true },
      { name: 'Taylor Kim', xp: leaderboardMode === 'week' ? 92 : 360, quests: 7, avatar: '🐝', demo: true },
    ].sort((a, b) => b.xp - a.xp);
    return (preview ? rows.slice(0, 3) : rows).map((row, index) => `<div class="leader-row"><span class="rank">${index + 1}</span><span class="avatar">${escapeHTML(row.avatar)}</span><span style="flex:1"><b>${escapeHTML(row.you ? 'You' : row.name)}</b><small>${row.demo ? 'Sample player' : `${row.quests} quests`}</small></span><b>${row.xp} XP</b></div>`).join('');
  }
  const globePlayers = [
    { city: 'Kathmandu', country: 'Nepal', x: 68, y: 49, emoji: '🦊', name: 'Aarav', action: 'Started a bottle planter', xp: 240 },
    { city: 'Nairobi', country: 'Kenya', x: 54, y: 64, emoji: '🐢', name: 'Imani', action: 'Finished a sorting mission', xp: 185 },
    { city: 'London', country: 'United Kingdom', x: 47, y: 36, emoji: '🦉', name: 'Mila', action: 'Reused a glass jar', xp: 310 },
    { city: 'Sao Paulo', country: 'Brazil', x: 32, y: 70, emoji: '🦜', name: 'Rafa', action: 'Completed a paper quiz', xp: 155 },
    { city: 'Tokyo', country: 'Japan', x: 81, y: 47, emoji: '🐼', name: 'Hana', action: 'Explored a metal can', xp: 205 },
    { city: 'Vancouver', country: 'Canada', x: 22, y: 37, emoji: '🦝', name: 'Kai', action: 'Made a cardboard caddy', xp: 275 },
    { city: 'Sydney', country: 'Australia', x: 83, y: 76, emoji: '🦘', name: 'Evie', action: 'Learned about e-waste', xp: 130 },
  ];
  let selectedGlobePlayer = 0;
  function globeMarkup() {
    const selected = globePlayers[selectedGlobePlayer];
    return `<section class="globe-card panel"><div class="globe-heading"><div><div class="eyebrow">A WORLD OF SMALL WINS</div><h3>Eco explorers around the globe</h3><p>Illustrative demo activity · no real locations or player data are collected.</p></div><span class="demo-chip">SAMPLE PLAYERS</span></div><div class="globe-layout"><div class="globe-visual" role="group" aria-label="Illustrative globe with sample explorer locations"><div class="globe-sphere"><span class="continent continent-americas"></span><span class="continent continent-europe"></span><span class="continent continent-africa"></span><span class="continent continent-asia"></span><span class="continent continent-australia"></span>${globePlayers.map((player, index) => `<button class="globe-pin ${index === selectedGlobePlayer ? 'selected' : ''}" data-globe-player="${index}" style="left:${player.x}%;top:${player.y}%" aria-label="Show sample activity from ${player.city}" title="${player.city}"><i></i></button>`).join('')}</div><div class="globe-caption">🌍 <b>7 sample explorers</b><span>Tap a marker to explore</span></div></div><div class="globe-detail"><div class="globe-detail-avatar">${selected.emoji}</div><div class="eyebrow">SAMPLE EXPLORER · ${selected.country.toUpperCase()}</div><h4>${selected.name} in ${selected.city}</h4><p>“${selected.action}”</p><div class="globe-xp">⚡ ${selected.xp} demo XP</div><div class="globe-demo-note">This activity is fictional sample content for the local demo.</div><div class="globe-picker">${globePlayers.map((player, index) => `<button class="${index === selectedGlobePlayer ? 'active' : ''}" data-globe-player="${index}" aria-label="View ${player.city}">${player.emoji}</button>`).join('')}</div></div></div></section>`;
  }
  function leaderboardPage() {
    return `${pageHead('GROWING TOGETHER', 'Eco explorers', 'Your activity updates your place; other players are labeled sample scores.')}<div class="panelhead" style="margin-bottom:12px"><span class="eyebrow">🟢 SAMPLE COMMUNITY SCORES</span><div class="seg"><button class="${leaderboardMode === 'week' ? 'active' : ''}" data-leader="week">This week</button><button class="${leaderboardMode === 'all' ? 'active' : ''}" data-leader="all">All time</button></div></div><section class="panel"><div class="podium">${[{ emoji: '🦊', name: 'Sample', place: 1 }, { emoji: escapeHTML(state.avatar), name: 'You', place: 2 }, { emoji: '🐸', name: 'Sample', place: 3 }].map(item => `<div><em>${item.emoji}</em><strong>${item.name}</strong><small>Demo ranking</small><div class="pedestal">${item.place}</div></div>`).join('')}</div>${leaderRows()}</section><p class="profile-note" style="text-align:center">Sample players have illustrative scores. Your score is calculated from saved EcoQuest XP.</p>${globeMarkup()}`;
  }
  function impactPage() {
    const reuseActions = state.actionHistory.filter(action => action.type === 'reuse');
    const loggedScans = state.scanHistory.filter(scan => scan.logged).length;
    const estimatedCo2 = reuseActions.length * CO2E_PER_REUSE_ACTION_KG;
    const dayLabels = [];
    const dayValues = [];
    for (let offset = 6; offset >= 0; offset--) {
      const date = new Date(Date.now() - offset * 86400000);
      const key = date.toISOString().slice(0, 10);
      dayLabels.push(date.toLocaleDateString(undefined, { weekday: 'short' }));
      dayValues.push(state.xpHistory.filter(entry => entry.date === key).reduce((sum, entry) => sum + entry.amount, 0));
    }
    const peak = Math.max(...dayValues, 10);
    const milestones = [
      ['🌱', 'First quest', state.completedMissions.length >= 1],
      ['🔎', 'First item logged', loggedScans >= 1],
      ['🧠', 'Quiz learner', state.quizRuns.length >= 1],
      ['♻️', 'Three reuse actions', reuseActions.length >= 3],
    ];
    return `${pageHead('YOUR JOURNEY, AT A GLANCE', 'My little impact', 'A record of what you’ve explored, logged, learned, and tried.')}<div class="callout">🌼 <b>Every curious moment counts.</b><br>Exploration and completed quests are self-reported app activity, not verified recycling.</div><div class="stats impact-grid">${stat('🔎', state.scanHistory.length + state.legacyScans, 'Items explored', 'scans made in this browser', 'cblue')}${stat('📦', reuseActions.length, 'Items repurposed', 'self-reported reuse actions', 'clime')}${stat('🌿', `${estimatedCo2.toFixed(1)} kg`, 'Est. CO₂e saved*', 'illustrative, not measured', 'cyellow')}${stat('🏅', milestones.filter(item => item[2]).length, 'Eco milestones', 'earned in this profile', 'cpurple')}</div><section class="panel"><div class="eyebrow">YOUR XP · LAST 7 DAYS</div><h3>Eco energy ⚡</h3><div class="chart">${dayValues.map((value, index) => `<div class="bar" style="height:${Math.max(4, value / peak * 110)}px"><b>${value}</b><span>${dayLabels[index]}</span></div>`).join('')}</div><p class="profile-note">${loggedScans} item${loggedScans === 1 ? '' : 's'} logged with the scanner. A scan or log does not claim recycling occurred.</p></section><section class="panel" style="margin-top:12px"><div class="eyebrow">ECO MILESTONES</div><div class="badges" style="margin-top:10px">${milestones.map(item => `<div class="badge"><span style="${item[2] ? '' : 'filter:grayscale(1);opacity:.55'}">${item[0]}</span><b>${item[1]}</b><small>${item[2] ? 'Unlocked' : 'Keep exploring'}</small></div>`).join('')}</div></section><div class="notice impact-note">*Illustrative estimate only: 0.1 kg CO₂e per completed, self-reported reuse action. This simple demo factor is not sourced, measured, or verified. Recycling actions and carbon savings are not verified by EcoQuest.</div>`;
  }
  function profilePage() {
    const level = levelInfo();
    const progress = level.next === level.floor ? 100 : Math.min(100, (state.xp - level.floor) / (level.next - level.floor) * 100);
    const badges = [['🌱', 'First sprout', state.completedMissions.length > 0], ['🔎', 'Curious mind', state.scanHistory.length + state.legacyScans > 0], ['🧠', 'Brain power', state.quizRuns.length > 0], ['🔥', 'On a roll', state.streak >= 3]];
    const activity = [
      ...state.completedMissions.map(id => ({ title: missions.find(mission => mission.id === id)?.title || 'Eco mission', date: state.missionDates[id] || '', emoji: '🌿' })),
      ...state.scanHistory.map(scan => ({ title: `Explored ${scan.name}`, date: scan.date, emoji: scan.emoji || '🔎' })),
      ...state.quizRuns.map(run => ({ title: `Eco quiz · ${run.score}/${questions.length}`, date: run.date, emoji: '🧠' })),
    ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    return `${pageHead('YOUR VERY OWN ECO CORNER', 'My profile', 'Edit your display name and avatar. Your progress stays in this browser.')}<div class="cols"><section class="panel"><div class="profile-cover">🌈　🍃　☀️</div><div class="profile-center"><div class="profile-big">${escapeHTML(state.avatar)}</div><h2>${escapeHTML(showName())}</h2><span class="eyebrow">${level.name} · LEVEL ${level.number}</span><div class="progress-line"><span>${state.xp} XP</span><span>${Math.max(0, level.next - state.xp)} to next level</span></div><div class="track"><i style="width:${progress}%"></i></div></div><form class="profile-form" id="profileForm"><h3>Profile details</h3><div class="form-row"><label for="profileName">Display name<input id="profileName" maxlength="30" value="${escapeHTML(state.name)}" placeholder="Eco explorer"></label><label for="profileAvatar">Avatar<select id="profileAvatar">${['🍓', '🌱', '🐝', '🦊', '🐸', '🌻'].map(avatar => `<option ${state.avatar === avatar ? 'selected' : ''}>${avatar}</option>`).join('')}</select></label></div><button class="primary" type="submit">Save profile</button></form><div class="stats" style="grid-template-columns:repeat(3,1fr)">${stat('🌱', state.completedMissions.length, 'Quests', 'completed', 'clime')}${stat('🔥', state.streak, 'Day streak', 'visit tomorrow', 'cpink')}${stat('🔎', state.scanHistory.length + state.legacyScans, 'Explored', 'items', 'cblue')}</div><div class="profile-tools"><span class="profile-note">Reset clears EcoQuest progress in this browser.</span><button class="danger-button" id="resetProgress">Reset demo progress</button></div></section><section class="panel"><div class="eyebrow">YOUR COLLECTION</div><h3>Badges & milestones</h3><div class="badges" style="margin-top:12px">${badges.map(badge => `<div class="badge"><span style="${badge[2] ? '' : 'filter:grayscale(1);opacity:.55'}">${badge[0]}</span><b>${badge[1]}</b><small>${badge[2] ? 'Unlocked!' : 'Keep exploring'}</small></div>`).join('')}</div><h3 style="margin-top:18px">Recent activity</h3><div class="impact-history">${activity.length ? activity.map(item => `<div class="activity-item"><span>${item.emoji}</span><b>${escapeHTML(item.title)}</b><small>${escapeHTML(item.date)}</small></div>`).join('') : '<p class="profile-note">Your eco adventures will show up here.</p>'}</div></section></div>`;
  }
  function navigate(page) {
    stopCamera(false);
    cameraMessage = '';
    currentPage = page;
    $('#sidebar').classList.remove('open');
    render();
  }
  function sourceFingerprint(source, name, size = 0, modified = 0) {
    const text = `${source}|${name}|${size}|${modified}`;
    let hash = 2166136261;
    for (let index = 0; index < text.length; index++) { hash ^= text.charCodeAt(index); hash = Math.imul(hash, 16777619); }
    return `item-${(hash >>> 0).toString(16)}`;
  }
  function categoryFromFilename(filename) {
    const text = filename.toLowerCase();
    const rules = [
      [['plastic', 'bottle'], 'Plastic'], [['cardboard', 'box'], 'Cardboard'], [['paper'], 'Paper'], [['glass', 'jar'], 'Glass'], [['metal', 'can', 'tin'], 'Metal'], [['banana', 'food', 'organic', 'scrap'], 'Organic waste'], [['battery', 'electronic', 'phone'], 'Electronic waste'], [['shirt', 'textile', 'cloth', 'fabric'], 'Textiles'],
    ];
    return rules.find(([words]) => words.some(word => text.includes(word)))?.[1] || 'Mixed waste';
  }
  function createScan({ name, category, sourceKey, sourceType, emoji, imagePreview = '' }) {
    const details = categoryDetails[category] || categoryDetails['Mixed waste'];
    const record = { id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`, date: today(), name, category, emoji: emoji || details.emoji, sourceKey, sourceType, logged: false, rewarded: false };
    state.scanHistory.unshift(record);
    state.scanHistory = state.scanHistory.slice(0, 100);
    lastScanId = record.id;
    hideScanResult = false;
    previewUrl = imagePreview || '';
    save();
    render();
    toast('Demo suggestion ready. Check local guidance before sorting.');
  }
  function logScan(id) {
    const record = state.scanHistory.find(scan => scan.id === id);
    if (!record || record.logged) return;
    record.logged = true;
    const previous = state.scanHistory.some(scan => scan.id !== id && scan.logged && scan.sourceKey === record.sourceKey);
    if (previous) {
      record.rewarded = false;
      state.actionHistory.push({ date: today(), type: 'scan-log', title: record.name, itemCount: 1 });
      save(); render(); toast('Item logged. Duplicate scans do not earn extra XP.');
      return;
    }
    record.rewarded = true;
    state.actionHistory.push({ date: today(), type: 'scan-log', title: record.name, itemCount: 1 });
    awardXP(XP_PER_LOGGED_ITEM, `Logged scanner item: ${record.name}`);
    const capture = recordCreatureCapture(record.category, record.sourceKey);
    if (capture) {
      lastSpiritCatch = { recordId: record.id, name: capture.creature.name, stage: capture.stage, xp: capture.xp };
      window.setTimeout(() => { if (lastSpiritCatch?.recordId === record.id) { lastSpiritCatch = null; if (currentPage === 'scanner') render(); } }, 2300);
    }
    render();
    toast(capture ? `${capture.creature.name} joined your Eco-Dex! +${XP_PER_LOGGED_ITEM + capture.xp} XP ✨` : `Item logged! +${XP_PER_LOGGED_ITEM} XP · exploration only 🔎`);
  }
  function completeRecycledProduct(scanId, productId) {
    const record = state.scanHistory.find(scan => scan.id === scanId);
    const idea = productsByCategory[record?.category]?.find(product => product.id === productId);
    if (!record || !idea) return;
    if (record.recycledProductId || state.recycledItemKeys.includes(record.sourceKey)) { toast('This scanned item already has a completed project.'); return; }
    record.recycledProductId = idea.id;
    record.recycledProductName = idea.name;
    record.recycledProductPrice = { low: idea.low, high: idea.high, currency: 'NPR' };
    record.projectCompletedAt = today();
    state.recycledItemKeys.push(record.sourceKey);
    state.actionHistory.push({ date: today(), type: 'reuse', title: idea.name, itemCount: 1, sourceKey: record.sourceKey });
    const categoryCapture = recordCreatureCapture(record.category, record.sourceKey);
    const wonderCapture = recordCreatureCapture('Upcycle', record.sourceKey);
    awardXP(25, `Recycled product: ${idea.name}`);
    render();
    toast(`Project complete! +25 XP${categoryCapture || wonderCapture ? ' · Eco-Dex progress ✨' : ''} · price estimate unlocked ♻️`);
  }
  async function useCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      cameraMessage = 'Live camera is not available in this browser or page context. Upload a photo or choose a sample instead.';
      render(); return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      if (currentPage !== 'scanner') { stream.getTracks().forEach(track => track.stop()); return; }
      cameraStream = stream;
      cameraMessage = 'Camera is on. Frame your item, then capture a photo.';
      render();
    } catch (error) {
      cameraStream = null;
      cameraMessage = error?.name === 'NotAllowedError' ? 'Camera permission was not granted. Upload a photo or choose a sample item instead.' : 'Could not start the camera here. Upload a photo or choose a sample item instead.';
      render();
    }
  }
  function attachCameraVideo() {
    const video = $('#cameraVideo');
    if (video && cameraStream && video.srcObject !== cameraStream) { video.srcObject = cameraStream; video.play().catch(() => {}); }
  }
  function stopCamera(clearMessage = true) {
    if (cameraStream) cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
    if (clearMessage) { cameraMessage = 'Camera stopped. Your other scanner options are ready.'; render(); }
  }
  function captureCamera() {
    const video = $('#cameraVideo');
    if (!video || !video.videoWidth) { toast('Wait for the camera preview, then try capture again.'); return; }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const preview = canvas.toDataURL('image/jpeg', 0.85);
    const key = sourceFingerprint('camera', preview);
    stopCamera(false);
    createScan({ name: 'Camera photo', category: 'Mixed waste', sourceKey: key, sourceType: 'camera demo', emoji: '📸', imagePreview: preview });
  }
  function bindPageActions() {
    document.querySelectorAll('[data-page]').forEach(button => { button.onclick = () => navigate(button.dataset.page); });
    document.querySelectorAll('[data-mission]').forEach(button => { button.onclick = () => openMission(button.dataset.mission); });
    document.querySelectorAll('[data-filter]').forEach(button => { button.onclick = () => { missionFilter = button.dataset.filter; render(); }; });
    document.querySelectorAll('[data-leader]').forEach(button => { button.onclick = () => { leaderboardMode = button.dataset.leader; render(); }; });
    document.querySelectorAll('[data-globe-player]').forEach(button => { button.onclick = () => { selectedGlobePlayer = Number(button.dataset.globePlayer) || 0; render(); }; });
    document.querySelectorAll('[data-radar-claim]').forEach(button => { button.onclick = () => claimRadarSpot(button.dataset.radarClaim); });
    document.querySelectorAll('[data-radar-select]').forEach(button => { button.onclick = () => { const target = document.querySelector(`[data-radar-claim="${button.dataset.radarSelect}"]`); target?.scrollIntoView({ behavior: 'smooth', block: 'center' }); target?.focus({ preventScroll: true }); }; });
    const locationButton = $('#useLocation');
    if (locationButton) locationButton.onclick = findNearbyLocation;
    const helperToggle = $('#helperToggle');
    if (helperToggle) helperToggle.onclick = () => { assistantOpen = !assistantOpen; renderAssistant(); };
    document.querySelectorAll('[data-helper-prompt]').forEach(button => { button.onclick = () => askEcoHelper(button.dataset.helperPrompt); });
    const helperForm = $('#helperForm');
    if (helperForm) helperForm.onsubmit = event => {
      event.preventDefault();
      const input = $('#helperInput');
      if (input?.value.trim()) askEcoHelper(input.value.trim());
    };
    document.querySelectorAll('[data-sample]').forEach(button => {
      button.onclick = () => { const sample = samples.find(item => item.id === button.dataset.sample); if (sample) createScan({ name: sample.name, category: sample.category, sourceKey: sample.id, sourceType: 'sample', emoji: sample.emoji }); };
    });
    document.querySelectorAll('[data-product]').forEach(button => {
      button.onclick = () => completeRecycledProduct(button.dataset.scanId, button.dataset.product);
    });
    const search = $('#missionSearch');
    if (search) search.oninput = () => { missionSearch = search.value; const cursor = missionSearch.length; render(); const next = $('#missionSearch'); next?.focus(); next?.setSelectionRange(cursor, cursor); };
    const fileInput = $('#imageFile');
    if (fileInput) {
      $('#drop').onclick = () => fileInput.click();
      $('#uploadButton').onclick = () => fileInput.click();
      fileInput.onchange = () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) { $('#scanError').innerHTML = '<div class="err">Choose an image smaller than 8 MB.</div>'; return; }
        if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(file);
        const category = categoryFromFilename(file.name);
        createScan({ name: file.name.replace(/\.[^.]+$/, '') || 'Uploaded photo', category, sourceKey: sourceFingerprint('upload', file.name, file.size, file.lastModified), sourceType: 'filename demo', imagePreview: previewUrl });
      };
      $('#cameraButton').onclick = useCamera;
      $('#stopCamera')?.addEventListener('click', () => stopCamera());
      $('#captureButton')?.addEventListener('click', captureCamera);
    }
    const logButton = $('#logItem');
    if (logButton) logButton.onclick = () => logScan(lastScanId);
    const clearScan = $('#clearScan');
    if (clearScan) clearScan.onclick = () => { lastScanId = null; hideScanResult = true; previewUrl = ''; render(); };
    const correction = $('#correctCat');
    if (correction) correction.onchange = () => {
      const record = state.scanHistory.find(scan => scan.id === lastScanId);
      if (!record) return;
      record.category = correction.value;
      record.emoji = categoryDetails[correction.value]?.emoji || '♻️';
      save(); render(); toast('Category updated for this scan.');
    };
    document.querySelectorAll('[data-answer]').forEach(button => { button.onclick = () => answerQuestion(Number(button.dataset.answer)); });
    const nextQuestion = $('#nextQ');
    if (nextQuestion) nextQuestion.onclick = advanceQuiz;
    const replay = $('#playAgain');
    if (replay) replay.onclick = () => { quizIndex = 0; quizChoice = null; quizCorrect = 0; quizFinished = false; render(); };
    const searchForm = $('#profileForm');
    if (searchForm) searchForm.onsubmit = event => {
      event.preventDefault();
      state.name = $('#profileName').value.trim().slice(0, 30);
      state.avatar = $('#profileAvatar').value;
      save(); render(); toast('Profile saved on this device.');
    };
    const reset = $('#resetProgress');
    if (reset) reset.onclick = () => {
      if (!confirm('Reset your EcoQuest profile, XP, scans, Eco-Dex, claimed Eco-Radar drops, quiz scores, and mission progress on this browser?')) return;
      state = makeDefaults(); save(); lastScanId = null; hideScanResult = false; previewUrl = ''; radarPosition = null; radarStatus = 'Demo Neighborhood is ready. Nearby pins are simulated for play.'; lastSpiritCatch = null; assistantMessages.length = 0; quizIndex = 0; quizChoice = null; quizCorrect = 0; quizFinished = false; render(); toast('Demo progress reset. Your theme preference is unchanged.');
    };
  }
  function answerQuestion(index) {
    if (quizChoice !== null) return;
    quizChoice = index;
    const question = questions[quizIndex];
    if (index === question.answer) {
      quizCorrect++;
      if (!state.xpRewardedQuestions.includes(question.id)) {
        state.xpRewardedQuestions.push(question.id);
        awardXP(QUIZ_XP_PER_QUESTION, `Quick quiz: ${question.id}`);
      }
    }
    save(); render();
    if (index === question.answer) toast('Correct! 🌟');
  }
  function advanceQuiz() {
    if (quizIndex < questions.length - 1) { quizIndex++; quizChoice = null; render(); return; }
    quizFinished = true;
    state.quizRuns.push({ date: today(), score: quizCorrect });
    if (!state.quizFinishRewarded) { state.quizFinishRewarded = true; awardXP(QUIZ_FINISH_BONUS, 'Quick quiz completion bonus'); }
    save(); render(); toast(`Quiz complete · ${quizCorrect}/${questions.length} correct!`);
  }
  function ecoHelperReply(question) {
    const text = question.toLowerCase();
    if (/battery|electronic|e-waste|e waste|charger|phone/.test(text)) return 'Keep batteries and electronics out of regular trash. Store them safely and ask a trusted adult or your local waste service about an approved collection point.';
    if (/plastic|bottle|wrapper/.test(text)) return 'First check whether the item is clean and what your local recycler accepts. A clean, sturdy bottle can also become a planter: rinse it, ask an adult to help cut it, then add soil and a small plant.';
    if (/paper|cardboard|box|carton/.test(text)) return 'Keep paper and cardboard dry and free from food. Flatten boxes and remove tape when practical, then check local recycling rules. Clean scraps can also become a collage or organizer.';
    if (/glass|jar/.test(text)) return 'Rinse the jar and check your local glass collection rules. For reuse, remove the label and use the clean jar as a desk organizer. Avoid using chipped glass.';
    if (/food|organic|compost|banana/.test(text)) return 'Fruit and vegetable scraps may be suitable for composting where a compost service or safe home setup is available. Keep meat, dairy, and cooked food out unless your local program accepts them.';
    if (/sort|recycl|bin|where/.test(text)) return 'A good first step is to identify the material, keep recyclables clean and dry, and check your local collection guide. Rules vary by place, so the local guide is the final word.';
    if (/reuse|make|idea|craft|upcycl/.test(text)) return 'Try a simple second life: a clean bottle can become a planter, a sturdy cardboard box can become a desk caddy, and a clean jar can hold pencils. Ask an adult to help with cutting or sharp edges.';
    if (/climate|warming|emission|3r|reduce/.test(text)) return 'The 3Rs are a useful habit: reduce what you buy and throw away, reuse items where practical, and recycle materials accepted locally. Small choices are educational steps; this app does not measure their climate impact.';
    return 'I can help with sorting paper, plastic, glass, food scraps, or e-waste, and suggest safe reuse ideas. Tell me the material or item you are wondering about.';
  }
  function askEcoHelper(question) {
    const clean = question.trim().slice(0, 240);
    if (!clean) return;
    assistantMessages.push({ role: 'you', text: clean }, { role: 'helper', text: ecoHelperReply(clean) });
    if (assistantMessages.length > 12) assistantMessages.splice(0, assistantMessages.length - 12);
    assistantOpen = true;
    renderAssistant();
    $('#helperInput')?.focus();
  }
  function findNearbyLocation() {
    if (!navigator.geolocation) {
      radarPosition = null;
      radarStatus = 'Location is unavailable here. Demo Neighborhood stays ready for offline play.';
      render(); toast('Using Demo Neighborhood.'); return;
    }
    radarStatus = 'Requesting permission…';
    render();
    try {
      navigator.geolocation.getCurrentPosition(position => {
        radarPosition = { lat: position.coords.latitude, lon: position.coords.longitude };
        radarStatus = 'Your location centers simulated demo drops for this session. Coordinates are not saved or sent.';
        render(); toast('Nearby demo radar centered for this session.');
      }, () => {
        radarPosition = null;
        radarStatus = 'Location was not available or permitted. Demo Neighborhood works without it.';
        render(); toast('Location unavailable; using Demo Neighborhood.');
      }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
    } catch {
      radarPosition = null;
      radarStatus = 'Location is restricted in this browser. Demo Neighborhood works without it.';
      render(); toast('Using Demo Neighborhood.');
    }
  }
  function claimRadarSpot(id) {
    const spot = radarSpots.find(item => item.id === id);
    if (!spot || state.claimedRadarSpots.includes(id)) return;
    state.claimedRadarSpots.push(id);
    state.actionHistory.push({ date: today(), type: 'radar-demo', title: `Demo check-in: ${spot.name}`, itemCount: 0 });
    const capture = recordCreatureCapture(spot.category, `radar:${id}`);
    awardXP(spot.xp, `Eco-Radar demo drop: ${spot.name}`);
    render();
    toast(`${spot.name} claimed! +${spot.xp} XP${capture ? ` · ${capture.creature.name} discovered` : ''} 🧭`);
  }
  function renderAssistant() {
    const root = $('#assistantRoot');
    if (!root) return;
    root.innerHTML = `<button class="helper-launch ${assistantOpen ? 'open' : ''}" id="helperToggle" aria-label="${assistantOpen ? 'Close' : 'Open'} offline eco helper" aria-expanded="${assistantOpen}">${assistantOpen ? '×' : '🌱'}<span>${assistantOpen ? 'Close helper' : 'Eco helper'}</span></button>${assistantOpen ? `<section class="helper-panel" aria-label="Offline eco helper"><header><div class="helper-mark">🌱</div><div><b>Eco helper</b><small>Offline · built-in guidance</small></div><button id="helperClose" aria-label="Close helper">×</button></header><div class="helper-notice">This quick guide works without internet or an AI model. It gives simple suggestions, not local recycling rules.</div><div class="helper-chat" id="helperChat" aria-live="polite">${assistantMessages.length ? assistantMessages.map(message => `<div class="helper-message ${message.role}">${escapeHTML(message.text)}</div>`).join('') : '<div class="helper-message helper">Hi! What are you sorting or hoping to reuse?</div><div class="helper-prompts"><button data-helper-prompt="How do I sort a plastic bottle?">Sort a bottle</button><button data-helper-prompt="What can I make from a cardboard box?">Reuse cardboard</button><button data-helper-prompt="Where should an old battery go?">Old battery</button></div>'}</div><form class="helper-form" id="helperForm"><input id="helperInput" maxlength="240" autocomplete="off" placeholder="Ask about a material…" aria-label="Ask the eco helper"><button type="submit" aria-label="Send question">➤</button></form></section>` : ''}`;
    const toggle = $('#helperToggle');
    if (toggle) toggle.onclick = () => { assistantOpen = !assistantOpen; renderAssistant(); };
    const close = $('#helperClose');
    if (close) close.onclick = () => { assistantOpen = false; renderAssistant(); };
    document.querySelectorAll('[data-helper-prompt]').forEach(button => { button.onclick = () => askEcoHelper(button.dataset.helperPrompt); });
    const form = $('#helperForm');
    if (form) form.onsubmit = event => { event.preventDefault(); const input = $('#helperInput'); if (input?.value.trim()) askEcoHelper(input.value.trim()); };
  }

  function render() {
    if (!$('#page')) return;
    $('#crumb').textContent = pageTitles[currentPage];
    $('#streakCount').textContent = state.streak;
    const pages = { home: homePage, scanner: scannerPage, missions: missionsPage, quiz: quizPage, leaderboard: leaderboardPage, impact: impactPage, profile: profilePage, ecodex: ecoDexPage, radar: radarPage };
    $('#page').innerHTML = pages[currentPage]();
    document.querySelectorAll('[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === currentPage));
    bindPageActions();
    if (cameraStream) attachCameraVideo();
    renderAssistant();
  }

  const pageTitles = { home: 'Home', scanner: 'Waste scanner', missions: 'Eco missions', quiz: 'Quick quiz', leaderboard: 'Leaderboard', impact: 'My impact', profile: 'My profile', ecodex: 'Eco-Dex', radar: 'Eco-Radar' };
  $('#hamb').onclick = () => $('#sidebar').classList.toggle('open');
  $('#streakBtn').onclick = () => toast(`You’re on a ${state.streak} day eco streak! 🔥`);
  $('#themeToggle').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeModal(); $('#sidebar').classList.remove('open'); } });

  initTheme();
  save();
  render();
})();

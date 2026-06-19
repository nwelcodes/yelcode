/*
  PERSONALIZE THIS WEBSITE HERE
  - PASS: change the passcode.
  - startDate: change the date your relationship/monthsary started.
  - memories: change the photo links, dates, places, and captions.
  - loveNotes: change the simple love notes.
  - gifts: change the surprise gift messages.
  - quizQuestions: change the quiz questions, answers, and choices.
  Tip: Keep quotation marks around text values.
*/
let PASS = "092625";
let startDate = new Date("2025-02-20T00:00:00");
let siteConfig = window.MONTHSARY_CONFIG || {};
let sweetMessages = [
  "You are loved more than you know.",
  "Tiny reminder: you are my favorite person.",
  "Another reason to smile: us.",
  "I am proud of you, always."
];
let musicPlaylist = [];
let musicIndex = 0;

// EDIT HERE: Memory gallery, lightbox, and timeline content.
// Replace each img value with your own photo path, for example: "images/photo1.jpg"
// `allMemories` holds the canonical list. We split it into three non-overlapping
// lists so the same photo doesn't repeat across Gallery / Timeline / Slideshow.
let allMemories = [
  {
    title: "Sweet Moments",
    where: "Our special place",
    date: "Together",
    memory: "Every moment with you feels like a beautiful dream coming true.",
    img: "photos/605437657_1410393057447190_9159154281390096052_n.jpg"
  },
  {
    title: "Beautiful Days",
    where: "In your eyes",
    date: "Timeless",
    memory: "These are the moments that make my heart skip a beat.",

  },
  {
    title: "Happiness Together",
    where: "Right here with you",
    date: "Always",
    memory: "You are my favorite reason to smile.",
    img: "photos/639662361_2421008991734841_4069340070300325795_n.jpg"
  },
  {
    title: "Love Like Ours",
    where: "Everywhere we go",
    date: "Every single day",
    memory: "This is what forever feels like.",
    img: "photos/657552300_1935089527136689_4224336373554497463_n.jpg"
  },
  {
    title: "In Your Arms",
    where: "Our safe haven",
    date: "Forever and always",
    memory: "Home is wherever you are.",
    img: "photos/657830142_1927453527976433_6116789325535316541_n.jpg"
  },
  {
    title: "Captured Joy",
    where: "Moments that matter",
    date: "June 2026",
    memory: "These memories are my most treasured possessions.",
    img: "photos/658381736_26916428841297184_8914552817876535921_n.jpg"
  },
  {
    title: "Us & Love",
    where: "In the space between your heart and mine",
    date: "Today and every day",
    memory: "You complete every missing piece of me.",
    img: "photos/659981850_1442703541230631_4706459569124725725_n.jpg"
  },
  {
    title: "Perfect Picture",
    where: "With you",
    date: "My favorite day",
    memory: "A thousand moments with you feels like not enough.",
    img: "photos/662371635_1231435292393608_6423891255552665019_n.jpg"
  },
  {
    title: "My Everything",
    where: "In these memories",
    date: "Forever",
    memory: "You are the best decision I have ever made.",
    img: "photos/666734495_1030875765934073_5418015736583027013_n.jpg"
  },
  {
    title: "Smile For Me",
    where: "Together always",
    date: "June 2026",
    memory: "Your smile is my favorite view.",
    img: "photos/679465640_1294585408736099_3963451820590194383_n.jpg"
  },
  {
    title: "Us Together",
    where: "Embraced in love",
    date: "Every heartbeat",
    memory: "This moment, this feeling, this is what I live for.",
    img: "photos/682398065_2014647155752394_349023893721567888_n.jpg"
  },
  {
    title: "Beautiful You",
    where: "In my eyes forever",
    date: "My whole life",
    memory: "You are more beautiful than any memory could capture.",
    img: "photos/682681398_982399914476358_8825731804548946080_n.jpg"
  },
  {
    title: "Our Story",
    where: "Written in moments like this",
    date: "15 months strong",
    memory: "And the best chapters are still being written.",
    img: "photos/710156912_1572012484561471_250987336695504063_n.jpg"
  },
  {
    title: "Love & Light",
    where: "Shining through you",
    date: "Forevermore",
    memory: "Every photo, every memory, every moment - I choose you.",
    img: "photos/711005162_2473343809774952_5060485328529040204_n.jpg"
  }
];

const FALLBACK_PHOTOS = [
  "552303040_2559348957767812_5181615524246368436_n.jpg",
  "552529468_1310787100432010_3099287399479862152_n.jpg",
  "552581684_998256649092796_2128602230179194384_n.jpg",
  "552667191_1498877577979222_2449074512515069907_n.jpg",
  "552759120_1854528591793957_8784311155194476504_n.jpg",
  "579347284_1558245758506395_3670125529310439778_n (1).jpg",
  "579347284_1558245758506395_3670125529310439778_n.jpg",
  "579401991_1621730772149936_4685641932471697386_n.jpg",
  "581919682_2219307228536914_1065194066056606782_n.jpg",
  "582265826_1258364652787398_822932119456221614_n.jpg",
  "582332429_2645530275831175_2205088364074863723_n.jpg",
  "589552520_725113450117441_4281946748146362653_n.jpg",
  "605437657_1410393057447190_9159154281390096052_n (1).jpg",
  "605437657_1410393057447190_9159154281390096052_n.jpg",
  "626214829_1664627648032693_7790267414454593462_n.webp",
  "632576260_1453170666522753_3976037073414606896_n.jpg",
  "639135986_1922948838323054_9062198139978647711_n.jpg",
  "639662361_2421008991734841_4069340070300325795_n.jpg",
  "654644674_1621806599078413_232009112773376128_n.jpg",
  "657552300_1935089527136689_4224336373554497463_n.jpg",
  "657830142_1927453527976433_6116789325535316541_n (1).jpg",
  "657830142_1927453527976433_6116789325535316541_n.jpg",
  "658381736_26916428841297184_8914552817876535921_n.jpg",
  "659981850_1442703541230631_4706459569124725725_n.jpg",
  "662371635_1231435292393608_6423891255552665019_n.jpg",
  "664833603_974997608210845_5190428907818313043_n.jpg",
  "666734495_1030875765934073_5418015736583027013_n.jpg",
  "679465640_1294585408736099_3963451820590194383_n.jpg",
  "681163239_1678845426585915_5775616318673717027_n.jpg",
  "682398065_2014647155752394_349023893721567888_n.jpg",
  "682426296_27115888641370789_3630491993351697416_n.jpg",
  "682681398_982399914476358_8825731804548946080_n.jpg",
  "710156912_1572012484561471_250987336695504063_n.jpg",
  "711005162_2473343809774952_5060485328529040204_n.jpg"
].map((file, index) => ({
  title: `Memory ${index + 1}`,
  file: `photos/${file}`,
  caption: "Captured memory"
}));

// Distribute photos across sections so each photo appears only once.
let galleryMemories = [];
let timelineMemories = [];
let journeyMemories = [];
let calendarMemories = [];
let slideshowMemories = [];
let photoMemories = [];
async function distributeMemories() {
  // Remove exact duplicate images (by normalized `img` field) while keeping order
  const seen = new Set();
  const exactUnique = [];
  (allMemories || []).forEach((m) => {
    const key = assetKey((m && (m.img || "") || "").trim());
    if (!key) return;
    if (!seen.has(key)) {
      seen.add(key);
      exactUnique.push(m);
    }
  });
  // Further remove visual duplicates by computing a small perceptual hash
  const visualUnique = await visualDeduplicate(exactUnique);
  const total = visualUnique.length;
  // Distribute across features so the Map has several photo memories.
  // New allocation: gallery:8, timeline:4, journey:6, calendar:1, slideshow:rest
  const alloc = {
    gallery: Math.min(8, total),
    timeline: 0,
    journey: 0,
    calendar: 0,
    slideshow: 0
  };
  // Remaining after gallery
  let remaining = Math.max(0, total - alloc.gallery);
  alloc.timeline = Math.min(4, remaining); remaining -= alloc.timeline;
  alloc.journey = Math.min(6, remaining); remaining -= alloc.journey;
  alloc.calendar = Math.min(1, remaining); remaining -= alloc.calendar;
  alloc.slideshow = remaining; // any leftover

  let i = 0;
  galleryMemories = visualUnique.slice(i, i + alloc.gallery); i += alloc.gallery;
  timelineMemories = visualUnique.slice(i, i + alloc.timeline); i += alloc.timeline;
  journeyMemories = visualUnique.slice(i, i + alloc.journey); i += alloc.journey;
  calendarMemories = visualUnique.slice(i, i + alloc.calendar); i += alloc.calendar;
  slideshowMemories = visualUnique.slice(i, i + alloc.slideshow);
}

async function visualDeduplicate(list) {
  // Compute an 8x8 perceptual hash for each image. If image cannot be loaded
  // into canvas (crossOrigin/tained), fall back to the normalized src string.
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const w = 16, h = 16; // small size
  canvas.width = w; canvas.height = h;

  async function hashForSrc(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        try {
          ctx.clearRect(0,0,w,h);
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0,0,w,h).data;
          let sum = 0;
          const lum = new Uint8Array(w*h);
          for (let i=0, p=0; i<data.length; i+=4, p++) {
            // luminance
            const L = Math.round(0.2126*data[i] + 0.7152*data[i+1] + 0.0722*data[i+2]);
            lum[p] = L; sum += L;
          }
          const avg = sum / lum.length;
          let bits = '';
          for (let i=0;i<lum.length;i++) bits += lum[i] > avg ? '1' : '0';
          // compress to hex string
          let hex = '';
          for (let i=0;i<bits.length;i+=4) {
            const nib = parseInt(bits.slice(i,i+4).padEnd(4,'0'),2);
            hex += nib.toString(16);
          }
          resolve(hex);
        } catch (e) {
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
      // If cached and immediately complete
      if (img.complete) img.onload();
    });
  }

  const hashes = [];
  for (const m of list) {
    const src = normalizeImageSrc((m && (m.img || '')).trim());
    if (!src) continue;
    try {
      const h = await hashForSrc(src);
      hashes.push({ key: h, item: m });
    } catch {
      hashes.push({ key: src, item: m });
    }
  }

  const seen2 = new Set();
  const out = [];
  hashes.forEach(({key, item}) => {
    if (!seen2.has(key)) {
      seen2.add(key);
      out.push(item);
    }
  });
  return out;
}

// EDIT HERE: Love Notes messages.
let loveNotes = [
  "You make ordinary moments feel magical. Even the simplest days become special when I'm with you.",
  "Your laughter is my favorite song, and it's a melody I never get tired of hearing.",
  "I love how you make every day brighter just by being yourself.",
  "When I think of comfort, happiness, and home, I think of you."
];

let flowers = [
  { name: "Roses", icon: "🌹", message: "Roses for the love that keeps blooming between us." },
  { name: "Tulips", icon: "🌷", message: "Tulips for the gentle joy you bring into my days." },
  { name: "Sunflowers", icon: "🌻", message: "Sunflowers for the way you make everything brighter." }
];

let coupons = [
  { title: "Free Hug", note: "Redeem for one long, no-rush hug." },
  { title: "Free Date", note: "Redeem for a date planned with extra sweetness." },
  { title: "Movie Night", note: "Redeem for your movie pick and cozy snacks." },
  { title: "Food Treat", note: "Redeem for cravings delivered with love." },
  { title: "Surprise Gift", note: "Redeem when you want a mystery smile." },
  { title: "Unlimited Cuddles", note: "Redeem anytime, no expiration, no questions." }
];

let achievements = [
  { title: "First Chat", icon: "💬", note: "The first spark that started our favorite story." },
  { title: "First Date", icon: "💕", note: "A day I still keep replaying softly." },
  { title: "First Selfie", icon: "📸", note: "Proof that we look best when we are together." },
  { title: "First Monthsary", icon: "🎉", note: "Our first little celebration of choosing each other." },
  { title: "100 Days Together", icon: "🏆", note: "One hundred days of tiny miracles and us." },
  { title: "Favorite Memory Award", icon: "⭐", note: "Awarded to every moment where you smiled at me." }
];

let bucketPlans = [
  "Travel Together",
  "Beach Date",
  "Road Trip",
  "Watch Sunrise Together",
  "Matching Outfits",
  "Dream House"
];

// EDIT HERE: Gift box surprise messages.
let gifts = [
  "A love letter: You are my favorite hello and my softest home.",
  "A photo promise: More memories, more smiles, more us.",
  "A sweet message: I will always choose you, even on the quiet days."
];

// EDIT HERE: Couple quiz.
// The value in "a" must exactly match one option in "options".
let quizQuestions = [
  {
    q: "What do I love most about us?",
    a: "The way we make simple moments special",
    options: ["The way we make simple moments special", "Only the photos", "Only the dates"]
  },
  {
    q: "What should we keep collecting?",
    a: "Memories",
    options: ["Receipts", "Memories", "Excuses"]
  },
  {
    q: "Who owns the biggest piece of my heart?",
    a: "You",
    options: ["You", "The moon", "A playlist"]
  }
];
let quizSettings = {
  title: "How Well Do We Know Us?",
  subtitle: "Choose a category and answer a few memories.",
  questionsPerSession: 15,
  passingPercent: 70,
  shuffleQuestions: true,
  shuffleOptions: false,
  includeSecretByDefault: false
};
let quizCategories = [{ id: "all", label: "All Questions" }];
let quizRewardRules = [];
let quizSession = [];
let quizAnswered = 0;
let quizSelectedCategory = "all";
let quizIncludeSecret = false;
let quizRewards = [];
let quizAnswers = [];
const quizReactions = [
  "❤️ Aww, that's a sweet answer.",
  "🥰 That made me smile.",
  "💕 I was hoping you'd pick that.",
  "🌹 You're making this quiz too cute.",
  "💖 You just unlocked a little happiness."
];

let pin = "";
let currentSlide = 0;
let quizIndex = 0;
let quizScore = 0;
let musicStarted = false;
let fireworksStarted = false;
let finaleCelebrated = false;
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20900%20600'%3E%3Cdefs%3E%3ClinearGradient%20id='g'%20x1='0'%20x2='1'%20y1='0'%20y2='1'%3E%3Cstop%20stop-color='%23fff8f2'/%3E%3Cstop%20offset='0.55'%20stop-color='%23ffd6e5'/%3E%3Cstop%20offset='1'%20stop-color='%23c9b7ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width='900'%20height='600'%20fill='url(%23g)'/%3E%3Ccircle%20cx='450'%20cy='250'%20r='86'%20fill='%23ffffff'%20fill-opacity='0.72'/%3E%3Cpath%20d='M450%20325c-75-48-124-88-124-143%200-39%2028-68%2065-68%2024%200%2046%2013%2059%2034%2013-21%2035-34%2059-34%2037%200%2065%2029%2065%2068%200%2055-49%2095-124%20143z'%20fill='%23d95c7c'/%3E%3Ctext%20x='450'%20y='430'%20text-anchor='middle'%20font-family='Inter,Arial,sans-serif'%20font-size='34'%20font-weight='700'%20fill='%238f244a'%3EMemory%20photo%20missing%3C/text%3E%3Ctext%20x='450'%20y='474'%20text-anchor='middle'%20font-family='Inter,Arial,sans-serif'%20font-size='22'%20fill='%237a5263'%3ECheck%20the%20asset%20path%20and%20filename%20case%3C/text%3E%3C/svg%3E";

document.addEventListener("DOMContentLoaded", async () => {
  setupAssetLogging();
  await loadEditableContent();
  applySiteContent();
  applyTimeGreeting();
  buildKeypad();
  buildCounter();
  buildGallery();
  buildGalleryAlbum();
  buildTimeline();
  buildJourneyMap();
  buildCalendar();
  setupMoviePlayer();
  buildCapsule();
  buildSecretHunt();
  buildLetters();
  await loadLetters();
  setupLetterModal();
  buildGifts();
  buildLoveNotes();
  buildBouquet();
  buildCoupons();
  buildAchievements();
  buildBucketList();
  buildQuiz();
  setupReveals();
  setupMusic();
  setupExtras();
  setupCategoryNavigation();
  startHearts();
  startSweetPopups();
});


async function loadEditableContent() {
  siteConfig = window.MONTHSARY_CONFIG || {};
  PASS = siteConfig.passcode || PASS;
  startDate = new Date(siteConfig.monthsaryDate || startDate);
  loveNotes = siteConfig.loveNotes || loveNotes;
  flowers = siteConfig.flowers || flowers;
  coupons = siteConfig.coupons || coupons;
  quizQuestions = siteConfig.quizQuestions || quizQuestions;

  const files = siteConfig.jsonFiles || {};
  const [theme, memoryData, giftData, achievementData, bucketData, messageData, photoData, musicData, quizData] = await Promise.all([
    fetchJson(files.theme),
    fetchJson(files.memories),
    fetchJson(files.gifts),
    fetchJson(files.achievements),
    fetchJson(files.bucketlist),
    fetchJson(files.messages),
    fetchJson(files.photos),
    fetchJson(files.music),
    fetchJson(files.quiz)
  ]);

  if (theme) applyTheme(theme);
  const builtInMemories = (allMemories || []).map(normalizeMemory);
  const jsonMemories = Array.isArray(memoryData) ? memoryData.map(normalizeMemory) : [];
  const sourcePhotos = Array.isArray(photoData) && photoData.length ? photoData : FALLBACK_PHOTOS;
  photoMemories = sourcePhotos.map(normalizePhoto);
  const titledPhotoCount = Math.min(builtInMemories.length, photoMemories.length);
  const personalPhotoMemories = titledPhotoCount
    ? builtInMemories.slice(0, titledPhotoCount).map((memory, index) => ({
      ...memory,
      img: photoMemories[index].img
    }))
    : builtInMemories;

  allMemories = photoMemories.length
    ? [
      ...personalPhotoMemories,
      ...photoMemories.slice(personalPhotoMemories.length)
    ]
    : [
      ...builtInMemories,
      ...jsonMemories
    ];
  // Re-split canonical list so each feature gets its own photos
  await distributeMemories();
  if (Array.isArray(giftData)) gifts = giftData;
  if (Array.isArray(achievementData)) achievements = achievementData.map(normalizeAchievement);
  if (Array.isArray(bucketData)) bucketPlans = bucketData;
  if (Array.isArray(messageData)) sweetMessages = messageData;
  if (Array.isArray(musicData)) musicPlaylist = musicData;
  if (quizData) applyQuizData(quizData);
  else applyQuizData({ questions: quizQuestions });

  const loveLetterText = await fetchText(siteConfig.loveLetterFile);
  if (loveLetterText.trim()) {
    siteConfig.loveLetter = loveLetterText.trim();
  }
}

async function fetchJson(path) {
  if (!path) return null;
  const url = normalizeAssetPath(path);
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${url}: ${response.status}`);
    console.info("[asset] JSON loaded:", url);
    return response.json();
  } catch (error) {
    console.warn("[asset] JSON missing or invalid:", url, error);
    return null;
  }
}

async function fetchText(path) {
  if (!path) return "";
  const url = normalizeAssetPath(path);
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${url}: ${response.status}`);
    console.info("[asset] text loaded:", url);
    return response.text();
  } catch (error) {
    console.warn("[asset] text missing:", url, error);
    return "";
  }
}

function isRemoteAsset(src) {
  return /^(https?:)?\/\//i.test(String(src || "")) || /^(data|blob):/i.test(String(src || ""));
}

function normalizeAssetPath(src) {
  const raw = (src || "").toString().trim().replace(/\\/g, "/");
  if (!raw || isRemoteAsset(raw)) return raw;
  return raw
    .replace(/^\/+/, "")
    .replace(/^\.\//, "")
    .replace(/#.*$/, "")
    .replace(/\?.*$/, "");
}

function normalizeImageSrc(src) {
  return normalizeAssetPath(src);
}

function assetKey(src) {
  return normalizeAssetPath(src).replace(/%20/g, " ").toLowerCase();
}

function setupAssetLogging() {
  document.addEventListener("error", (event) => {
    const target = event.target;
    if (!target || !target.tagName) return;
    const tag = target.tagName.toLowerCase();
    const src = target.currentSrc || target.src || target.getAttribute("src") || target.getAttribute("href") || "";
    if (tag === "img") {
      console.warn("[asset] image failed:", src || target.alt || target);
      applyImageFallback(target);
      return;
    }
    if (tag === "audio" || tag === "video" || tag === "source") {
      console.warn(`[asset] ${tag} failed:`, src || target);
    }
  }, true);
}

function applyImageFallback(img) {
  if (!img || img.dataset.fallbackApplied === "1") return;
  img.dataset.fallbackApplied = "1";
  img.dataset.originalSrc = img.currentSrc || img.src || "";
  img.src = FALLBACK_IMAGE;
  img.classList.add("asset-fallback");
}

function prepareImage(img, src, alt = "Memory photo") {
  if (!img) return;
  img.src = normalizeImageSrc(src) || FALLBACK_IMAGE;
  img.alt = alt;
  img.loading = img.loading || "lazy";
  img.decoding = img.decoding || "async";
  img.addEventListener("load", () => {
    if (img.src !== FALLBACK_IMAGE) console.info("[asset] image loaded:", img.currentSrc || img.src);
  }, { once: true });
}

function normalizeMemory(memory, index = 0) {
  return {
    title: memory.title || `Memory ${index + 1}`,
    where: memory.where || memory.place || "Together",
    date: memory.date || "A special day",
    memory: memory.memory || memory.description || memory.caption || "",
    img: normalizeImageSrc(memory.img || memory.image || memory.file || "")
  };
}

function normalizePhoto(photo, index = 0) {
  return normalizeMemory({
    title: photo.title || `Photo ${index + 1}`,
    where: photo.where || "Photo Album",
    date: photo.date || "Captured memory",
    description: photo.caption || "A photo worth keeping.",
    image: photo.file || photo.image
  }, index);
}

function applyQuizData(data) {
  const source = Array.isArray(data) ? { questions: data } : data;
  quizSettings = {
    ...quizSettings,
    ...(source.settings || {})
  };
  quizRewardRules = Array.isArray(source.rewards) ? source.rewards : [];
  quizQuestions = (source.questions || []).map(normalizeQuizQuestion).filter(Boolean);
  if (!quizQuestions.length) {
    quizQuestions = [
      normalizeQuizQuestion({
        q: "Who owns the biggest piece of my heart?",
        a: "You",
        options: ["You", "The moon", "A playlist"],
        category: "relationship"
      }, 0)
    ];
  }
  quizCategories = normalizeQuizCategories(source.categories || []);
  quizIncludeSecret = Boolean(quizSettings.includeSecretByDefault);
}

function normalizeQuizCategories(categories) {
  const seen = new Map();
  seen.set("all", "All Questions");
  categories.forEach((category) => {
    if (typeof category === "string") seen.set(slugify(category), category);
    if (category && typeof category === "object") {
      const id = slugify(category.id || category.label || category.name);
      if (id) seen.set(id, category.label || category.name || category.id);
    }
  });
  quizQuestions.forEach((question) => {
    const id = slugify(question.category || "relationship");
    if (id && !seen.has(id)) seen.set(id, titleCase(id));
  });
  return [...seen.entries()].map(([id, label]) => ({ id, label }));
}

function normalizeQuizQuestion(question, index = 0) {
  if (!question) return null;
  const prompt = question.prompt || question.question || question.q || "";
  const rawOptions = Array.isArray(question.options) ? question.options : [];
  const options = rawOptions.map((option, optionIndex) => {
    if (option && typeof option === "object") {
      return {
        text: String(option.text || option.label || option.value || ""),
        correct: Boolean(option.correct)
      };
    }
    return { text: String(option), correct: false };
  }).filter((option) => option.text);
  const answer = question.answer ?? question.a ?? question.correctAnswer;
  const answerText = typeof answer === "number" ? options[answer]?.text : String(answer || "");
  const anyAnswer = Boolean(question.anyAnswer || question.noWrongAnswers || question.openAnswer);
  options.forEach((option) => {
    if (answerText && option.text === answerText) option.correct = true;
    if (anyAnswer) option.correct = true;
  });
  if (!prompt || options.length < 2 || (!anyAnswer && !options.some((option) => option.correct))) return null;
  return {
    id: question.id || `quiz-${index + 1}`,
    category: slugify(question.category || "relationship"),
    prompt,
    options,
    answerText,
    anyAnswer,
    secret: Boolean(question.secret || question.hidden),
    reward: question.reward || "",
    unlockSecretPage: Boolean(question.unlockSecretPage || question.unlockSecret),
    explanation: question.explanation || question.note || "",
    personalNote: question.personalNote || question.message || ""
  };
}

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCase(value) {
  return String(value || "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function normalizeAchievement(item) {
  return {
    title: item.title || item.name,
    icon: item.icon || "🏆",
    note: item.note || item.description || "",
    unlockDate: item.unlockDate || ""
  };
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme.primaryColor) root.style.setProperty("--rose", theme.primaryColor);
  if (theme.secondaryColor) root.style.setProperty("--rose-deep", theme.secondaryColor);
  if (theme.accentColor) root.style.setProperty("--gold", theme.accentColor);
  if (theme.lavenderColor) root.style.setProperty("--lavender", theme.lavenderColor);
  if (theme.creamColor) root.style.setProperty("--cream", theme.creamColor);
  document.body.dataset.backgroundStyle = theme.backgroundStyle || "romantic-gradient";
  document.body.dataset.cardStyle = theme.cardStyle || "glass";
}

function buildLetters() {
  const letters = siteConfig.letters || [];
  const list = document.querySelector(".letter-list");
  if (!list) return;

  const buttons = letters.map((letter) => {
    return `<button class="ghost-button mini-letter" data-letter-id="${letter.id}" type="button" title="${letter.title}">
      <span class="letter-emoji">${letter.emoji}</span>
      <span class="letter-text">${letter.title}</span>
    </button>`;
  });

  list.innerHTML = buttons.join("");

  // Add click handlers for all letter buttons
  document.querySelectorAll(".mini-letter").forEach((button) => {
    button.addEventListener("click", (e) => openLetterModal(button.dataset.letterId));
  });
}

async function loadLetters() {
  // Letters are already loaded from config, no need for async loading
  // But we can load from letters.json if needed for external management
  const letterFiles = siteConfig.jsonFiles?.letters;
  if (letterFiles) {
    try {
      const response = await fetch(letterFiles, { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        if (data.letters && Array.isArray(data.letters)) {
          siteConfig.letters = data.letters;
          buildLetters();
        }
      }
    } catch (err) {
      // Silently fail, use config letters as fallback
    }
  }
}

function applySiteContent() {
  const heroTitle = document.querySelector(".hero-content h1");
  const heroSubtitle = document.querySelector(".hero-content p");
  const heroImage = document.querySelector(".hero-photo img");
  const finaleTitle = document.querySelector(".finale-content h2");
  const finaleLine1 = document.querySelector(".finale-content p");
  const finaleLine2 = document.querySelector(".finale-content strong");

  if (heroTitle) heroTitle.innerHTML = `${siteConfig.relationshipTitle || heroTitle.textContent} <span>♥</span>`;
  if (heroSubtitle && siteConfig.heroSubtitle) heroSubtitle.textContent = siteConfig.heroSubtitle;
  if (heroImage && siteConfig.backgroundImages?.hero) prepareImage(heroImage, siteConfig.backgroundImages.hero, heroImage.alt);
  if (finaleTitle && siteConfig.finale?.title) finaleTitle.textContent = siteConfig.finale.title;
  if (finaleLine1 && siteConfig.finale?.line1) finaleLine1.textContent = siteConfig.finale.line1;
  if (finaleLine2 && siteConfig.finale?.line2) finaleLine2.textContent = siteConfig.finale.line2;
}

function setupMoviePlayer() {
  const video = document.getElementById("memoryVideo");
  const title = document.getElementById("videoTitle");
  const caption = document.getElementById("videoCaption");
  const gallery = document.getElementById("videoGallery");
  const playerCard = video?.closest(".movie-player-card");
  if (!video || !gallery || !playerCard) return;
  const movieClips = [
    {
      title: "Favorite Clip 1",
      caption: "A little scene from us, ready to replay.",
      src: "vidoes/585b581a-74aa-4453-b617-ed127bc83196.mp4"
    },
    {
      title: "Favorite Clip 2",
      caption: "Another sweet moment from our story.",
      src: "vidoes/a2e44eae-08f1-4b43-bc94-7f7fc6a1fbb4.mp4"
    }
  ];

  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = "movie-play-overlay";
  playButton.textContent = "▶ Play Clip";
  playerCard.appendChild(playButton);

  const loadClip = (clip, shouldPlay = false) => {
    if (!clip) return;
    video.pause();
    const clipSrc = normalizeAssetPath(clip.src);
    video.src = clipSrc;
    video.load();
    if (title) title.textContent = clip.title;
    if (caption) caption.textContent = clip.caption;
    gallery.querySelectorAll(".video-card").forEach((button) => {
      button.classList.toggle("active", button.dataset.src === clipSrc);
    });
    playButton.hidden = false;
    if (shouldPlay) playMovie();
  };

  const playMovie = () => {
    video.play().then(() => {
      playButton.hidden = true;
      if (caption) caption.textContent = "Now playing a little piece of our story.";
    }).catch(() => {
      if (caption) caption.textContent = "Tap the video controls or choose a clip again to play it.";
      playButton.hidden = false;
    });
  };

  video.addEventListener("click", playMovie);
  playButton.addEventListener("click", playMovie);
  video.addEventListener("pause", () => {
    if (!video.ended) playButton.hidden = false;
  });
  video.addEventListener("play", () => {
    playButton.hidden = true;
  });
  video.addEventListener("error", () => {
    playButton.hidden = false;
    if (title) title.textContent = "Favorite Clip";
    if (caption) caption.textContent = "This clip could not load. Please check that the video file is still inside vidoes.";
  });

  gallery.innerHTML = "";
  movieClips.forEach((clip, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `video-card${index === 0 ? " active" : ""}`;
    card.dataset.src = normalizeAssetPath(clip.src);
    card.innerHTML = `<strong>${clip.title}</strong><span>${normalizeAssetPath(clip.src).replace("vidoes/", "")}</span>`;
    card.addEventListener("click", () => loadClip(clip, true));
    gallery.appendChild(card);
  });
  loadClip(movieClips[0]);
}

function buildKeypad() {
  const keypad = document.getElementById("keypad");
  [1, 2, 3, 4, 5, 6, 7, 8, 9, "♥", 0, "⌫"].forEach((key, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = key;
    button.style.animationDelay = `${index * 0.035}s`;
    button.addEventListener("click", () => handleKey(key));
    keypad.appendChild(button);
  });

  document.getElementById("unlockBtn").addEventListener("click", checkPass);
  document.getElementById("clearPin").addEventListener("click", () => {
    pin = "";
    updatePin();
  });
}

function handleKey(key) {
  if (key === "⌫") {
    pin = pin.slice(0, -1);
  } else if (typeof key === "number" && pin.length < PASS.length) {
    pin += key;
  }
  updatePin();
  if (pin.length === PASS.length) checkPass();
}

function updatePin() {
  document.querySelectorAll("#pinDisplay span").forEach((dot, index) => {
    dot.classList.toggle("filled", index < pin.length);
  });
}

function checkPass() {
  const lock = document.getElementById("lockScreen");
  const lockCard = document.querySelector(".lock-card");
  const msg = document.getElementById("lockMsg");

  if (pin === PASS) {
    msg.textContent = "Welcome, My Love ♥";
    lockCard.classList.add("unlocking");
    setTimeout(() => {
      const site = document.getElementById("site");
      lock.hidden = true;
      lock.style.display = "none";
      document.body.classList.add("monthsary-open");
      site.hidden = false;
      site.style.display = "block";
      showCategory("home", false);
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
      typeLetter();
      tryPlayMusic(true);
    }, 620);
    toggle.textContent = "Play Music";
    toggle.setAttribute("aria-label", "Play music");
    return;
  }

  msg.textContent = "Wrong passcode, try our special date ♥";
  lockCard.classList.remove("shake");
  void lockCard.offsetWidth;
  lockCard.classList.add("shake");
  pin = "";
  updatePin();
}

function buildCounter() {
  const grid = document.getElementById("counterGrid");
  ["Years", "Months", "Days", "Hours", "Minutes", "Seconds"].forEach((label) => {
    const item = document.createElement("div");
    item.className = "counter-item";
    item.innerHTML = `<div><strong>0</strong><span>${label}</span></div>`;
    grid.appendChild(item);
  });
  updateCounter();
  setInterval(updateCounter, 1000);
}

function updateCounter() {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diff = now - startDate;
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  const values = [years, months, days, hours, minutes, seconds];

  document.querySelectorAll(".counter-item strong").forEach((el, index) => {
    const next = String(Math.max(0, values[index])).padStart(index > 2 ? 2 : 1, "0");
    if (el.textContent !== next) {
      el.textContent = next;
      el.animate([{ transform: "translateY(8px)", opacity: 0.4 }, { transform: "translateY(0)", opacity: 1 }], { duration: 280 });
    }
  });
}

function buildGallery() {
  renderGallery();
  document.getElementById("prevMemory").addEventListener("click", () => {
    currentSlide = Math.max(0, currentSlide - 1);
    renderGallery();
  });
  document.getElementById("nextMemory").addEventListener("click", () => {
    const lastStart = Math.max(0, galleryMemories.length - 3);
    currentSlide = Math.min(lastStart, currentSlide + 1);
    renderGallery();
  });
  document.getElementById("closeLightbox").addEventListener("click", () => document.getElementById("lightbox").close());
}

function renderGallery() {
  const track = document.getElementById("galleryTrack");
  track.innerHTML = "";
  if (!galleryMemories.length) return;
  const lastStart = Math.max(0, galleryMemories.length - 3);
  currentSlide = Math.min(currentSlide, lastStart);
  const visible = galleryMemories.slice(currentSlide, currentSlide + 3);
  const prevButton = document.getElementById("prevMemory");
  const nextButton = document.getElementById("nextMemory");
  if (prevButton) prevButton.disabled = currentSlide === 0;
  if (nextButton) nextButton.disabled = currentSlide >= lastStart;
  visible.forEach((memory, index) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    card.style.setProperty("--tilt", `${[-2, 1.5, -1][index]}deg`);
    card.innerHTML = `
      <img src="${memory.img}" alt="${memory.title}" loading="lazy" decoding="async">
      <h3>${memory.title}</h3>
      <div class="memory-meta">
        <span>📍 ${memory.where}</span>
        <span>📅 ${memory.date}</span>
        <span>💭 ${memory.memory}</span>
      </div>
    `;
    prepareImage(card.querySelector("img"), memory.img, memory.title);
    card.addEventListener("click", () => openLightbox(memory));
    track.appendChild(card);
  });
}

function buildGalleryAlbum() {
  const album = document.getElementById("galleryAlbum");
  if (!album) return;
  const items = photoMemories.length ? photoMemories : galleryMemories;
  album.innerHTML = "";
  if (!items.length) {
    album.innerHTML = `<p class="section-intro">No photos were found yet. Add your pictures to <code>/photos</code> and refresh.</p>`;
    return;
  }
  items.forEach((memory) => {
    const item = document.createElement("article");
    item.className = "photo-collage-item";
    item.innerHTML = `
      <img src="${memory.img}" alt="${memory.title}" loading="lazy" decoding="async">
      <span>${memory.title}</span>
    `;
    prepareImage(item.querySelector("img"), memory.img, memory.title);
    item.addEventListener("click", () => openLightbox(memory));
    album.appendChild(item);
  });
}

function openLightbox(memory) {
  const box = document.getElementById("lightbox");
  prepareImage(document.getElementById("lightboxImg"), memory.img, memory.title);
  document.getElementById("lightboxTitle").textContent = memory.title;
  document.getElementById("lightboxMeta").textContent = `📍 ${memory.where}  •  📅 ${memory.date}`;
  document.getElementById("lightboxMemory").textContent = `💭 ${memory.memory}`;
  if (typeof box.showModal === "function") box.showModal();
}

function buildTimeline() {
  const timeline = document.getElementById("timeline");
  timelineMemories.forEach((memory, index) => {
    const item = document.createElement("article");
    item.className = "timeline-item";
    item.innerHTML = `
      <h3>${["🌷", "💕", "🥰", "🎉", "❤️"][index]} ${memory.title}</h3>
      <p>${memory.date}</p>
      <div class="timeline-details">
        <img src="${memory.img}" alt="${memory.title}" loading="lazy" decoding="async">
        <p>${memory.memory}</p>
      </div>
    `;
    prepareImage(item.querySelector("img"), memory.img, memory.title);
    item.addEventListener("click", () => {
      document.querySelectorAll(".timeline-item").forEach((el) => el.classList.remove("active"));
      item.classList.add("active");
      item.animate([{ transform: "scale(0.98)" }, { transform: "scale(1)" }], { duration: 260 });
    });
    timeline.appendChild(item);
  });
}

function buildGifts() {
  const grid = document.getElementById("giftGrid");
  gifts.forEach((gift, index) => {
    const message = typeof gift === "string" ? gift : gift.message;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gift-box";
    button.textContent = "🎁";
    button.setAttribute("aria-label", `Open gift ${index + 1}`);
    button.addEventListener("click", () => {
      document.querySelectorAll(".gift-box").forEach((gift) => gift.classList.remove("open"));
      button.classList.add("open");
      const reveal = document.getElementById("giftReveal");
      reveal.textContent = message || "A surprise made with love.";
      if (typeof gift === "object" && (gift.image || gift.video)) {
        reveal.innerHTML = `
          <span>${message || "A surprise made with love."}</span>
          ${gift.image ? `<img class="gift-media" src="${normalizeImageSrc(gift.image)}" alt="Gift surprise" loading="lazy" decoding="async">` : ""}
          ${gift.video ? `<video class="gift-media" src="${normalizeAssetPath(gift.video)}" controls preload="metadata"></video>` : ""}
        `;
        prepareImage(reveal.querySelector("img"), gift.image, "Gift surprise");
      }
      burstHearts(12);
    });
    grid.appendChild(button);
  });
}

// Surprise multi-step experience
function setupSurpriseExperience() {
  const openBtn = document.getElementById("openSurpriseBtn");
  const envelope = document.getElementById("surpriseEnvelope");
  const reveal = document.getElementById("surpriseReveal");
  const envMessage = document.getElementById("envelopeMessage");
  const loveMsg = document.getElementById("loveMessage");
  const memoryStage = document.getElementById("memoryStage");
  const finalBox = document.getElementById("finalSurprise");
  const slideTrack = document.getElementById("slideTrack");
  const prev = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");
  const loveNotesSection = document.getElementById("loveNotes");

  if (!openBtn) return;

  // Build slideshow images from `memories` array (editable)
  function populateSlides() {
    slideTrack.innerHTML = "";
    // Use slideshowMemories (a non-overlapping subset)
    slideshowMemories.forEach((m) => {
      const img = document.createElement("img");
      prepareImage(img, m.img || "https://images.unsplash.com/photo-1509610696553-9243c1f23088?auto=format&fit=crop&w=900&q=80", m.title || "Memory");
      slideTrack.appendChild(img);
    });
  }

  let slideIndex = 0;
  function showSlide(i) {
    const imgs = [...slideTrack.querySelectorAll("img")];
    if (!imgs.length) return;
    slideIndex = (i + imgs.length) % imgs.length;
    const width = imgs[0].clientWidth + 8;
    slideTrack.scrollTo({ left: slideIndex * width, behavior: "smooth" });
  }

  prev?.addEventListener("click", () => showSlide(slideIndex - 1));
  next?.addEventListener("click", () => showSlide(slideIndex + 1));

  function stepOpenEnvelope() {
    envelope.hidden = false;
    envelope.classList.add("env-open");
    burstHearts(10);
    // animate message typing
    const msg = siteConfig.loveLetter || "Thank you for being part of my life. Every day with you is my favorite memory. I love you today, tomorrow, and every day after that. ❤️";
    let i = 0;
    envMessage.textContent = "";
    const t = setInterval(() => {
      envMessage.textContent = msg.slice(0, i++);
      if (i > msg.length) clearInterval(t);
    }, 28);
    // Next step after letter typed
    setTimeout(() => {
      reveal.hidden = false;
      if (loveNotesSection) {
        loveNotesSection.hidden = false;
      }
      loveMsg.textContent = "💌 A Special Message\n\nThank you for being part of my life. Every day with you is my favorite memory.\n\nI love you today,\ntomorrow,\nand every day after that. ❤️";
      memoryStage.hidden = false;
      populateSlides();
      showSlide(0);
      burstHearts(16);
      // optionally start music
      tryPlayMusic(true);
      // reveal final surprise after a delay
      setTimeout(() => {
        finalBox.hidden = false;
        burstHearts(30);
        launchConfetti();
      }, 5500);
    }, Math.min(4200, msg.length * 28 + 600));
  }

  openBtn.addEventListener("click", () => {
    // Step 1: show envelope open animation
    openBtn.disabled = true;
    openBtn.classList.add("hidden");
    // small flip effect
    openBtn.animate([{ transform: "scale(1)" }, { transform: "scale(0.98)" }, { transform: "scale(1)" }], { duration: 380 });
    setTimeout(stepOpenEnvelope, 380);
  });
}

// Initialize surprise setup after DOM content
document.addEventListener("DOMContentLoaded", () => {
  setupSurpriseExperience();
});

function buildLoveNotes() {
  const area = document.getElementById("noteCards");
  if (!area) return;

  const fallbackNotes = [
    "You make ordinary moments feel magical. Even the simplest days become special when I'm with you.",
    "Your laughter is my favorite song, and it's a melody I never get tired of hearing.",
    "I love how you make every day brighter just by being yourself.",
    "When I think of comfort, happiness, and home, I think of you."
  ];
  const revealNotes = (loveNotes.length ? loveNotes : fallbackNotes).map((note, index) => ({
    title: typeof note === "object" ? note.title || `Note #${index + 1}` : `Note #${index + 1}`,
    message: typeof note === "object" ? note.message || note.text || "" : note
  })).filter((note) => note.message);
  const secretNote = {
    title: "Secret Note",
    message: "Thank you for being one of the best things that ever happened to me. I love you more than words can explain. \u2764\ufe0f"
  };
  const surpriseMessages = [
    ...revealNotes.map((note) => note.message),
    "I still choose you in every quiet moment, every busy day, and every dream I make for the future.",
    "You are the softest part of my day and the happiest thought in my heart.",
    secretNote.message
  ];
  const dailyMessage = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
  const openedNotes = new Set();
  let secretUnlocked = false;
  let secretOpened = false;

  area.innerHTML = `
    <div class="love-notes-intro">
      <article class="daily-love-note">
        <span>\ud83c\udf39 Today's Message</span>
        <p></p>
      </article>
      <div class="love-note-actions">
        <button id="surpriseLoveNote" class="primary-button" type="button">\ud83d\udc96 Surprise Me</button>
        <p id="randomLoveNote" class="random-love-note" aria-live="polite">A random message will appear here.</p>
      </div>
    </div>
    <div class="note-envelope-grid" aria-label="Reveal love notes"></div>
    <div id="loveNoteUnlock" class="love-note-unlock" hidden>
      <span>\ud83d\udc8c Special Letter Unlocked</span>
      <p>You opened every note, so here is one more promise: I will keep choosing you, celebrating you, and making memories with you.</p>
    </div>
  `;

  area.querySelector(".daily-love-note p").textContent = dailyMessage;
  const grid = area.querySelector(".note-envelope-grid");
  const unlockBox = area.querySelector("#loveNoteUnlock");
  const randomText = area.querySelector("#randomLoveNote");
  const surpriseButton = area.querySelector("#surpriseLoveNote");

  const updateSecretState = () => {
    if (secretUnlocked) return;
    secretUnlocked = openedNotes.size >= revealNotes.length;
    if (!secretUnlocked) return;

    const secretCard = grid.querySelector("[data-secret-note='true']");
    secretCard?.classList.remove("locked");
    secretCard?.removeAttribute("aria-disabled");
    secretCard?.querySelector(".note-lock")?.remove();
    showToast("Secret Note unlocked.");
    burstHearts(14);
  };

  const revealNote = (button, note, index, isSecret = false) => {
    if (isSecret && !secretUnlocked) {
      showToast("Open all four notes to unlock the Secret Note.");
      button.classList.add("locked-pulse");
      setTimeout(() => button.classList.remove("locked-pulse"), 520);
      return;
    }

    button.classList.add("open", "glowing");
    button.setAttribute("aria-expanded", "true");
    button.querySelector(".note-message").textContent = note.message;
    button.querySelector(".note-status").textContent = isSecret ? "Unlocked with love" : "Opened";
    burstHearts(isSecret ? 20 : 10);

    if (isSecret) {
      secretOpened = true;
    } else {
      openedNotes.add(index);
      updateSecretState();
    }

    if (openedNotes.size >= revealNotes.length && secretOpened) {
      unlockBox.hidden = false;
      unlockBox.classList.add("revealed");
      burstHearts(22);
    }
  };

  [...revealNotes, secretNote].forEach((note, index) => {
    const isSecret = index === revealNotes.length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `love-note-envelope${isSecret ? " locked" : ""}`;
    button.dataset.secretNote = String(isSecret);
    button.setAttribute("aria-expanded", "false");
    if (isSecret) button.setAttribute("aria-disabled", "true");
    button.innerHTML = `
      <span class="note-flap"></span>
      <span class="note-front">
        <strong>\ud83d\udc8c ${note.title}</strong>
        <small class="note-status">${isSecret ? "Locked" : "Tap to open"}</small>
        ${isSecret ? '<span class="note-lock">\ud83d\udd12</span>' : ""}
      </span>
      <span class="note-message"></span>
    `;
    button.addEventListener("click", () => revealNote(button, note, index, isSecret));
    grid.appendChild(button);
  });

  surpriseButton?.addEventListener("click", () => {
    const message = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
    randomText.textContent = message;
    randomText.classList.remove("revealed");
    void randomText.offsetWidth;
    randomText.classList.add("revealed");
    burstHearts(8);
  });
}

function buildBouquet() {
  const choices = document.getElementById("flowerChoices");
  const wrap = document.getElementById("bouquetWrap");
  const message = document.getElementById("flowerMessage");
  if (!choices || !wrap || !message) return;

  flowers.forEach((flower, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flower-choice";
    button.innerHTML = `<span>${flower.icon}</span>${flower.name}`;
    button.addEventListener("click", () => {
      document.querySelectorAll(".flower-choice").forEach((choice) => choice.classList.remove("active"));
      button.classList.add("active");
      wrap.innerHTML = Array.from({ length: 7 }, (_, stem) => (
        `<span style="--i:${stem}; --lean:${(stem - 3) * 7}deg">${flower.icon}</span>`
      )).join("");
      message.textContent = flower.message;
      wrap.classList.remove("blooming");
      void wrap.offsetWidth;
      wrap.classList.add("blooming");
      showToast(`Favorite flower saved: ${flower.name}`);
      burstHearts(10 + index * 2);
    });
    choices.appendChild(button);
  });

  choices.querySelector("button")?.click();
}

function buildCoupons() {
  const grid = document.getElementById("couponGrid");
  const message = document.getElementById("couponMessage");
  if (!grid || !message) return;

  coupons.forEach((coupon, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "coupon-card";
    card.innerHTML = `
      <span class="coupon-stub">LOVE COUPON</span>
      <strong>${coupon.title}</strong>
      <small>${coupon.note}</small>
      <span class="coupon-action">Tap to redeem</span>
    `;
    card.addEventListener("click", () => {
      if (card.classList.contains("redeemed")) return;
      card.classList.add("redeemed");
      message.textContent = `${coupon.title} redeemed. I owe you this with extra love.`;
      showToast(`${coupon.title} redeemed ♥`);
      burstHearts(14 + index);
    });
    grid.appendChild(card);
  });
}

function buildAchievements() {
  const grid = document.getElementById("achievementGrid");
  const message = document.getElementById("achievementMessage");
  if (!grid || !message) return;

  achievements.forEach((achievement, index) => {
    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = "achievement-badge";
    badge.innerHTML = `<span>${achievement.icon}</span><strong>${achievement.title}</strong>`;
    badge.addEventListener("click", () => {
      badge.classList.add("unlocked");
      message.textContent = achievement.note;
      unlockTimelineItem(achievement.title);
      burstHearts(12);
    });
    grid.appendChild(badge);
    setTimeout(() => badge.classList.add("ready"), index * 120);
  });
}

function unlockTimelineItem(title) {
  const match = [...document.querySelectorAll(".timeline-item")].find((item) => item.textContent.includes(title.replace("First ", "")));
  if (!match) return;
  document.querySelectorAll(".timeline-item").forEach((item) => item.classList.remove("active", "timeline-unlocked"));
  match.classList.add("active", "timeline-unlocked");
}

function buildBucketList() {
  const list = document.getElementById("bucketList");
  if (!list) return;

  bucketPlans.forEach((plan) => {
    const label = document.createElement("label");
    label.className = "bucket-item";
    label.innerHTML = `<input type="checkbox"><span>${plan}</span>`;
    label.querySelector("input").addEventListener("change", () => {
      label.classList.toggle("done", label.querySelector("input").checked);
      updateBucketProgress();
      if (label.classList.contains("done")) {
        showToast(`${plan} added to our future memories.`);
        burstHearts(8);
      }
    });
    list.appendChild(label);
  });

  updateBucketProgress();
}

function updateBucketProgress() {
  const boxes = [...document.querySelectorAll("#bucketList input")];
  const done = boxes.filter((box) => box.checked).length;
  const percent = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
  const bar = document.getElementById("bucketProgressBar");
  const text = document.getElementById("bucketProgressText");
  if (bar) bar.style.width = `${percent}%`;
  if (text) text.textContent = `${percent}% of our future dreams checked.`;
}

function typeLetter() {
  const target = document.getElementById("typedLetter");
  if (target.dataset.done) return;
  target.dataset.done = "true";
  // EDIT HERE: Main love letter text.
  // Use \n for a new line.
  const letter = siteConfig.loveLetter || "Dear Love,\n\nThank you for every smile, every laugh, and every memory. You make ordinary days feel warm and unforgettable. Happy Monthsary, my love. I will always choose you. ♥";
  target.classList.toggle("long-letter", letter.length > 1200);
  let i = 0;
  const chunkSize = Math.max(1, Math.ceil(letter.length / 900));
  const timer = setInterval(() => {
    i += chunkSize;
    target.textContent = letter.slice(0, i);
    if (i > letter.length) clearInterval(timer);
  }, 18);
}

function buildLegacyQuiz() {
  const box = document.getElementById("quizBox");
  if (quizIndex >= quizQuestions.length) {
    box.innerHTML = "";
    const result = document.getElementById("quizResult");
    result.textContent = `Score: ${quizScore}/${quizQuestions.length}. Secret reward unlocked: You are my always. ♥`;
    result.classList.add("reward-unlocked");
    revealSecret();
    burstHearts(20);
    return;
  }

  const question = quizQuestions[quizIndex];
  box.innerHTML = `<h3>${question.q}</h3><div class="answer-grid"></div>`;
  const answers = box.querySelector(".answer-grid");
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (option === question.a) quizScore += 1;
      quizIndex += 1;
      buildQuiz();
    });
    answers.appendChild(button);
  });
}

function buildQuiz() {
  const box = document.getElementById("quizBox");
  if (!box) return;
  quizSession = [];
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = 0;
  quizAnswers = [];
  quizRewards = loadQuizRewards();
  renderQuizIntro();
}

function renderQuizIntro() {
  const box = document.getElementById("quizBox");
  const result = document.getElementById("quizResult");
  if (result) {
    result.classList.remove("reward-unlocked");
    result.textContent = "";
  }

  box.innerHTML = `
    <div class="quiz-welcome">
      <div class="quiz-glow" aria-hidden="true"></div>
      <p class="eyebrow">Couple Game</p>
      <h3>❤️ How Well Do You Know Us? ❤️</h3>
      <p>Let's see how much you remember about our journey together.</p>
      <div class="quiz-welcome-stats" aria-label="Quiz details">
        <span>${quizQuestions.length} sweet questions</span>
        <span>No wrong answers</span>
        <span>Secret reward</span>
      </div>
      <div class="quiz-actions">
        <button id="startQuiz" class="primary-button" type="button">🎮 Start Quiz</button>
        <button id="resetQuizRewards" class="ghost-button" type="button">Reset Reward</button>
      </div>
    </div>
  `;

  box.querySelector("#startQuiz").addEventListener("click", startQuizSession);
  box.querySelector("#resetQuizRewards").addEventListener("click", () => {
    localStorage.removeItem("monthsaryQuizRewards");
    quizRewards = [];
    showToast("Quiz reward reset.");
    renderQuizIntro();
  });
}

function startQuizSession() {
  const pool = getQuizPool(quizSelectedCategory, quizIncludeSecret);
  const shuffled = quizSettings.shuffleQuestions ? shuffleList(pool) : [...pool];
  const configuredLimit = Number(quizSettings.questionsPerSession) || shuffled.length;
  const limit = Math.min(shuffled.length, Math.max(1, configuredLimit));
  quizSession = shuffled.slice(0, limit);
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = 0;
  quizAnswers = Array(quizSession.length).fill(null);
  if (!quizSession.length) {
    document.getElementById("quizResult").textContent = "No questions found for this category yet.";
    return;
  }
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const box = document.getElementById("quizBox");
  const question = quizSession[quizIndex];
  const progress = quizIndex + 1;
  const options = quizSettings.shuffleOptions ? shuffleList(question.options) : question.options;
  const selected = quizAnswers[quizIndex];
  const progressPercent = Math.round((progress / quizSession.length) * 100);
  const letters = ["A", "B", "C", "D"];

  box.innerHTML = `
    <div class="quiz-stage" data-step="${progress}">
      <div class="quiz-progress-row">
        <span>Question ${progress} of ${quizSession.length}</span>
        <span>${progressPercent}%</span>
      </div>
      <div class="quiz-progress" aria-label="Quiz progress">
        <span style="width: ${progressPercent}%"></span>
      </div>
      <div class="quiz-question-card">
        <p class="eyebrow">Memory Check ${progress}</p>
        <h3></h3>
        <div class="answer-grid"></div>
        <p class="quiz-feedback" aria-live="polite">${selected ? selected.reaction : "Choose the answer that feels most like us."}</p>
      </div>
      <div class="quiz-actions quiz-nav-actions">
        <button id="previousQuizQuestion" class="ghost-button" type="button"${quizIndex === 0 ? " disabled" : ""}>Previous</button>
        <button id="nextQuizQuestion" class="primary-button" type="button"${selected ? "" : " disabled"}>${quizIndex === quizSession.length - 1 ? "Finish Quiz" : "Next"}</button>
      </div>
    </div>
  `;

  box.querySelector(".quiz-question-card h3").textContent = question.prompt;
  const answers = box.querySelector(".answer-grid");
  options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span class="answer-letter">${letters[optionIndex] || "?"}</span><span></span>`;
    button.querySelector("span:last-child").textContent = option.text;
    button.classList.toggle("selected", selected?.text === option.text);
    button.setAttribute("aria-pressed", selected?.text === option.text ? "true" : "false");
    button.addEventListener("click", () => answerQuizQuestion(option, button));
    answers.appendChild(button);
  });

  box.querySelector("#previousQuizQuestion").addEventListener("click", () => {
    if (quizIndex === 0) return;
    quizIndex -= 1;
    renderQuizQuestion();
  });

  box.querySelector("#nextQuizQuestion").addEventListener("click", () => {
    if (!quizAnswers[quizIndex]) return;
    if (quizIndex >= quizSession.length - 1) {
      renderQuizComplete();
      return;
    }
    quizIndex += 1;
    renderQuizQuestion();
  });
}

function answerQuizQuestion(option, selectedButton) {
  const question = quizSession[quizIndex];
  const buttons = [...document.querySelectorAll("#quizBox .answer-grid button")];
  const feedback = document.querySelector("#quizBox .quiz-feedback");
  const nextButton = document.getElementById("nextQuizQuestion");
  const isCorrect = Boolean(option.correct);
  const reaction = quizReactions[Math.floor(Math.random() * quizReactions.length)];

  buttons.forEach((button) => {
    button.classList.toggle("selected", button === selectedButton);
    button.setAttribute("aria-pressed", button === selectedButton ? "true" : "false");
  });

  quizAnswers[quizIndex] = {
    text: option.text,
    correct: isCorrect,
    reaction
  };

  quizAnswered = quizAnswers.filter(Boolean).length;
  quizScore = quizAnswers.filter((answer) => answer?.correct).length;

  feedback.textContent = reaction;

  if (question.anyAnswer && question.reward) unlockQuizReward(question.reward);
  if (nextButton) nextButton.disabled = false;
  burstHearts(6);
}

function renderQuizComplete() {
  const box = document.getElementById("quizBox");
  const result = document.getElementById("quizResult");
  const unlocked = applyQuizRewardRules(100);
  revealSecret();
  box.innerHTML = `
    <div class="quiz-complete">
      <p class="eyebrow">🎉 Quiz Complete! 🎉</p>
      <h3>❤️ Thank You For Playing ❤️</h3>
      <div class="quiz-score-ring" style="--score:100%"><span>\u2764</span></div>
      <p>Every question reminded me how lucky I am to have you. No matter what your answers were, my favorite part of this quiz is still you.</p>
      <div class="special-love-message">
        <strong>💌 Secret Love Letter</strong>
        <span>My love, thank you for every memory, every laugh, every late-night conversation, and every moment we've shared. January 20, 2025 was the beginning of one of the best chapters of my life. ❤️</span>
      </div>
      <div class="quiz-actions">
        <button id="playAgainQuiz" class="primary-button" type="button">Play Again</button>
        <button id="changeQuizCategory" class="ghost-button" type="button">Back To Start</button>
      </div>
    </div>
  `;

  result.textContent = unlocked.length ? unlocked.join(" ") : "Secret love letter unlocked.";
  result.classList.add("reward-unlocked");
  document.getElementById("playAgainQuiz").addEventListener("click", startQuizSession);
  document.getElementById("changeQuizCategory").addEventListener("click", renderQuizIntro);
  launchConfetti();
  burstHearts(34);
  playQuizCompletionMusic();
}

function playQuizCompletionMusic() {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const volume = document.getElementById("volume");
  if (!audio || !audio.paused) return;

  const desired = Number(volume?.value || 0.7);
  audio.volume = 0;
  audio.play().then(() => {
    musicStarted = true;
    if (toggle) toggle.textContent = "\u275a\u275a";
    const fadeTimer = setInterval(() => {
      audio.volume = Math.min(desired, audio.volume + 0.03);
      if (audio.volume >= desired) clearInterval(fadeTimer);
    }, 120);
  }).catch(() => {
    if (toggle) toggle.textContent = "\u25b6";
  });
}

function getQuizPool(category, includeSecret) {
  return quizQuestions.filter((question) => {
    const categoryMatch = category === "all" || question.category === category;
    const secretMatch = includeSecret || !question.secret || category === "secret";
    return categoryMatch && secretMatch;
  });
}

function shuffleList(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function loadQuizRewards() {
  try {
    return JSON.parse(localStorage.getItem("monthsaryQuizRewards") || "[]");
  } catch {
    return [];
  }
}

function saveQuizRewards(rewards) {
  localStorage.setItem("monthsaryQuizRewards", JSON.stringify([...new Set(rewards.filter(Boolean))]));
}

function unlockQuizReward(reward) {
  if (!reward) return;
  quizRewards = loadQuizRewards();
  quizRewards.push(reward);
  saveQuizRewards(quizRewards);
}

function applyQuizRewardRules(percent) {
  const messages = [];
  quizRewardRules.forEach((rule) => {
    if (percent < Number(rule.minScorePercent || 0)) return;
    if (rule.message) messages.push(rule.message);
    unlockQuizReward(rule.message || rule.id || "Quiz Reward");
    if (rule.unlockSecretPage) revealSecret();
  });
  return messages;
}

let observer;
function setupReveals() {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupMusic() {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const volume = document.getElementById("volume");
  audio.volume = Number(volume.value);
  audio.loop = false;
  loadSong(0);

  toggle.addEventListener("click", () => tryPlayMusic(false));
  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
  });
  audio.addEventListener("ended", () => {
    if (!musicPlaylist.length) return;
    musicIndex = (musicIndex + 1) % musicPlaylist.length;
    loadSong(musicIndex);
    audio.play().catch(() => {});
  });
}

function loadSong(index) {
  if (!musicPlaylist.length) return;
  const song = musicPlaylist[index];
  const audio = document.getElementById("bgMusic");
  const source = audio.querySelector("source");
  const cover = document.querySelector(".music-player img");
  const title = document.getElementById("songTitle");
  const artist = document.querySelector(".music-player span");

  const songFile = normalizeAssetPath(song.file || "");
  if (source && songFile && source.getAttribute("src") !== songFile) {
    source.src = songFile;
    audio.load();
    console.info("[asset] audio source set:", songFile);
  }
  if (cover && song.cover) prepareImage(cover, song.cover, song.title || "Album cover");
  if (title) title.textContent = song.title || "Our Song";
  if (artist) artist.textContent = song.artist || "Monthsary playlist";
}

function tryPlayMusic(fade) {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  if (musicStarted && !audio.paused) {
    audio.pause();
    toggle.textContent = "▶";
    return;
  }

  audio.play().then(() => {
    musicStarted = true;
    toggle.textContent = "❚❚";
    toggle.textContent = "Pause Music";
    toggle.setAttribute("aria-label", "Pause music");
    if (fade) {
      audio.volume = 0;
      const desired = Number(document.getElementById("volume").value);
      const fadeTimer = setInterval(() => {
        audio.volume = Math.min(desired, audio.volume + 0.03);
        if (audio.volume >= desired) clearInterval(fadeTimer);
      }, 120);
    }
  }).catch((error) => {
    console.warn("[asset] audio playback blocked or failed:", audio.currentSrc || audio.src, error);
    setTimeout(() => {
      toggle.textContent = "Play Music";
      toggle.setAttribute("aria-label", "Play music");
    }, 0);
    toggle.textContent = "▶";
  });
}

function setupExtras() {
  // Letter modal will be set up by setupLetterModal()
  
  let clicks = 0;
  const hiddenHeart = document.getElementById("hiddenHeart");
  const heroHeart = document.querySelector(".hero-content h1 span");

  heroHeart?.addEventListener("click", () => {
    clicks += 1;
    if (clicks >= 3) {
      revealSecret();
      showCategory("secret");
      showToast("Hidden heart unlocked the secret page.");
    }
  });

  hiddenHeart?.addEventListener("click", () => {
    revealSecret();
    showCategory("secret");
    showToast("You found the hidden heart.");
    burstHearts(18);
  });

  let secretBuffer = "";
  window.addEventListener("keydown", (event) => {
    secretBuffer = `${secretBuffer}${event.key.toLowerCase()}`.slice(-4);
    if (secretBuffer === "love") {
      revealSecret();
      showCategory("secret");
      showToast("Secret passcode accepted: LOVE.");
      burstHearts(18);
    }
  });
}

function setupLetterModal() {
  const modal = document.getElementById("letterModal");
  const closeBtn = document.getElementById("closeLetterModal");
  const nextBtn = document.getElementById("nextLetterBtn");

  if (!modal) return;

  closeBtn?.addEventListener("click", () => {
    modal.close();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.close();
    }
  });

  nextBtn?.addEventListener("click", () => {
    // Get a random letter and open it
    const letters = siteConfig.letters || [];
    if (letters.length > 0) {
      const randomLetter = letters[Math.floor(Math.random() * letters.length)];
      openLetterModal(randomLetter.id);
    }
  });
}

function openLetterModal(letterId) {
  const modal = document.getElementById("letterModal");
  const letters = siteConfig.letters || [];
  const letter = letters.find((l) => l.id === letterId);

  if (!letter || !modal) return;

  // Update modal content
  document.getElementById("letterEmoji").textContent = letter.emoji;
  document.getElementById("letterTitle").textContent = letter.title;
  document.getElementById("letterMessage").textContent = letter.message;

  // Add fade-in animation
  modal.classList.remove("fade-in");
  void modal.offsetWidth; // Trigger reflow
  modal.classList.add("fade-in");

  // Show modal
  if (typeof modal.showModal === "function") {
    modal.showModal();
  }

  // Create floating hearts
  createFloatingHearts();
  burstHearts(6);
}

function createFloatingHearts() {
  const container = document.querySelector(".floating-hearts");
  if (!container) return;

  container.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "❤️";
    heart.style.setProperty("--delay", `${i * 0.1}s`);
    heart.style.setProperty("--duration", `${2 + Math.random()}s`);
    heart.style.setProperty("--offset-x", `${Math.random() * 100 - 50}px`);
    container.appendChild(heart);
  }
}

function applyTimeGreeting() {
  const el = document.getElementById("timeGreeting");
  if (!el) return;

  const now = new Date();
  const hours = now.getHours();

  // Morning: 5:00 - 11:59, Night: 18:00 - 4:59
  let text = "Good morning, love ☀️";
  if (hours >= 18 || hours < 5) text = "Sweet dreams, my love 🌙";
  else if (hours >= 12 && hours < 18) text = "Hello my love 🌸";

  el.textContent = text;

  // Small toast to reinforce the vibe.
  try {
    if (el.textContent.includes("Good morning")) showToast("Good morning, love ☀️");
    else if (el.textContent.includes("Sweet dreams")) showToast("Sweet dreams, my love 🌙");
  } catch {}
}

function buildJourneyMap() {
  const map = document.getElementById("journeyMap");
  if (!map) return;

  const journeyItems = journeyMemories
    .filter((m) => (m.title || "").toLowerCase() !== "today");
  const featuredMemory =
    journeyItems.find((m) => (m.title || "").toLowerCase() === "love & light") ||
    journeyItems[journeyItems.length - 1];

  map.innerHTML = "";
  if (!featuredMemory) return;
  const items = [featuredMemory];

  const grid = document.createElement("div");
  grid.className = "journey-grid";

  items.forEach((m, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "journey-node";
    btn.style.setProperty("--i", i);
    btn.innerHTML = `
      <img src="${m.img}" alt="${m.title}" loading="lazy" decoding="async">
      <span class="journey-icon">📍</span>
      <span class="journey-title">${m.title}</span>
      <span class="journey-sub">${m.date}</span>
    `;
    prepareImage(btn.querySelector("img"), m.img, m.title);
    btn.addEventListener("click", () => {
      openLightbox(m);
      burstHearts(10);
    });
    grid.appendChild(btn);
  });

  map.appendChild(grid);
}

function buildCalendar() {
  const calendarRoot = document.getElementById("relationshipCalendar");
  if (!calendarRoot) return;

  const special = calendarMemories
    .filter((m) => m && m.title && m.date && (m.title.toLowerCase().includes("first") || m.title.toLowerCase().includes("monthsary") || m.title.toLowerCase().includes("today") === false))
    .slice(0, 20);

  // Parse dates like "May 25, 2025" or "June 2025".
  // For "June 2025" JS treats it as June 1st.
  const events = special
    .map((m) => {
      const parsed = new Date(m.date);
      if (Number.isNaN(parsed.getTime())) return null;
      return {
        ...m,
        dt: parsed
      };
    })
    .filter(Boolean);


  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  const header = document.createElement("div");
  header.className = "cal-header";
  header.innerHTML = `
    <button class="cal-nav" type="button" aria-label="Previous month">‹</button>
    <strong class="cal-title">${now.toLocaleString(undefined, { month: "long", year: "numeric" })}</strong>
    <button class="cal-nav" type="button" aria-label="Next month">›</button>
  `;

  const grid = document.createElement("div");
  grid.className = "cal-grid";

  const dow = document.createElement("div");
  dow.className = "cal-dow";
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((d) => {
    const cell = document.createElement("div");
    cell.textContent = d;
    dow.appendChild(cell);
  });

  const renderMonth = (y, m) => {
    grid.innerHTML = "";

    const fd = new Date(y, m, 1);
    const ld = new Date(y, m + 1, 0);
    const dim = ld.getDate();
    const startDow = fd.getDay();

    // Leading blanks
    for (let i = 0; i < startDow; i++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cal-day cal-empty";
      cell.disabled = true;
      grid.appendChild(cell);
    }

    for (let day = 1; day <= dim; day++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cal-day";
      cell.textContent = String(day);

      const clickedDate = new Date(y, m, day);
      const match = events.find((e) =>
        e.dt.getFullYear() === clickedDate.getFullYear() &&
        e.dt.getMonth() === clickedDate.getMonth() &&
        e.dt.getDate() === clickedDate.getDate()
      );

      if (match) {
        cell.classList.add("cal-special");
        cell.title = `${match.title} — ${match.memory}`;
        cell.addEventListener("click", () => openLightbox(match));
      }

      grid.appendChild(cell);
    }
  };

  const mount = (y, m) => {
    calendarRoot.innerHTML = "";
    const titleText = new Date(y, m, 1).toLocaleString(undefined, { month: "long", year: "numeric" });
    header.querySelector(".cal-title").textContent = titleText;
    renderMonth(y, m);
    calendarRoot.appendChild(header);
    calendarRoot.appendChild(dow);
    calendarRoot.appendChild(grid);
  };

  let curY = year;
  let curM = month;

  header.querySelectorAll(".cal-nav").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isPrev = btn.textContent.includes("‹");
      curM += isPrev ? -1 : 1;
      if (curM < 0) { curM = 11; curY -= 1; }
      if (curM > 11) { curM = 0; curY += 1; }
      mount(curY, curM);
      burstHearts(5);
    });
  });

  mount(curY, curM);
}

function buildCapsule() {
  const vault = document.getElementById("capsuleContent");
  const countdownEl = document.getElementById("capsuleCountdown");
  if (!vault || !countdownEl) return;

  // Next monthsary = startDate + N months where N makes it future relative to now.
  const base = new Date(startDate);
  const now = new Date();

  const monthsDiff = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  let diff = monthsDiff(base, now);

  // Ensure next is in the future
  const candidate = new Date(base.getFullYear(), base.getMonth() + diff, base.getDate());
  if (candidate <= now) diff += 1;

  const next = new Date(base.getFullYear(), base.getMonth() + diff, base.getDate());

  const update = () => {
    const t = next - new Date();
    if (t <= 0) {
      vault.hidden = false;
      countdownEl.textContent = "It’s time. Opened with love ♥";
      burstHearts(22);
      clearInterval(timer);
      return;
    }
    const days = Math.floor(t / 86400000);
    const hours = Math.floor((t % 86400000) / 3600000);
    const mins = Math.floor((t % 3600000) / 60000);
    countdownEl.textContent = `Counting down: ${days}d ${hours}h ${mins}m`;
  };

  vault.hidden = true;
  update();
  const timer = setInterval(update, 60000);
}

function buildSecretHunt() {
  const secret = document.getElementById("secret");
  const secretNav = document.getElementById("secretNav");
  const marker = document.getElementById("hiddenHeart");

  if (!secret) return;
  const total = 10;
  let found = 0;

  // If already unlocked, no need.
  const already = localStorage.getItem("secretHeartsFound");
  if (already) {
    found = Number(already) || 0;
    if (found >= total) {
      secret.hidden = false;
      if (secretNav) secretNav.hidden = false;
      return;
    }
  }

  // Create hearts overlay (avoid interfering with layout)
  const layerId = "secretHuntLayer";
  let layer = document.getElementById(layerId);
  if (!layer) {
    layer = document.createElement("div");
    layer.id = layerId;
    layer.setAttribute("aria-hidden", "true");
    layer.style.position = "fixed";
    layer.style.inset = "0";
    layer.style.zIndex = "44";
    layer.style.pointerEvents = "none";
    document.body.appendChild(layer);
  }

  layer.innerHTML = "";

  const place = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    return {
      left: Math.random() * (w - 60) + 20,
      top: Math.random() * (h - 120) + 60
    };
  };

  const cells = [];
  for (let i = 0; i < total; i++) {
    const pos = place();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hunt-heart";
    btn.textContent = "♥";
    btn.style.position = "absolute";
    btn.style.left = `${pos.left}px`;
    btn.style.top = `${pos.top}px`;
    btn.style.zIndex = "45";
    btn.style.pointerEvents = "auto";

    btn.addEventListener("click", () => {
      if (btn.dataset.found === "1") return;
      btn.dataset.found = "1";
      btn.classList.add("hunt-heart-found");
      btn.disabled = true;
      found += 1;
      localStorage.setItem("secretHeartsFound", String(found));
      burstHearts(8);
      showToast(`Heart found: ${found}/${total} ♥`);
      if (found >= total) {
        localStorage.setItem("secretHeartsFound", String(total));
        secret.hidden = false;
        if (secretNav) secretNav.hidden = false;
        showToast("You unlocked the Secret Page ♥");
        marker?.classList.add("unlocked");
        layer.remove();
      }
    });

    layer.appendChild(btn);
    cells.push(btn);
  }
}

function setupCategoryNavigation() {

  // Only handle direct button clicks.
  // Avoid double-triggering caused by a document-level click handler.
  document.querySelectorAll("[data-category]").forEach((control) => {
    control.addEventListener("click", (e) => {
      e.preventDefault();
      showCategory(control.dataset.category);
    });
  });

  showCategory("home", false);
}

function showCategory(category, scroll = true) {
  const nextPanel = document.querySelector(`[data-panel="${category}"]`);
  if (!nextPanel) return;
  if (nextPanel.hidden && category !== "secret") nextPanel.hidden = false;
  if (nextPanel.hidden) return;

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });

  document.querySelectorAll(".category-panel").forEach((panel) => {
    panel.classList.toggle("active", panel === nextPanel);
  });

  document.querySelectorAll(".top-nav [data-category]").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  if (observer) {
    nextPanel.querySelectorAll(".reveal").forEach((el) => {
      observer.unobserve(el);
      observer.observe(el);
    });
  }
  if (scroll) nextPanel.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  if (category === "letter") typeLetter();
  if (category === "finale") {
    startFireworks();
    if (!finaleCelebrated) {
      finaleCelebrated = true;
      launchConfetti();
      burstHearts(28);
    }
  }
}

function revealSecret() {
  const secret = document.getElementById("secret");
  secret.hidden = false;
  document.getElementById("secretNav").hidden = false;
  secret.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

function startHearts() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => createHeart(), 750);
}

function burstHearts(count) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i += 1) {
    setTimeout(createHeart, i * 45);
  }
}

function createHeart() {
  const layer = document.getElementById("heartLayer");
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${16 + Math.random() * 28}px`;
  heart.style.setProperty("--drift", `${-40 + Math.random() * 80}px`);
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  layer.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

function launchConfetti() {
  const colors = ["#ffd6e5", "#d7a45a", "#c9b7ff", "#ffffff", "#d95c7c"];
  for (let i = 0; i < 80; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--fall", `${70 + Math.random() * 30}vh`);
    piece.style.setProperty("--spin", `${180 + Math.random() * 540}deg`);
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}

function startSweetPopups() {
  setInterval(() => {
    if (!sweetMessages.length) return;
    showToast(sweetMessages[Math.floor(Math.random() * sweetMessages.length)]);
  }, 18000);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "glass";
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed",
    left: "50%",
    top: "84px",
    zIndex: 60,
    maxWidth: "min(420px, calc(100% - 32px))",
    padding: "14px 18px",
    borderRadius: "18px",
    color: "#8f244a",
    fontWeight: "800",
    textAlign: "center",
    transform: "translateX(-50%) translateY(-18px)",
    opacity: "0",
    transition: "0.35s ease"
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(-18px)";
    setTimeout(() => toast.remove(), 380);
  }, 3600);
}

function startFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  const sparks = [];

  function resize() {
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function addFirework() {
    const x = Math.random() * canvas.offsetWidth;
    const y = Math.random() * canvas.offsetHeight * 0.55;
    const colors = ["#ffd6e5", "#d7a45a", "#c9b7ff", "#ffffff"];
    for (let i = 0; i < 42; i += 1) {
      const angle = (Math.PI * 2 * i) / 42;
      const speed = 1.2 + Math.random() * 3.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    sparks.forEach((spark, index) => {
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vy += 0.025;
      spark.life -= 1;
      ctx.globalAlpha = Math.max(spark.life / 70, 0);
      ctx.fillStyle = spark.color;
      ctx.beginPath();
      ctx.arc(spark.x, spark.y, 2.1, 0, Math.PI * 2);
      ctx.fill();
      if (spark.life <= 0) sparks.splice(index, 1);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
  setInterval(addFirework, 1150);
}

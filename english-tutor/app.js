/* 영어 튜터 — 메인 로직 (단어·발음·라이팅·품사 도우미·보상) */
(function () {
  "use strict";

  /* ============================================================
     0. 작은 도우미들
     ============================================================ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normWord = (s) => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z'\s-]/g, " ").replace(/\s+/g, " ").trim();
  const normKey = (s) => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, "").replace(/\s+/g, " ").trim();

  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2600);
  }

  /* ============================================================
     1. 내장 단어장 색인 & 동사 활용/복수형 사전
     ============================================================ */
  const DB = window.WORD_DB || {};
  const HEADWORDS = Object.keys(DB);
  const POS_LABELS = window.POS_LABELS || {};

  const POS_SETS = { noun: new Set(), verb: new Set(), adj: new Set(), adv: new Set(), prep: new Set(), pron: new Set(), det: new Set(), interj: new Set() };
  HEADWORDS.forEach((w) => {
    (DB[w] || []).forEach((sense) => {
      if (!POS_SETS[sense.pos]) POS_SETS[sense.pos] = new Set();
      POS_SETS[sense.pos].add(w);
    });
  });

  const UNCOUNTABLE = new Set(["water", "milk", "bread", "rice", "food", "meat", "soup", "juice", "cheese", "music", "time", "money", "homework", "snow", "rain", "grass", "weather", "love", "help", "work", "wind"]);
  const IRREGULAR_PLURALS = { leaf: "leaves", sheep: "sheep", fish: "fish", mouse: "mice", person: "people", child: "children", man: "men", woman: "women", foot: "feet", tooth: "teeth", goose: "geese", tomato: "tomatoes", potato: "potatoes" };
  const PLURAL_TO_SINGULAR = {};

  function pluralize(noun) {
    if (IRREGULAR_PLURALS[noun]) return IRREGULAR_PLURALS[noun];
    if (/(s|x|z|ch|sh)$/.test(noun)) return noun + "es";
    if (/[^aeiou]y$/.test(noun)) return noun.slice(0, -1) + "ies";
    return noun + "s";
  }

  const PLURAL_ONLY = new Set(["shoes", "socks", "pants", "glasses", "people", "clothes"]);
  const NOUN_SINGULAR = new Set();
  POS_SETS.noun.forEach((w) => {
    if (w.indexOf(" ") !== -1) return;
    if (PLURAL_ONLY.has(w)) return;
    NOUN_SINGULAR.add(w);
    const pl = pluralize(w);
    if (pl !== w) PLURAL_TO_SINGULAR[pl] = w;
    if (IRREGULAR_PLURALS[w] && IRREGULAR_PLURALS[w] !== w) PLURAL_TO_SINGULAR[IRREGULAR_PLURALS[w]] = w;
  });
  PLURAL_TO_SINGULAR["people"] = "person";
  PLURAL_TO_SINGULAR["mice"] = "mouse";
  PLURAL_TO_SINGULAR["leaves"] = "leaf";
  PLURAL_TO_SINGULAR["shoes"] = "shoe";
  PLURAL_TO_SINGULAR["socks"] = "sock";
  PLURAL_TO_SINGULAR["pants"] = "pants";
  PLURAL_TO_SINGULAR["glasses"] = "glasses";
  PLURAL_TO_SINGULAR["teeth"] = "tooth";
  PLURAL_TO_SINGULAR["feet"] = "foot";

  const BE_FORMS = ["am", "is", "are", "was", "were", "be", "been", "being"];
  const IRREG_VERBS = {
    be: { s: "is", past: "was", pp: "been", ing: "being", extra: ["am", "are", "were"] },
    have: { s: "has", past: "had", pp: "had", ing: "having" },
    do: { s: "does", past: "did", pp: "done", ing: "doing" },
    go: { s: "goes", past: "went", pp: "gone", ing: "going" },
    come: { s: "comes", past: "came", pp: "come", ing: "coming" },
    eat: { s: "eats", past: "ate", pp: "eaten", ing: "eating" },
    run: { s: "runs", past: "ran", pp: "run", ing: "running" },
    swim: { s: "swims", past: "swam", pp: "swum", ing: "swimming" },
    fly: { s: "flies", past: "flew", pp: "flown", ing: "flying" },
    sing: { s: "sings", past: "sang", pp: "sung", ing: "singing" },
    write: { s: "writes", past: "wrote", pp: "written", ing: "writing" },
    draw: { s: "draws", past: "drew", pp: "drawn", ing: "drawing" },
    see: { s: "sees", past: "saw", pp: "seen", ing: "seeing" },
    make: { s: "makes", past: "made", pp: "made", ing: "making" },
    take: { s: "takes", past: "took", pp: "taken", ing: "taking" },
    give: { s: "gives", past: "gave", pp: "given", ing: "giving" },
    get: { s: "gets", past: "got", pp: "gotten", ing: "getting" },
    put: { s: "puts", past: "put", pp: "put", ing: "putting" },
    sit: { s: "sits", past: "sat", pp: "sat", ing: "sitting" },
    stand: { s: "stands", past: "stood", pp: "stood", ing: "standing" },
    sleep: { s: "sleeps", past: "slept", pp: "slept", ing: "sleeping" },
    wake: { s: "wakes", past: "woke", pp: "woken", ing: "waking" },
    say: { s: "says", past: "said", pp: "said", ing: "saying" },
    tell: { s: "tells", past: "told", pp: "told", ing: "telling" },
    think: { s: "thinks", past: "thought", pp: "thought", ing: "thinking" },
    know: { s: "knows", past: "knew", pp: "known", ing: "knowing" },
    find: { s: "finds", past: "found", pp: "found", ing: "finding" },
    buy: { s: "buys", past: "bought", pp: "bought", ing: "buying" },
    sell: { s: "sells", past: "sold", pp: "sold", ing: "selling" },
    pay: { s: "pays", past: "paid", pp: "paid", ing: "paying" },
    wear: { s: "wears", past: "wore", pp: "worn", ing: "wearing" },
    throw: { s: "throws", past: "threw", pp: "thrown", ing: "throwing" },
    catch: { s: "catches", past: "caught", pp: "caught", ing: "catching" },
    cut: { s: "cuts", past: "cut", pp: "cut", ing: "cutting" },
    begin: { s: "begins", past: "began", pp: "begun", ing: "beginning" },
    win: { s: "wins", past: "won", pp: "won", ing: "winning" },
    lose: { s: "loses", past: "lost", pp: "lost", ing: "losing" },
    become: { s: "becomes", past: "became", pp: "become", ing: "becoming" },
    grow: { s: "grows", past: "grew", pp: "grown", ing: "growing" },
    build: { s: "builds", past: "built", pp: "built", ing: "building" },
    break: { s: "breaks", past: "broke", pp: "broken", ing: "breaking" },
    meet: { s: "meets", past: "met", pp: "met", ing: "meeting" },
    send: { s: "sends", past: "sent", pp: "sent", ing: "sending" },
    bring: { s: "brings", past: "brought", pp: "brought", ing: "bringing" },
    hold: { s: "holds", past: "held", pp: "held", ing: "holding" },
    hear: { s: "hears", past: "heard", pp: "heard", ing: "hearing" },
    teach: { s: "teaches", past: "taught", pp: "taught", ing: "teaching" },
    choose: { s: "chooses", past: "chose", pp: "chosen", ing: "choosing" },
    forget: { s: "forgets", past: "forgot", pp: "forgotten", ing: "forgetting" },
    ride: { s: "rides", past: "rode", pp: "ridden", ing: "riding" },
    drive: { s: "drives", past: "drove", pp: "driven", ing: "driving" },
    drink: { s: "drinks", past: "drank", pp: "drunk", ing: "drinking" },
    feel: { s: "feels", past: "felt", pp: "felt", ing: "feeling" },
    read: { s: "reads", past: "read", pp: "read", ing: "reading" }
  };

  const VERB_FORMS = {}; // form -> [{base, kind}]
  function addForm(form, base, kind) {
    if (!form) return;
    if (!VERB_FORMS[form]) VERB_FORMS[form] = [];
    if (!VERB_FORMS[form].some((x) => x.base === base && x.kind === kind)) VERB_FORMS[form].push({ base: base, kind: kind });
  }
  function regS(base) {
    if (/(s|x|z|ch|sh|o)$/.test(base)) return base + "es";
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + "ies";
    return base + "s";
  }
  function regEd(base) {
    if (/e$/.test(base)) return base + "d";
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + "ied";
    if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base) && !/^(eat|read|put|cut|run|sit|get|win|hit|let|set|cost|draw)$/.test(base)) return base + base.slice(-1) + "ed";
    return base + "ed";
  }
  function regIng(base) {
    if (/ie$/.test(base)) return base.slice(0, -2) + "ying";
    if (/[^e]e$/.test(base)) return base.slice(0, -1) + "ing";
    if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base)) return base + base.slice(-1) + "ing";
    return base + "ing";
  }
  POS_SETS.verb.forEach((w) => {
    if (w.indexOf(" ") !== -1) return;
    addForm(w, w, "base");
    if (IRREG_VERBS[w]) {
      const r = IRREG_VERBS[w];
      if (w === "be") {
        addForm("am", "be", "be");
        addForm("is", "be", "be");
        addForm("are", "be", "be");
        addForm("was", "be", "past");
        addForm("were", "be", "past");
        addForm("been", "be", "pp");
        addForm("being", "be", "ing");
      } else {
        addForm(r.s, w, "s");
        addForm(r.past, w, "past");
        addForm(r.pp, w, "pp");
        addForm(r.ing, w, "ing");
        (r.extra || []).forEach((f) => addForm(f, w, "past"));
      }
    } else {
      addForm(regS(w), w, "s");
      addForm(regEd(w), w, "past");
      addForm(regEd(w), w, "pp");
      addForm(regIng(w), w, "ing");
    }
  });
  // a few extra forms that often appear
  addForm("don't", "do", "base"); addForm("doesn't", "do", "s"); addForm("didn't", "do", "past");
  addForm("isn't", "be", "be"); addForm("aren't", "be", "be"); addForm("wasn't", "be", "past"); addForm("weren't", "be", "past");
  addForm("can't", "can", "base"); addForm("won't", "will", "base");

  function verbKinds(w) {
    const arr = VERB_FORMS[w];
    if (!arr) return [];
    const out = [];
    arr.forEach((x) => { if (out.indexOf(x.kind) === -1) out.push(x.kind); });
    return out;
  }
  const isVerbToken = (w) => !!VERB_FORMS[w];
  const isBeWord = (w) => ["am", "is", "are", "was", "were"].indexOf(w) !== -1;

  const ADJ_SET = POS_SETS.adj || new Set();
  const PREP_SET = POS_SETS.prep || new Set();
  const PRON_SET = POS_SETS.pron || new Set();
  const DET_SET = POS_SETS.det || new Set();
  const MODALS = new Set(["can", "could", "will", "would", "should", "must", "may", "might"]);
  const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const DETS = ["my", "your", "his", "her", "our", "their", "the", "a", "an", "this", "that", "these", "those"];
  const PROPER_NOUNS = new Set(["korea", "english", "jeju", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]);
  const PLACE_NOUNS = new Set(["school", "park", "library", "hospital", "zoo", "beach", "farm", "mountain", "room", "kitchen", "bedroom", "bathroom", "city", "town", "sea", "lake", "river", "store", "market", "house", "korea", "jeju", "home"]);
  const MOVEMENT_VERBS = new Set(["go", "goes", "went", "going", "come", "comes", "came", "coming", "live", "lives", "lived", "move", "moves", "moved", "walk", "walks", "walked", "run", "runs", "ran", "ride", "rides", "rode", "drive", "drives", "drove", "fly", "flies", "flew", "swim", "swims", "swam"]);
  const LINK_VERBS = new Set(["want", "wants", "wanted", "need", "needs", "needed", "like", "likes", "liked", "love", "loves", "loved", "try", "tries", "tried", "hope", "hopes", "hoped", "wish", "wishes", "wished", "begin", "begins", "began", "start", "starts", "started", "learn", "learns", "learned", "choose", "chooses", "chose", "remember", "forget", "forgets", "plan", "plans"]);
  const PAST_MARKERS = new Set(["yesterday", "ago", "earlier"]);
  const CONTRACTIONS = new Set(["dont", "cant", "wont", "im", "ive", "isnt", "arent", "wasnt", "werent", "didnt", "doesnt", "havent", "hasnt", "couldnt", "shouldnt", "wouldnt", "thats", "whats", "lets"]);

  /* ============================================================
     2. 상태 저장 (별·배지·노트·설정)
     ============================================================ */
  const STATE_KEY = "englishTutorState_v1";
  function defaultState() {
    return {
      stars: 0,
      sentences: [],
      badges: [],
      completedMissions: [],
      helperViews: {},
      stats: { lookups: 0, pronChecks: 0, sentences: 0, firstTry: 0, selfFixed: 0, adjSentences: 0, prepSentences: 0, missionsCompleted: 0 },
      settings: { aiKey: "" },
      lastMissionId: null
    };
  }
  let state = defaultState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(defaultState(), parsed);
        state.stats = Object.assign(defaultState().stats, parsed.stats || {});
        state.settings = Object.assign(defaultState().settings, parsed.settings || {});
        state.helperViews = parsed.helperViews || {};
        state.sentences = parsed.sentences || [];
        state.badges = parsed.badges || [];
        state.completedMissions = parsed.completedMissions || [];
      }
    } catch (e) { state = defaultState(); }
  }
  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) { /* 저장 공간이 없어도 계속 동작 */ }
  }
  function awardBadges() {
    const newly = [];
    (window.BADGES || []).forEach((b) => {
      if (state.badges.indexOf(b.id) === -1) {
        let ok = false;
        try { ok = !!b.check(state); } catch (e) { ok = false; }
        if (ok) { state.badges.push(b.id); newly.push(b); }
      }
    });
    if (newly.length) saveState();
    return newly;
  }

  /* ============================================================
     3. 단어 탭 — 입력 제한(3개 이상 단어 차단)
     ============================================================ */
  const BLOCK_MESSAGE = "문장 전체는 통역해 주지 않아요! 영어 단어는 3개 미만(1~2개)으로만 넣어 주세요.";

  function countEnglishWords(raw) {
    return String(raw || "").trim().split(/\s+/).filter((tok) => /[A-Za-z]/.test(tok)).length;
  }

  function showBlockMessage() {
    $("#word-result").innerHTML = "";
    $("#word-suggestions").innerHTML = "";
    $("#word-block").classList.remove("hidden");
    const block = $("#word-block");
    block.style.animation = "none";
    // 다시 애니메이션이 보이도록
    void block.offsetWidth;
    block.style.animation = "";
  }
  function hideBlockMessage() {
    $("#word-block").classList.add("hidden");
  }

  /* ============================================================
     4. 단어 찾기 — 내장 단어장 + 무료 영영사전 API + 선택 AI
     ============================================================ */
  let currentLookup = null; // {word, senses, source}
  const DICT_CACHE_KEY = "englishTutorDict_v2";
  function readDictCache() {
    try { return JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writeDictCache(obj) {
    try {
      const keys = Object.keys(obj);
      if (keys.length > 60) keys.slice(0, keys.length - 60).forEach((k) => delete obj[k]);
      localStorage.setItem(DICT_CACHE_KEY, JSON.stringify(obj));
    } catch (e) { /* ignore */ }
  }

  function findLemma(key) {
    if (DB[key]) return { base: key, note: "" };
    if (PLURAL_TO_SINGULAR[key] && DB[PLURAL_TO_SINGULAR[key]]) {
      return { base: PLURAL_TO_SINGULAR[key], note: "‘" + key + "’는 ‘" + PLURAL_TO_SINGULAR[key] + "’의 복수형이에요!" };
    }
    const vf = VERB_FORMS[key];
    if (vf && vf.length && DB[vf[0].base]) {
      const info = vf[0];
      const labels = { s: "3인칭 단수(현재)형", past: "과거형", pp: "과거분사형", ing: "~하는 중(-ing)형", be: "be동사", base: "기본형" };
      if (info.base !== key && labels[info.kind]) {
        return { base: info.base, note: "‘" + key + "’는 ‘" + info.base + "’의 " + labels[info.kind] + "이에요!" };
      }
      return { base: info.base, note: "" };
    }
    return null;
  }

  /* 품사 이름 + 한글 설명 — 내장 단어카드와 사전 결과카드에서 같이 씁니다. */
  const POS_GLOSS = window.POS_GLOSS || {};
  const POS_ALIAS = {
    noun: "noun", "proper noun": "noun", noun_phrase: "noun",
    verb: "verb", "verb phrase": "verb",
    adjective: "adj", adj: "adj",
    adverb: "adv", adv: "adv",
    preposition: "prep", prep: "prep", particle: "prep",
    pronoun: "pron", pron: "pron",
    determiner: "det", det: "det", article: "det",
    conjunction: "conj", conj: "conj",
    interjection: "interj", interj: "interj", exclamation: "interj",
    numeral: "other", number: "other"
  };
  function normPos(pos) {
    const key = String(pos || "").toLowerCase().trim();
    return POS_ALIAS[key] || "other";
  }
  function posInfo(pos) {
    const key = normPos(pos);
    return { key: key, lab: POS_LABELS[key] || POS_LABELS.other, gloss: POS_GLOSS[key] || POS_GLOSS.other || "" };
  }
  /* 품사는 '명사 (noun · 이름: 사람·사물·장소)'처럼 짧은 괄호 표기를 카드마다 반복해 보여 줍니다. */
  function posBadgeHtml(pos, extra) {
    const info = posInfo(pos);
    const en = String(info.lab.en || "").toLowerCase();
    const short = String(info.lab.short || "");
    const paren = [];
    if (en && info.key !== "other") paren.push('<i class="pb-en">' + esc(en) + "</i>");
    if (short) paren.push(esc(short));
    return '<span class="pos-badge pos-' + esc(info.key) + '">' + info.lab.emoji + " <b>" + esc(info.lab.ko) + "</b>" +
      (paren.length ? ' <span class="pb-paren">(' + paren.join(" · ") + ")</span>" : "") +
      (extra ? ' <span class="pb-extra">· ' + esc(extra) + "</span>" : "") + "</span>";
  }

  /* 구절 아래에 붙는 품사 포인트 한 줄 (한글 상황 설명 대신) */
  const POS_POINT = {
    noun: "a·the·my 같은 말이나 동사 뒤에서 이름을 말할 때 써요.",
    verb: "주어 다음에서 '무엇을 한다'고 말할 때 써요. 명령문에서는 맨 앞에!",
    adj: "명사 앞이나 be동사 뒤에서 '어떤지'를 꾸며 줄 때 써요.",
    adv: "동사·형용사 곁에서 '어떻게, 얼마나'를 더할 때 써요.",
    prep: "명사 앞에 서서 장소·시간·방향을 알려 줄 때 써요.",
    pron: "이미 나온 사람이나 물건을 다시 가리킬 때 써요.",
    det: "명사 앞에서 어떤 것인지 콕 정해 줄 때 써요.",
    conj: "두 가지를 '왜냐하면, 그리고'처럼 이어 줄 때 써요.",
    interj: "놀람·기쁨·인사를 짧게 외칠 때 써요.",
    other: ""
  };

  /* ============================================================
     비슷한 말(동의어) · 반대말(반의어)
     - 내장 단어는 rel.js의 window.WORD_REL[단어][품사] = { syn: [...], ant: [...] }
     - 사전에서 찾은 낱말은 dictionaryapi.dev 응답의 synonyms/antonyms를 모아 씁니다
     - 낱말을 누르면 그 낱말의 뜻을 바로 찾아 줍니다(아래 bindEvents의 data-action="related")
     ============================================================ */
  function relEntry(word, pos) {
    const map = window.WORD_REL || {};
    const entry = map[String(word || "").toLowerCase()];
    const row = entry && entry[normPos(pos)];
    return row && (row.syn || row.ant) ? row : null;
  }

  /* 연결된 낱말 옆에 붙일 짧은 한국어 뜻(내장 단어장에 있을 때만) */
  function relWordKo(w) {
    const senses = DB[w];
    if (!senses || !senses.length) return "";
    return String(senses[0].ko || "").split(",")[0].trim();
  }

  /* 같은 낱말·너무 긴 구절·철자만 바뀐 형태(-s·-ing·-ish 등)는 빼고, 중복을 지우고, 최대 5개 */
  function tidyRelated(list, word, preferBuiltin) {
    const out = [];
    (list || []).forEach((x) => {
      const key = normKey(x);
      if (!key || key === word) return;
      if (key.split(" ").length > 2) return;
      if (key.length > 18) return;
      // lively → lifey, large → largeish 처럼 사전이 만들어 낸 변형은 보여 주지 않습니다
      if (key.indexOf(word) === 0 && key.length - word.length <= 4) return;
      if (preferBuiltin && !DB[key] && levenshtein(key, word) <= 2) return;
      if (out.indexOf(key) !== -1) return;
      out.push(key);
    });
    if (preferBuiltin) {
      out.sort((a, b) => (DB[a] ? 0 : 1) - (DB[b] ? 0 : 1) || a.length - b.length || a.localeCompare(b));
      // 내장 단어장에 아이가 바로 이해할 낱말이 2개 이상 있으면 그것만 보여 줍니다
      // (사전이 함께 주는 어려운 낱말까지 섮이면 카드가 복잡해져서요)
      const builtin = out.filter((x) => DB[x]);
      if (builtin.length >= 2) return builtin.slice(0, 5);
    }
    return out.slice(0, 5);
  }

  function relChipHtml(w) {
    const key = normKey(w);
    if (!key) return "";
    const ko = relWordKo(key);
    return '<button class="rel-chip" type="button" data-action="related" data-word="' + esc(key) + '" aria-label="' + esc(key) + ' 뜻 찾아보기">' +
      '<span class="rel-en" lang="en">' + esc(key) + '</span>' +
      (ko ? '<span class="rel-ko">' + esc(ko) + "</span>" : "") + "</button>";
  }

  /* 내장 단어는 직접 넣은 목록만, 사전 단어는 사전이 준 목록을 씁니다. */
  function relBoxHtml(word, pos, apiSyn, apiAnt) {
    const row = relEntry(word, pos);
    let syn = [];
    let ant = [];
    if (row) {
      syn = tidyRelated(row.syn || [], word, false);
      ant = tidyRelated(row.ant || [], word, false);
    } else {
      syn = tidyRelated(apiSyn || [], word, true);
      ant = tidyRelated(apiAnt || [], word, true);
    }
    if (!syn.length && !ant.length) return "";
    return '<div class="rel-box">' +
      (syn.length ? '<div class="rel-row"><span class="rel-title">🔁 비슷한 말 <i>(동의어)</i></span><span class="rel-chips">' + syn.map(relChipHtml).join("") + "</span></div>" : "") +
      (ant.length ? '<div class="rel-row"><span class="rel-title">↔️ 반대말 <i>(반의어)</i></span><span class="rel-chips">' + ant.map(relChipHtml).join("") + "</span></div>" : "") +
      '<p class="rel-hint">낱말을 누르면 그 낱말의 뜻을 바로 찾아 줘요! 👆</p>' +
      "</div>";
  }

  /* 내장 단어장의 품사별 짧은 영어 구절 — window.WORD_WHERE[단어][품사] = [[영어 구절, 짧은 뜻], ...] */
  function wherePhrases(word, pos) {
    const map = window.WORD_WHERE || {};
    const entry = map[String(word || "").toLowerCase()];
    const list = entry && entry[normPos(pos)];
    return Array.isArray(list) && list.length ? list : null;
  }
  function phraseListHtml(rows) {
    return '<ul class="wb-phrases">' + rows.map((p) => '' +
      '<li class="wb-row">' +
        '<button class="wb-phrase" type="button" data-action="speak" data-word="' + esc(p[0]) + '" data-rate="0.9" aria-label="이 표현 듣기">' +
          '<span class="wb-en" lang="en">' + esc(p[0]) + '</span><span class="wb-speak" aria-hidden="true">🔊</span>' +
        '</button>' +
        (p[1] ? '<span class="wb-ko">' + esc(p[1]) + "</span>" : "") +
      "</li>").join("") + "</ul>";
  }
  /* "어디에서 많이 써요?" — 실제 많이 쓰는 짧은 영어 구절을 보여 줍니다.
     내장 단어는 품사별 구절, 사전에서 새로 찾은 단어는 사전 예문을 그대로 씁니다.
     보여 줄 실제 영어 구절이 없으면 상자 자체를 만들지 않습니다(억지 한글 문구 없음). */
  function renderWhereBox(word, pos, fallbackRows) {
    const phrases = wherePhrases(word, pos);
    const rows = phrases || (fallbackRows || []).filter((e) => e && e[0]).slice(0, 3);
    if (!rows.length) return "";
    const point = POS_POINT[normPos(pos)] || "";
    return '<div class="where-box"><div class="wb-title">📍 어디에서 많이 써요?</div>' +
      phraseListHtml(rows) +
      (point ? '<p class="wb-point">💡 ' + esc(point) + "</p>" : "") +
      "</div>";
  }
  function renderExamples(ex) {
    const rows = (ex || []).filter((e) => e && e[0]);
    if (!rows.length) return "";
    return '<div class="ex-box"><div class="ex-title">🗣️ 예시</div><ul class="examples">' +
      rows.map((e) => '<li><div class="ex-row"><span class="example-en" lang="en">' + esc(e[0]) + "</span>" +
        '<button class="mini-speak" type="button" data-action="speak" data-word="' + esc(e[0]) + '" data-rate="0.9" aria-label="예문 듣기">🔊 듣기</button></div>' +
        (e[1] ? '<span class="example-ko">' + esc(e[1]) + "</span>" : "") + "</li>").join("") +
      "</ul></div>";
  }

  function getPronunciationTips(word) {
    const w = String(word || "").toLowerCase().trim();
    const tips = [];
    const add = (t) => { if (tips.indexOf(t) === -1) tips.push(t); };
    if (!w) return tips;

    if (/th/.test(w)) add("th: 혀끝을 윗니와 아랫니 사이에 살짝 내밀고 바람을 부드럽게 내보내요. ‘스/드’가 아니라 ‘쓰(날숨)’에 가깝게!");
    if (/r/.test(w)) add("r: 혀끝을 입천장에 닿지 않게 살짝 말아 올리고, 입술을 ‘우’ 모양으로 살짝 오므려요. ‘ㄹ’보다 부드럽게 굴려요.");
    if (/l/.test(w)) add("l: 혀끝을 윗니 뒤 잇몸에 콕 붙이고 ‘을’처럼 마무리해요. 단어 끝에 오면 ‘ㄹ’을 꼭 살려요.");
    if (/f/.test(w)) add("f: 윗니를 아랫입술에 가볍게 대고 바람만 ‘후-’ 하고 내보내요. ‘ㅍ’ 소리가 아니에요.");
    if (/v/.test(w)) add("v: 윗니를 아랫입술에 대고 목을 울리면서 부드럽게 내요. ‘ㅂ’보다 윗니와 아랫입술이 떨리는 느낌!");
    if (/(^|[^a-z])w/.test(w) || /wh/.test(w)) add("w: 입술을 동그랗게 오므려 ‘우’ 하고 시작해요. wh는 ‘ㅎ+우’ 소리!");
    if (/kn/.test(w)) add("k는 소리 내지 않아요! kn은 ‘ㄴ’ 소리로 시작해요 (know → ‘노우’).");
    if (/wr/.test(w)) add("w는 소리 내지 않아요! wr은 ‘ㄹ’ 소리로 시작해요 (write → ‘라이트’).");
    if (/mb$/.test(w)) add("끝의 b는 소리 내지 않아요 (climb → ‘클라임’).");
    if (/gh/.test(w)) add("gh는 소리가 안 나거나 ‘ㅎ/ㅍ’으로 변해요. 단어마다 소리 내어 확인해 봐!");
    if (/c(?=[eiy])/.test(w)) add("c가 e·i·y 앞에서는 ‘ㅅ’ 소리, 그 밖에는 ‘ㅋ’ 소리예요.");
    if (/sh/.test(w)) add("sh는 ‘쉬’ 소리! 입술을 살짝 앞으로 내밀어요.");
    if (/ch/.test(w)) add("ch는 ‘ㅊ’ 소리! 숨을 살짝 터뜨리듯이.");
    if (/ng/.test(w)) add("ng는 콧소리 ‘ㅇ’이에요. ‘ㄱ’을 따로 내지 않아요.");
    if (/ee|ea/.test(w)) add("ee·ea는 ‘이-’ 하고 길게 소리 내요.");
    if (/oo/.test(w)) add("oo는 ‘우-’를 길게(book은 짧게) 소리 내요.");
    if (/ou|ow/.test(w)) add("ou·ow는 ‘아우’처럼 소리 내는 경우가 많아요.");
    if (/ai|ay/.test(w)) add("ai·ay는 ‘에이’ 소리! 천천히 이어서요.");
    if (/oa/.test(w)) add("oa는 ‘오우’ 소리예요.");
    if (/[aeiou][^aeiou]e$/.test(w) && w.length > 3) add("끝의 e는 소리가 나지 않고, 앞 모음을 알파벳 이름 소리로 바꿔요 (대부분 ‘메이크’처럼!).");
    if (/ed$/.test(w) && w.length > 3) add("끝 -ed는 ‘드/트/이드’ 중 하나로 들려요. 한 덩어리로 자연스럽게!");
    if (/[ptkbdg]$/.test(w) && w.length > 2) add("끝자음은 ‘프/브/트/드/크/그’처럼 모음을 붙이지 말고 짧게 끊어요!");
    // 음절(대략) 두 개 이상이면 강세 팁
    const vowelGroups = w.match(/[aeiouy]+/g) || [];
    if (vowelGroups.length >= 2) add("음절이 2개 이상이면 한 음절을 더 세게 말해요. 사전 발음의 ‘ˈ’ 표시가 강세 위치예요!");
    if (!tips.length) add("또박또박 한 음절씩 소리 내어 천천히 읽어 봐요!");
    return tips.slice(0, 5);
  }

  function renderPronPanel(word) {
    const tips = getPronunciationTips(word);
    return '' +
      '<div class="pron-panel" id="pron-panel">' +
        '<div class="pron-head">🗣️ 발음 요정의 팁</div>' +
        '<ul class="pron-tips">' + tips.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
        '<div class="pron-check-row">' +
          '<button class="btn btn-sky btn-small" type="button" data-action="pron-check" data-word="' + esc(word) + '">🎤 내 발음 체크</button>' +
          '<span class="field-help">마이크가 내가 말한 단어를 듣고 어디를 고치면 좋을지 알려 줘요!</span>' +
        '</div>' +
        '<div id="pron-result" aria-live="polite"></div>' +
      '</div>';
  }

  function renderDBResult(word, senses, lemmaNote) {
    const badges = senses.map((s) => posBadgeHtml(s.pos)).join("");
    const head = '' +
      '<div class="word-head">' +
        '<div class="word-title-row"><h3 class="word-title" lang="en">' + esc(word) + '</h3>' +
          '<span class="word-phonetic" id="word-phonetic"></span></div>' +
        (lemmaNote ? '<span class="lemma-note">' + esc(lemmaNote) + '</span>' : "") +
        (badges ? '<div class="word-badges">' + badges + "</div>" : "") +
        '<div class="word-tools">' +
          '<button class="btn btn-primary btn-small" type="button" data-action="speak" data-word="' + esc(word) + '" data-rate="0.9">🔊 원어민 발음 듣기</button>' +
          '<button class="btn btn-soft btn-small" type="button" data-action="speak" data-word="' + esc(word) + '" data-rate="0.55">🐢 천천히 듣기</button>' +
        '</div>' +
      '</div>';

    const senseHtml = senses.map((s) => '' +
      '<div class="sense">' +
        '<div class="sense-top">' + posBadgeHtml(s.pos) + '</div>' +
        '<div class="sense-meaning"><span class="sm-label">뜻</span><span class="sense-ko">' + esc(s.ko) + '</span></div>' +
        relBoxHtml(word, s.pos) +
        renderWhereBox(word, s.pos) +
        renderExamples(s.ex) +
        (s.use ? '<p class="sense-use"><b>📘 쓰임:</b> ' + esc(s.use) + '</p>' : "") +
        (s.tip ? '<div class="tip-box"><span class="tip-title">🧠 외우기 팁</span> ' + esc(s.tip) + '</div>' : "") +
      '</div>'
    ).join("");

    return '<div class="word-card" id="word-card" data-word="' + esc(word) + '">' + head +
      '<div class="sense-list">' + senseHtml + '</div>' +
      renderPronPanel(word) +
      '<div class="word-foot" id="dict-extra"><span class="dict-loading">📖 온라인 영영사전을 불러오는 중…</span></div>' +
      '</div>';
  }

  function markLookup(word) {
    state.stats.lookups = (state.stats.lookups || 0) + 1;
    saveState();
    awardBadges();
  }

  function quickWordChips(words) {
    return words.map((w) => '<button class="quick-word" type="button" data-quick="' + esc(w) + '" lang="en">' + esc(w) + "</button>").join("");
  }

  function handleLookup(raw) {
    const text = String(raw == null ? "" : raw);
    const trimmed = text.trim();

    if (!trimmed) {
      hideBlockMessage();
      $("#word-result").innerHTML = '<div class="card"><p class="empty-note">🔤 찾고 싶은 영어 단어를 입력창에 쓰거나 🎤 마이크로 말해 봐!</p></div>';
      $("#word-suggestions").innerHTML = "";
      return;
    }

    // ★ 핵심 규칙: 공백 기준 영어 단어가 3개 이상이면 문장으로 보고 통역(검색)을 차단
    if (countEnglishWords(trimmed) >= 3) {
      showBlockMessage();
      return;
    }
    hideBlockMessage();

    if (/[가-힣]/.test(trimmed)) {
      $("#word-result").innerHTML = '<div class="card"><p class="empty-note">영어 단어를 넣어 줘! 한국어는 못 읽어요. 😅 예: apple, happy</p></div>';
      $("#word-suggestions").innerHTML = "";
      return;
    }

    const key = normKey(trimmed);
    $("#word-suggestions").innerHTML = "";
    if (!key) {
      $("#word-result").innerHTML = '<div class="card"><p class="empty-note">알파벳으로 된 영어 단어를 넣어 줘!</p></div>';
      return;
    }

    // 1) 내장 단어장
    const lemma = findLemma(key);
    if (lemma) {
      const senses = DB[lemma.base];
      currentLookup = { word: lemma.base, senses: senses, source: "db" };
      $("#word-result").innerHTML = renderDBResult(lemma.base, senses, lemma.note);
      markLookup(lemma.base);
      fetchDictExtra(lemma.base, false, senses);
      return;
    }

    // 2) 내장에 없는 단어 → 온라인 사전 + 한국어 번역
    currentLookup = { word: key, senses: null, source: "api" };
    $("#word-result").innerHTML = renderApiSkeleton(key);
    fetchDictExtra(key, true);
  }

  function renderApiSkeleton(word) {
    return '<div class="word-card" id="word-card" data-word="' + esc(word) + '">' +
      '<div class="word-head">' +
        '<div class="word-title-row"><h3 class="word-title" lang="en">' + esc(word) + '</h3>' +
          '<span class="word-phonetic" id="word-phonetic"></span></div>' +
        '<div class="word-badges" id="word-badges-api">' + posBadgeHtml("other") + '</div>' +
        '<div class="word-tools">' +
          '<button class="btn btn-primary btn-small" type="button" data-action="speak" data-word="' + esc(word) + '" data-rate="0.9">🔊 원어민 발음 듣기</button>' +
          '<button class="btn btn-soft btn-small" type="button" data-action="speak" data-word="' + esc(word) + '" data-rate="0.55">🐢 천천히 듣기</button>' +
        '</div>' +
      '</div>' +
      '<div class="sense-list" id="api-sense-list"><div id="dict-extra" class="dict-loading">📡 사전에서 찾고 한국어로 옮기는 중…</div></div>' +
      renderPronPanel(word) + '</div>';
  }

  async function fetchDictionary(word) {
    const cache = readDictCache();
    const c = cache[word];
    if (c && c.ts && Date.now() - c.ts < 7 * 24 * 3600 * 1000) return c.data;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    try {
      const res = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word), { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("not found (" + res.status + ")");
      const json = await res.json();
      const item = Array.isArray(json) ? json[0] : null;
      if (!item) throw new Error("empty");
      let phonetic = item.phonetic || "";
      let audio = "";
      (item.phonetics || []).forEach((p) => {
        if (!phonetic && p.text) phonetic = p.text;
        if (!audio && p.audio) audio = p.audio;
      });
      const meanings = (item.meanings || []).map((m) => {
        const syn = [];
        const ant = [];
        (m.synonyms || []).forEach((x) => syn.push(x));
        (m.antonyms || []).forEach((x) => ant.push(x));
        const defs = (m.definitions || []).slice(0, 2).map((d) => {
          (d.synonyms || []).forEach((x) => syn.push(x));
          (d.antonyms || []).forEach((x) => ant.push(x));
          return { definition: d.definition || "", example: d.example || "" };
        });
        return { pos: m.partOfSpeech || "other", defs: defs, syn: syn, ant: ant };
      }).filter((m) => m.defs.length);
      const data = { word: item.word || word, phonetic: phonetic, audio: audio, meanings: meanings };
      cache[word] = { ts: Date.now(), data: data };
      writeDictCache(cache);
      return data;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  /* --- 무료 번역(MyMemory) — 영어 사전 설명을 한국어로 옮깁니다 --- */
  const KO_CACHE_KEY = "englishTutorKo_v1";
  function readKoCache() {
    try { return JSON.parse(localStorage.getItem(KO_CACHE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writeKoCache(obj) {
    try {
      const keys = Object.keys(obj);
      if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete obj[k]);
      localStorage.setItem(KO_CACHE_KEY, JSON.stringify(obj));
    } catch (e) { /* ignore */ }
  }
  const koPending = {};
  function decodeEntities(s) {
    const t = document.createElement("textarea");
    t.innerHTML = String(s || "");
    return t.value;
  }
  async function translateEnKo(text) {
    const src = String(text || "").trim();
    if (!src || src.length > 450) return "";
    const cache = readKoCache();
    if (cache[src]) return cache[src];
    if (koPending[src]) return koPending[src];
    const job = (async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      try {
        const url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(src) + "&langpair=" + encodeURIComponent("en|ko");
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error("translate " + res.status);
        const json = await res.json();
        const out = decodeEntities((json && json.responseData && json.responseData.translatedText) || "").trim();
        if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(out)) throw new Error("translate empty");
        if (out.toLowerCase() === src.toLowerCase()) throw new Error("not translated");
        cache[src] = out;
        writeKoCache(cache);
        return out;
      } finally {
        clearTimeout(timer);
        delete koPending[src];
      }
    })();
    koPending[src] = job;
    return job;
  }
  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
  async function translateAll(texts) {
    const out = [];
    for (let i = 0; i < texts.length; i++) {
      let ko = "";
      try { ko = await translateEnKo(texts[i]); } catch (e) { ko = ""; }
      out.push(ko);
      if (i < texts.length - 1) await sleep(130);
    }
    return out;
  }

  /* 사전 뜻·예문을 하나씩 한국어로 옮겨 담습니다 (한 단어당 최대 6문장) */
  async function translateMeanings(meanings) {
    const items = [];
    meanings.forEach((m) => {
      m.defs = (m.defs || []).slice(0, 2);
      m.defs.forEach((d) => {
        if (d.definition) items.push({ kind: "def", d: d, text: d.definition });
        if (d.example && !m._exUsed) { m._exUsed = true; items.push({ kind: "ex", d: d, text: d.example }); }
      });
    });
    if (!items.length) return meanings;
    const kos = await translateAll(items.map((it) => it.text));
    items.forEach((it, i) => {
      if (it.kind === "def") it.d.ko = kos[i];
      else it.d.exampleKo = kos[i];
    });
    return meanings;
  }

  /* 사전 번역문에서 괄호·학술 표현을 걷어 내고 짧은 핵심 뜻만 남깁니다 */
  function shortKo(ko) {
    let s = String(ko || "").trim();
    if (!s) return "";
    s = s.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ");
    s = s.replace(/^[-–—\s]+/, "");
    s = s.split(/;|·| 또는 | 혹은 | 즉 | 다시 말해 |,\s/)[0];
    s = s.replace(/\s+/g, " ").trim();
    s = s.replace(/[.。]+$/, "");
    if (s.length > 26) {
      const cut = s.slice(0, 26);
      const sp = cut.lastIndexOf(" ");
      s = (sp > 8 ? cut.slice(0, sp) : cut).replace(/[,~\-]+$/, "") + "…";
    }
    return s;
  }

  function renderApiCard(word, data, meanings) {
    const senses = meanings.map((m) => {
      const info = posInfo(m.pos);
      const defs = (m.defs || []).slice(0, 2);
      const firstKo = defs.map((d) => d.ko).filter(Boolean)[0] || "";
      const short = shortKo(firstKo);
      /* 이 품사에 딸린 사전 예문을 그대로 짧은 구절처럼 보여 줍니다 */
      const exRows = defs.filter((d) => d.example).map((d) => [d.example, d.exampleKo || ""]);
      const defRows = defs.filter((d) => d.definition).map((d) => '' +
        '<div class="dm-pair">' +
          '<p class="dm-en" lang="en">' + esc(d.definition) + '</p>' +
          (d.ko ? '<p class="dm-ko">' + esc(shortKo(d.ko) || d.ko) + '</p>' : "") +
        '</div>').join("");
      return '' +
        '<div class="sense">' +
          '<div class="sense-top">' + posBadgeHtml(m.pos) + '</div>' +
          (short
            ? '<div class="sense-meaning"><span class="sm-label">뜻</span><span class="sense-ko">' + esc(short) + '</span></div>'
            : '<p class="sense-fallback">한국어 번역을 만들지 못했어요. 아래 영어 설명을 천천히 읽어 봐! <b>' + esc(info.lab.ko) + '</b> 낱말이야.</p>') +
          relBoxHtml(word, m.pos, m.syn, m.ant) +
          renderWhereBox(word, m.pos, exRows) +
          (defRows ? '<div class="api-defs"><div class="api-defs-title">📖 사전 영어 설명</div>' + defRows + '</div>' : "") +
        '</div>';
    }).join("");
    return senses +
      '<div class="dict-src api-note">출처: Free Dictionary API(dictionaryapi.dev)의 영어 설명과 무료 번역(MyMemory)이에요. 뜻은 짧게 줄이고, 사전 예문은 그대로 보여 줘요.</div>' +
      (data.audio ? '<button class="mini-speak dict-audio-btn" type="button" data-action="play-audio" data-url="' + esc(data.audio) + '">🔊 사전 원어민 소리 듣기</button>' : "");
  }

  async function fetchDictExtra(word, isUnknownWord, senses) {
    if (!isUnknownWord) { fillDictExtraBlock(word, senses); return; }
    try {
      const data = await fetchDictionary(word);
      const phon = document.getElementById("word-phonetic");
      if (phon && data.phonetic) phon.textContent = data.phonetic;
      const meanings = (data.meanings || []).filter((m) => m.defs && m.defs.length).slice(0, 2);
      if (!meanings.length) throw new Error("no meanings");
      const badgeBox = document.getElementById("word-badges-api");
      if (badgeBox) badgeBox.innerHTML = meanings.map((m) => posBadgeHtml(m.pos)).join("");
      const loading = document.getElementById("dict-extra");
      if (loading) loading.textContent = "🇰🇷 한국어 뜻을 만드는 중…";
      await translateMeanings(meanings);
      const list = document.getElementById("api-sense-list");
      if (!list) return;
      list.innerHTML = renderApiCard(word, data, meanings);
      currentLookup = { word: word, senses: meanings, source: "api", dictData: data };
      markLookup(word);
    } catch (err) {
      // 사전에 없거나 연결 실패 → AI 키가 있으면 시도, 없으면 친절한 안내 + 비슷한 단어 제안
      const aiKey = (state.settings && state.settings.aiKey || "").trim();
      if (aiKey) {
        const loading = document.getElementById("dict-extra");
        if (loading) loading.textContent = "🤖 AI 선생님이 설명을 만들고 있어요…";
        try {
          const ai = await fetchAIWord(word, aiKey);
          renderAIWord(word, ai);
          markLookup(word);
          return;
        } catch (e2) { /* 아래 공통 안내로 */ }
      }
      showNotFound(word);
    }
  }

  /* 영영사전 정의 하나 + 예문 하나를 한국어로 함께 옮깁니다 (번역은 캐시에 남아요) */
  async function translateDictPairs(meanings) {
    const jobs = [];
    meanings.forEach((m) => {
      m.defs = (m.defs || []).slice(0, 1);
      const d = m.defs[0];
      if (d && d.definition) jobs.push({ d: d, text: d.definition, key: "ko" });
    });
    const exDef = meanings.map((m) => (m.defs || [])[0]).find((d) => d && d.example);
    if (exDef) jobs.push({ d: exDef, text: exDef.example, key: "exampleKo" });
    if (!jobs.length) return meanings;
    const kos = await translateAll(jobs.map((j) => j.text));
    jobs.forEach((j, i) => { j.d[j.key] = kos[i] || ""; });
    return meanings;
  }

  /* 내장 단어 카드 하단 — 온라인 영영사전(영어 설명 + 한국어 번역) 블록 */
  function renderOnlineDict(data, meanings) {
    const rows = meanings.map((m) => {
      const d = (m.defs || [])[0] || {};
      return '' +
        '<div class="dm-meaning">' +
          '<div class="dm-pos-row">' + posBadgeHtml(m.pos) + '</div>' +
          (d.definition ? '<p class="dm-en" lang="en">' + esc(d.definition) + '</p>' : "") +
          (d.ko ? '<p class="dm-ko">' + esc(shortKo(d.ko) || d.ko) + '</p>' : '<p class="dm-ko dm-ko-none">한국어 번역을 만들지 못했어요.</p>') +
          (d.example && d.exampleKo ? '<p class="dm-ex" lang="en">' + esc(d.example) + '</p>' : "") +
          (d.exampleKo ? '<p class="dm-ex-ko">' + esc(d.exampleKo) + '</p>' : "") +
        '</div>';
    }).join("");
    return '<div class="online-dict" id="dict-extra">' +
      '<div class="od-title">📖 온라인 영영사전 <span class="od-sub">(영어 + 한국어)</span></div>' +
      '<div class="od-src">Free Dictionary API의 영어 설명과 무료 번역(MyMemory)의 한국어 뜻을 짧게 줄여서 보여 줘요.</div>' +
      rows +
      (data.audio ? '<button class="mini-speak dict-audio-btn" type="button" data-action="play-audio" data-url="' + esc(data.audio) + '">🔊 사전 원어민 소리 듣기</button>' : "") +
      '</div>';
  }

  /* 내장 단어: 발음 기호와 함께 영영사전 블록을 채워 넣어요 */
  async function fillDictExtraBlock(word, senses) {
    try {
      const data = await fetchDictionary(word);
      // 이 단어가 실제로 쓰이는 품사만, 내장 단어장에 나온 순서대로 보여 줍니다
      const wanted = {};
      const order = {};
      (senses || []).forEach((s, i) => {
        const k = normPos(s.pos);
        wanted[k] = true;
        if (order[k] === undefined) order[k] = i;
      });
      const all = (data.meanings || []).filter((m) => m.defs && m.defs.length);
      const rank = (m) => (order[normPos(m.pos)] === undefined ? 99 : order[normPos(m.pos)]);
      const matched = all.filter((m) => wanted[normPos(m.pos)]).sort((a, b) => rank(a) - rank(b));
      const meanings = (matched.length ? matched : all).slice(0, 2);
      if (!meanings.length) throw new Error("no meanings");
      await translateDictPairs(meanings);
      // 기다리는 동안 다른 단어를 찾았다면 그 카드는 그대로 둡니다
      const card = document.getElementById("word-card");
      if (!card || card.getAttribute("data-word") !== word) return;
      const phon = document.getElementById("word-phonetic");
      if (phon && data.phonetic && !phon.textContent) phon.textContent = data.phonetic;
      const el = document.getElementById("dict-extra");
      if (!el) return;
      el.outerHTML = renderOnlineDict(data, meanings);
    } catch (e) {
      const card = document.getElementById("word-card");
      if (card && card.getAttribute("data-word") !== word) return;
      const el = document.getElementById("dict-extra");
      if (el) el.remove();
    }
  }

  function showNotFound(word) {
    const nearest = findNearestWords(word, 52).slice(0, 4);
    const parts = word.indexOf(" ") !== -1 ? word.split(" ") : [];
    const result = $("#word-result");
    if (result) {
      result.innerHTML = '<div class="word-card" id="word-card" data-word="' + esc(word) + '">' +
        '<div class="word-head"><div class="word-title-row"><h3 class="word-title" lang="en">' + esc(word) + '</h3></div></div>' +
        '<div class="sense-list"><p class="empty-note">😅 이 단어는 내장 단어장에도, 온라인 사전에도 없어요.<br>철자를 다시 한번 확인해 봐!</p>' +
        (parts.length === 2 ? '<p class="empty-note">두 단어로 된 표현이네! <b>한 단어씩</b> 찾아볼까?</p>' : "") + '</div>' +
        renderPronPanel(word) + '</div>';
    }
    let sugHtml = "";
    if (parts.length === 2) {
      sugHtml += parts.map((p) => '<button class="suggestion-chip" type="button" data-quick="' + esc(p) + '" lang="en">🔍 ' + esc(p) + " 따로 찾아보기</button>").join("");
    }
    if (nearest.length) {
      sugHtml += nearest.map((n) => '<button class="suggestion-chip nearest" type="button" data-quick="' + esc(n) + '" lang="en">💡 ' + esc(n) + "</button>").join("");
    }
    $("#word-suggestions").innerHTML = sugHtml;
  }

  function findNearestWords(word, maxDist) {
    const out = [];
    HEADWORDS.forEach((w) => {
      if (w.indexOf(" ") !== -1) return;
      const d = levenshtein(word, w);
      if (d <= (maxDist || 2)) out.push({ w: w, d: d });
    });
    out.sort((a, b) => a.d - b.d || a.w.localeCompare(b.w));
    return out.map((o) => o.w).filter((w) => w !== word);
  }

  function levenshtein(a, b) {
    a = String(a); b = String(b);
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[n];
  }

  /* 선택 AI (키가 있을 때만) */
  async function fetchAIWord(word, key) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          { role: "system", content: "You are a kind English tutor for a 9-year-old Korean student. Reply ONLY with valid JSON, no markdown." },
          { role: "user", content: 'Explain the English word "' + word + '". Reply in this exact JSON shape: {"pos":"noun|verb|adj|adv|prep|pron|det|conj|interj","ko":"초등학생이 바로 이해하는 짧은 한국어 뜻(5단어 이내)","phrases":[["short English chunk with the word (2-4 words)","짧은 한국어 뜻"],["another short chunk","짧은 한국어 뜻"],["another short chunk","짧은 한국어 뜻"]],"use":"초등학생 눈높이의 쓰임 설명 한두 문장(한국어)","tip":"암기 팁 한 문장(한국어)","examples":[["Simple English sentence","한국어 해석"],["Another English sentence","한국어 해석"]]}. phrases must be real chunks children hear often (like an active kid, stay active), not a situation description.' }
        ]
      })
    });
    if (!res.ok) throw new Error("AI error " + res.status);
    const json = await res.json();
    const content = (((json.choices || [])[0] || {}).message || {}).content || "";
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("AI parse error");
    const obj = JSON.parse(match[0]);
    return { pos: obj.pos || "other", ko: obj.ko || "", phrases: Array.isArray(obj.phrases) ? obj.phrases : [], use: obj.use || "", tip: obj.tip || "", ex: obj.examples || [] };
  }

  function renderAIWord(word, sense) {
    const list = document.getElementById("api-sense-list");
    const html = '' +
      '<div class="sense">' +
        '<div class="sense-top">' + posBadgeHtml(sense.pos) + '</div>' +
        '<div class="sense-meaning"><span class="sm-label">뜻</span><span class="sense-ko">' + esc(sense.ko) + '</span></div>' +
        renderWhereBox(word, sense.pos, (sense.phrases && sense.phrases.length ? sense.phrases : sense.ex)) +
        renderExamples(sense.phrases && sense.phrases.length ? [] : sense.ex) +
        (sense.use ? '<p class="sense-use"><b>📘 쓰임:</b> ' + esc(sense.use) + '</p>' : "") +
        (sense.tip ? '<div class="tip-box"><span class="tip-title">🧠 외우기 팁</span> ' + esc(sense.tip) + '</div>' : "") +
      '</div>' +
      '<div class="dict-src api-note">🤖 설정에 입력한 AI 키로 만든 설명이에요. 꼭 한 번 더 확인해 봐!</div>';
    if (list) list.innerHTML = html;
    const badges = document.getElementById("word-badges-api");
    if (badges) badges.innerHTML = posBadgeHtml(sense.pos);
    if (currentLookup) { currentLookup.senses = [sense]; currentLookup.source = "ai"; }
  }

  /* ============================================================
     5. 말하기(원어민 발음) & 마이크
     ============================================================ */
  let voicesCache = [];
  function loadVoices() {
    try { voicesCache = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : []; } catch (e) { voicesCache = []; }
  }
  if (window.speechSynthesis) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickEnglishVoice() {
    if (!voicesCache.length) loadVoices();
    const en = voicesCache.filter((v) => /^en[-_]?/i.test(v.lang || "") || (v.lang || "").toLowerCase().indexOf("en") === 0);
    const us = en.filter((v) => /en[-_]us/i.test(v.lang || ""));
    const prefer = ["samantha", "google us english", "aria", "jenny", "zira", "alex", "daniel", "karen", "moira"];
    for (const name of prefer) {
      const hit = (us.length ? us : en).find((v) => (v.name || "").toLowerCase().indexOf(name) !== -1);
      if (hit) return hit;
    }
    return us[0] || en[0] || null;
  }

  /* 앱의 모든 발음 버튼(단어·구절·예문·사전)이 이 한 함수만 거칩니다.
     iOS Safari·홈 화면 앱에서는 cancel() 한 직후 같은 순간에 speak()를 넣으면
     엔진이 '취소 중' 상태로 남아 방금 넣은 문장을 조용히 버립니다. 버튼을 처음 누를 때는
     소리가 나오다가, 소리가 나는 중에 다음 버튼을 누르면 무음이 되던 원인입니다.
     그래서 (1) 지금 소리가 나고 있을 때만 cancel() 하고,
          (2) 새 문장은 취소가 끝날 틈(180ms)을 두고 넣고,
          (3) 0.8초 안에 시작 신호가 없으면 한 번만 다시 넣습니다. */
  let speakToken = 0;
  let speakingEl = null;
  const speechLog = [];

  function speechBusy(synth) {
    try { return !!(synth.speaking || synth.pending || synth.paused); } catch (e) { return false; }
  }
  function speechAlive(synth) {
    try { return !!(synth.speaking || synth.pending); } catch (e) { return false; }
  }
  function logSpeech(rec) {
    speechLog.push(rec);
    if (speechLog.length > 12) speechLog.shift();
  }
  function setSpeakingMark(el, on) {
    if (!el) return;
    if (on) {
      if (speakingEl && speakingEl !== el) setSpeakingMark(speakingEl, false);
      speakingEl = el;
      try { el.classList.add("is-speaking"); } catch (e) {}
    } else {
      if (speakingEl === el) speakingEl = null;
      try { el.classList.remove("is-speaking"); } catch (e) {}
    }
  }

  function speak(text, rate, el) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
      toast("이 기기에서는 소리 재생을 지원하지 않아요. 대신 발음 팁을 읽어 봐!");
      return;
    }
    const synth = window.speechSynthesis;
    const speed = rate || 0.9;
    const token = ++speakToken;
    if (speakingEl && speakingEl !== el) setSpeakingMark(speakingEl, false);
    setSpeakingMark(el || null, true);
    logSpeech({ text: clean, rate: speed, at: Date.now(), result: "requested" });

    const finish = (result) => {
      if (token !== speakToken) return;
      setSpeakingMark(el || null, false);
      logSpeech({ text: clean, rate: speed, at: Date.now(), result: result });
    };

    const fire = (attempt) => {
      if (token !== speakToken) return;
      let started = false;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US";
      const v = pickEnglishVoice();
      if (v) u.voice = v;
      u.rate = speed;
      u.pitch = 1.05;
      u.volume = 1;
      u.onstart = () => { started = true; logSpeech({ text: clean, rate: speed, at: Date.now(), result: "started" }); };
      u.onend = () => finish("ended");
      u.onerror = () => finish("error");
      try {
        synth.speak(u);
        // iOS는 취소 뒤 엔진이 멈춰(paused) 있으면 넣은 문장을 재생하지 않습니다.
        if (synth.paused) synth.resume();
      } catch (e) {
        finish("error");
        return;
      }
      window.setTimeout(() => {
        if (token !== speakToken) return;
        if (started || speechAlive(synth)) {
          // 시작·종료 신호를 보내지 않는 브라우저가 있어 버튼 표시만 따로 정리합니다.
          window.setTimeout(() => { if (!speechAlive(synth)) finish("ended"); }, 12000);
          return;
        }
        if (attempt >= 1) { finish("silent"); return; }
        try { synth.cancel(); } catch (e) {}
        window.setTimeout(() => {
          if (token !== speakToken) return;
          fire(attempt + 1);
        }, 220);
      }, 800);
    };

    const busy = speechBusy(synth);
    if (busy) {
      try { synth.cancel(); } catch (e) {}
      window.setTimeout(() => {
        if (token !== speakToken) return;
        try { if (synth.paused) synth.resume(); } catch (e) {}
        fire(0);
      }, 180);
    } else {
      fire(0);
    }
  }

  function playAudioUrl(url) {
    try {
      const audio = new Audio(url);
      audio.play().catch(() => toast("소리를 재생하지 못했어요."));
    } catch (e) { toast("소리를 재생하지 못했어요."); }
  }

  /* 마이크 인식 — 누를 때마다 이전 세션을 정리하고 새 인식 세션을 시작합니다.
     - 첫 단어를 찾은 뒤 입력창에 글이 남아 있어도, 마이크를 다시 누르면 새 단어로 덮어쓰고 바로 검색합니다.
     - 결과·오류·종료가 어떤 순서로 와도(또는 끝 이벤트가 아예 오지 않아도) 버튼 상태가 꼬이지 않습니다.
     - 단어 검색 마이크와 발음 체크 마이크는 같은 인식기를 공유하되, 한쪽을 누르면 다른 쪽 상태를 항상 정리합니다. */
  let recognizer = null;       // 지금 살아 있는 인식 인스턴스
  let recognizerMode = null;   // 'input' | 'pron'
  let recSession = 0;          // 이전 인식의 늦은 이벤트를 무시하기 위한 세션 번호
  let pronTarget = "";

  function setMicListening(mode, on) {
    if (mode === "input") {
      const status = $("#word-mic-status");
      const micBtn = $("#word-mic-btn");
      if (micBtn) {
        micBtn.classList.toggle("listening", on);
        micBtn.setAttribute("aria-pressed", on ? "true" : "false");
      }
      if (status) {
        status.classList.toggle("hidden", !on);
        status.textContent = on ? "🎤 듣고 있어… 영어 단어를 말해 봐!" : "";
      }
    } else if (mode === "pron") {
      $$('[data-action="pron-check"]').forEach((btn) => btn.classList.toggle("listening", on));
      const pronBtn = $('#pron-panel button[data-action="pron-check"]');
      if (pronBtn) pronBtn.textContent = on ? "🎤 듣고 있어… 말해 봐!" : "🎤 내 발음 체크";
    }
  }

  function resetMicUi() {
    setMicListening("input", false);
    setMicListening("pron", false);
  }

  /* 이전 인식 인스턴스의 핸들러를 떼어 낸 뒤 중단합니다. 늦게 도착하는 이벤트가 새 세션 상태를 건드리지 않게 합니다. */
  function disposeRecognizer() {
    const old = recognizer;
    recognizer = null;
    recognizerMode = null;
    if (!old) return false;
    try {
      old.onstart = null;
      old.onresult = null;
      old.onerror = null;
      old.onend = null;
      old.onnomatch = null;
      old.onaudiostart = null;
      old.onaudioend = null;
      old.onspeechstart = null;
      old.onspeechend = null;
    } catch (e) { /* ignore */ }
    try { old.abort(); } catch (e) { /* ignore */ }
    return true;
  }

  function recognitionSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startRecognition(mode, targetWord) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast("이 브라우저에서는 마이크 말하기를 지원하지 않아요. 직접 입력해 봐! (Chrome·Safari 최신 버전에서 잘 돼요)");
      return;
    }

    // 1) 이전 인식(단어 검색이든 발음 체크든)이 남아 있으면 정리하고, 두 마이크 표시를 모두 초기화합니다
    const restarted = disposeRecognizer();
    resetMicUi();

    // 2) 새 세션 — 이전 단어가 입력창에 남아 있어도 새 단어로 덮어쓸 수 있게 입력창을 비우고 "듣고 있어요" 표시를 켭니다
    const session = ++recSession;
    recognizerMode = mode;
    pronTarget = targetWord || "";

    if (mode === "input") {
      const input = $("#word-input");
      if (input) input.value = "";
      hideBlockMessage();
      setMicListening("input", true);
    } else if (mode === "pron") {
      setMicListening("pron", true);
    }

    let tries = 0;
    const begin = () => {
      if (session !== recSession) return; // 그사이 다른 마이크를 눌렀으면 시작하지 않습니다
      let rec;
      try { rec = new SR(); } catch (e) {
        if (session === recSession) { resetMicUi(); recognizerMode = null; }
        toast("마이크를 시작하지 못했어요. 다시 한번 눌러 봐!");
        return;
      }
      recognizer = rec;
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.continuous = false;

      let gotResult = false;
      const isCurrent = () => session === recSession && recognizer === rec;

      rec.onstart = () => {
        if (!isCurrent()) return;
        setMicListening(mode, true);
      };

      rec.onresult = (event) => {
        if (!isCurrent()) return;
        try {
          const results = event && event.results && event.results[0];
          const alts = [];
          if (results) {
            for (let i = 0; i < results.length; i++) {
              const tr = (results[i] && results[i].transcript) || "";
              if (tr.trim()) alts.push(tr.trim());
            }
          }
          if (!alts.length) return;
          gotResult = true;
          try { rec.stop(); } catch (e) { /* ignore */ }
          setMicListening(mode, false);
          if (mode === "input") {
            const spoken = alts[0].replace(/[.,!?;:]+$/g, "").trim();
            const input = $("#word-input");
            if (input) input.value = spoken; // 이전 단어를 새 단어로 교체
            handleLookup(spoken);            // 바로 검색까지 실행
          } else if (mode === "pron") {
            showPronunciationResult(pronTarget, alts);
          }
        } catch (e) { /* ignore */ }
      };

      rec.onnomatch = () => {
        if (!isCurrent()) return;
        setMicListening(mode, false);
        if (!gotResult) toast("말한 내용을 단어로 알아듣지 못했어요. 다시 한번 말해 볼까?");
      };

      rec.onerror = (event) => {
        if (!isCurrent()) return;
        const code = event && event.error;
        setMicListening(mode, false);
        if (code === "not-allowed" || code === "service-not-allowed") {
          toast("마이크 권한이 필요해요. 브라우저 주소창 옆에서 마이크를 허용해 줘!");
        } else if (code === "no-speech") {
          toast("소리가 잘 안 들렸어. 조금 더 크고 또렷하게 말해 볼까?");
        } else if (code === "network") {
          toast("마이크 인식은 인터넷 연결이 필요해요.");
        } else if (code === "audio-capture") {
          toast("마이크를 찾지 못했어요. 마이크가 연결돼 있는지 확인해 봐!");
        } else if (code !== "aborted") {
          toast("잘 듣지 못했어요. 다시 한번 말해 볼까?");
        }
      };

      rec.onend = () => {
        if (session !== recSession || recognizer !== rec) return;
        recognizer = null;
        recognizerMode = null;
        setMicListening(mode, false);
      };

      tries += 1;
      try {
        rec.start();
      } catch (e) {
        // 이전 세션의 오디오가 아직 정리되지 않아 바로 시작하지 못한 경우(iOS Safari 등) 잠깐 뒤 새 인스턴스로 한 번 더 시도합니다
        if (recognizer === rec) recognizer = null;
        if (session === recSession && tries < 2) {
          setTimeout(() => { if (session === recSession) begin(); }, 150);
        } else if (session === recSession) {
          resetMicUi();
          recognizerMode = null;
          toast("마이크를 시작하지 못했어요. 다시 한번 눌러 봐!");
        }
      }
    };

    // 이전 인식을 중단한 직후에는 기기가 오디오를 정리할 아주 짧은 틈을 줍니다 (단어 검색 첫 호출은 바로 시작)
    if (restarted) setTimeout(begin, 60);
    else begin();
  }

  /* 발음 평가 — 한국어 화자 초등학생 맞춤 피드백 */
  function evaluatePronunciation(target, heardAlternatives) {
    const alts = Array.isArray(heardAlternatives) ? heardAlternatives : [heardAlternatives];
    const t = normWord(target);
    const cleaned = alts.map((a) => normWord(a)).filter(Boolean);
    if (!cleaned.length) {
      return { status: "retry", heard: "", verdict: "다시 한번 말해 볼까?", tips: getPronunciationTips(t) };
    }
    if (cleaned.some((h) => h === t || h.split(" ").indexOf(t) !== -1 || h.replace(/\s+/g, "") === t.replace(/\s+/g, ""))) {
      return {
        status: "perfect",
        heard: cleaned[0],
        verdict: "와! 아주 또렷하게 들렸어요! 🎉",
        message: "원어민처럼 또렷했어! 입 모양과 혀 위치를 잘 기억해 두자.",
        tips: ["한 번 더 크게 말해 봐도 좋아! 자신감 쑥쑥!"]
      };
    }
    let best = cleaned[0];
    let bestD = levenshtein(t, best);
    cleaned.forEach((h) => { const d = levenshtein(t, h); if (d < bestD) { bestD = d; best = h; } });

    const tips = [];
    const add = (x) => { if (tips.indexOf(x) === -1) tips.push(x); };
    const tf = t, hf = best;

    if (/th/.test(tf) && !/th/.test(hf)) add("th 소리: 혀끝을 윗니와 아랫니 사이에 살짝 내밀고 바람을 부드럽게 내보내요. ‘스/트/드’ 소리가 나지 않게 해 봐!");
    if (/v/.test(tf) && !/v/.test(hf)) add("v 소리: 윗니를 아랫입술에 대고 목을 울려요. ‘ㅂ’가 아니라 입술이 간질간질하게!");
    if (/f/.test(tf) && !/f/.test(hf)) add("f 소리: 윗니를 아랫입술에 가볍게 대고 바람만 ‘후-’ 하고 내보내요. ‘ㅍ’가 아니에요!");
    if (/r/.test(tf) && /l/.test(hf) && !/l/.test(tf)) add("r 소리: 혀끝을 입천장에 닿지 않게 말아 올리고 입술을 살짝 오므려요. ‘ㄹ’을 굴리지 말고 ‘우’처럼 시작!");
    if (/l/.test(tf) && /r/.test(hf) && !/r/.test(tf)) add("l 소리: 혀끝을 윗니 뒤 잇몸에 콕 붙이고 ‘을’처럼 마무리해요. 혀를 말지 않아요!");
    if (/p/.test(tf) && /f/.test(hf) && !/f/.test(tf)) add("p 소리: 두 입술을 붙였다가 ‘푸’ 하고 숨을 터뜨려요. 윗니로 아랫입술을 물지 않아요!");
    if (/b/.test(tf) && /v/.test(hf) && !/v/.test(tf)) add("b 소리: 두 입술을 붙였다가 ‘브’ 하고 떼요. 윗니로 아랫입술을 물지 않아요!");
    if (/z/.test(tf) && /j/.test(hf)) add("z 소리: 이 사이로 ‘즈-’ 하고 벌벌거리는 소리를 내요. ‘ㅈ’보다 더 길게!");
    if (/[^aeiou]t$/.test(tf) && hf === tf.slice(0, -1)) add("끝자음을 꼭 살려 봐! 마지막 소리를 ‘트’처럼 길게 붙이지 말고 짧게 끊어요.");
    if (tf.length > 3 && hf.length < tf.length && tf.indexOf(hf) === 0) add("단어의 끝부분이 빠진 것 같아. 마지막 소리까지 끝까지 말해 봐!");
    if (bestD <= 2 && !tips.length) add("비슷하게 들렸어! 한 글자씩 천천히 소리 내어 다시 말해 봐!");

    getPronunciationTips(t).forEach((x) => add(x));
    const finalTips = tips.slice(0, 4);

    if (bestD <= 1) {
      return { status: "good", heard: best, verdict: "아주 가까워요! 👍", message: "마이크가 ‘" + best + "’처럼 들었어. 조금만 더 정확하게 말하면 완벽해!", tips: finalTips };
    }
    if (bestD === 2) {
      return { status: "close", heard: best, verdict: "거의 다 왔어요! 💪", message: "마이크가 ‘" + best + "’처럼 들었어. 아래 팁을 읽고 천천히 다시 말해 볼까?", tips: finalTips };
    }
    return { status: "try", heard: best, verdict: "한 번 더 도전해 볼까? 🌱", message: "마이크가 ‘" + best + "’라고 들었어. 너무 빠르지 않게, 한 음절씩 또박또박 말해 봐!", tips: finalTips };
  }

  function showPronunciationResult(target, alts) {
    const result = evaluatePronunciation(target, alts);
    state.stats.pronChecks = (state.stats.pronChecks || 0) + 1;
    saveState();
    const newly = awardBadges();
    const box = $("#pron-result");
    if (!box) return;
    box.innerHTML = '<div class="pron-result ' + result.status + '">' +
      '<div class="pron-verdict">' + esc(result.verdict) + "</div>" +
      (result.heard ? '<div class="heard-badge">내가 말한 것으로 들린 단어: <span lang="en">' + esc(result.heard) + "</span></div>" : "") +
      (result.message ? "<p>" + esc(result.message) + "</p>" : "") +
      (result.tips && result.tips.length ? '<ul class="pron-tips">' + result.tips.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "") +
      '<button class="btn btn-sky btn-small" type="button" data-action="pron-check" data-word="' + esc(target) + '" style="margin-top:8px">🎤 다시 말해 보기</button>' +
      "</div>";
    if (newly.length) toast("새 배지 획득! " + newly.map((b) => b.emoji + " " + b.title).join(", "));
    awardBadges();
  }

  /* ============================================================
     6. 라이팅 — 문장 분석(정답 대신 질문형 힌트)
     ============================================================ */
  const NON_SUBJECT_STARTERS = new Set(["there", "here", "today", "yesterday", "tomorrow", "always", "often", "sometimes", "usually", "never", "now", "then", "please", "yes", "no", "every", "maybe", "also", "too", "very", "and", "but", "because", "let", "not"]);
  function getSubjectInfo(tokens) {
    const t = tokens;
    if (!t.length) return null;
    const w0 = t[0];
    if (NON_SUBJECT_STARTERS.has(w0)) return null;
    if (t.length > 1 && ["i", "we", "they", "you", "he", "she", "it"].indexOf(t[1]) !== -1) return null;
    if (w0 === "i") return { type: "i", end: 0, label: "I" };
    if (w0 === "you" || w0 === "we" || w0 === "they") return { type: "plural", end: 0, label: w0 };
    if (w0 === "he" || w0 === "she" || w0 === "it") return { type: "third", end: 0, label: w0 };
    if (w0 === "these" || w0 === "those") return { type: "plural", end: 0, label: w0 };
    if (w0 === "this" || w0 === "that") {
      if (t.length > 1 && (isVerbToken(t[1]) || ADJ_SET.has(t[1]))) return { type: "third", end: 0, label: w0 };
      // this/that + noun
      for (let i = 1; i < t.length && i <= 4; i++) {
        const w = t[i];
        if (isVerbToken(w)) break;
        if (ADJ_SET.has(w)) continue;
        const num = nounNumber(w);
        if (num) return { type: num.plural ? "plural" : "third", end: i, label: t.slice(0, i + 1).join(" ") };
        return { type: "third", end: i, label: t.slice(0, i + 1).join(" ") };
      }
      return { type: "third", end: 0, label: w0 };
    }
    if (DETS.indexOf(w0) !== -1) {
      for (let i = 1; i < t.length && i <= 5; i++) {
        const w = t[i];
        if (isVerbToken(w)) break;
        const num = nounNumber(w);
        if (num) {
          if (t[i + 1] === "and") return { type: "plural", end: i + 2, label: t.slice(0, i + 2).join(" ") };
          return { type: num.plural ? "plural" : "third", end: i, label: t.slice(0, i + 1).join(" ") };
        }
        if (ADJ_SET.has(w) || NUMBER_WORDS[w] || w === "very") continue;
        // 모르는 단어는 명사로 추정
        const pluralGuess = /s$/.test(w) && !/ss$/.test(w);
        if (t[i + 1] === "and") return { type: "plural", end: i + 2, label: t.slice(0, i + 2).join(" ") };
        return { type: pluralGuess ? "plural" : "third", end: i, label: t.slice(0, i + 1).join(" ") };
      }
      return { type: "unknown", end: 0, label: w0 };
    }
    if (isVerbToken(w0) || ADJ_SET.has(w0) || MODALS.has(w0) || w0 === "please" || w0 === "not") return null;
    if (POS_SETS.adv && POS_SETS.adv.has(w0)) return null;
    // 주어 뒤에 and가 오면 복수
    const num = nounNumber(w0);
    if (t[1] === "and") return { type: "plural", end: 2, label: w0 + " and " + (t[2] || "") };
    if (num) return { type: num.plural ? "plural" : "third", end: 0, label: w0 };
    if (w0.length >= 2) return { type: "third", end: 0, label: w0 }; // 이름으로 추정
    return null;
  }
  function nounNumber(w) {
    if (UNCOUNTABLE.has(w)) return { plural: false, uncountable: true };
    if (PLURAL_TO_SINGULAR[w]) return { plural: true };
    if (NOUN_SINGULAR.has(w)) return { plural: false };
    return null;
  }

  function collectVerbKinds(tokens) {
    const set = new Set();
    tokens.forEach((w) => verbKinds(w).forEach((k) => set.add(k)));
    return set;
  }
  function hasAnyVerb(tokens) {
    for (let i = 0; i < tokens.length; i++) if (isVerbToken(tokens[i])) return true;
    return false;
  }
  function findFirstVerbIndex(tokens, from) {
    for (let i = Math.max(0, from || 0); i < tokens.length; i++) {
      const w = tokens[i];
      if (!isVerbToken(w)) continue;
      if (tokens[i - 1] === "to") continue;
      if (MODALS.has(tokens[i - 1])) continue;
      if (["do", "does", "did", "don't", "doesn't", "didn't", "can", "can't", "will", "won't", "not"].indexOf(tokens[i - 1]) !== -1) continue;
      return i;
    }
    return -1;
  }
  function hasPastMarker(tokens) {
    for (let i = 0; i < tokens.length; i++) {
      const w = tokens[i];
      if (PAST_MARKERS.has(w)) return true;
      if (w === "last" && tokens[i + 1]) return true;
    }
    return false;
  }
  function hasPresentRoutineMarker(tokens) {
    const joined = " " + tokens.join(" ") + " ";
    return / every (day|morning|night|week|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday) /.test(joined) ||
      / (always|usually|often|sometimes) /.test(joined);
  }
  function startsWithVowelSound(w) {
    const lower = String(w || "").toLowerCase();
    if (["hour", "honest", "honor", "honour", "heir"].indexOf(lower) !== -1) return true;
    if (["one", "once", "university", "uniform", "useful", "use", "european", "unit", "user"].indexOf(lower) !== -1) return false;
    return /^[aeiou]/.test(lower);
  }

  function analyzeSentence(text) {
    const raw = String(text || "").trim();
    const issues = [];
    const add = (prio, id, tag, icon, hint) => issues.push({ prio: prio, id: id, tag: tag, icon: icon, hint: hint });

    if (!raw) return { empty: true, issues: [], praise: [], tokens: [], flags: {} };

    const origTokens = raw.match(/[A-Za-z']+/g) || [];
    const expanded = raw
      .replace(/\bI'm\b/gi, "I am").replace(/\bI've\b/gi, "I have").replace(/\bI'll\b/gi, "I will")
      .replace(/\b(he|she|it|that|there|what|who|where|how)'s\b/gi, "$1 is")
      .replace(/\b(we|they|you)'re\b/gi, "$1 are")
      .replace(/\b(is|are|was|were|do|does|did|have|has|could|should|would)n't\b/gi, "$1 not")
      .replace(/\bcan't\b/gi, "can not").replace(/\bwon't\b/gi, "will not").replace(/\blet's\b/gi, "let us");
    const tokens = (expanded.match(/[A-Za-z']+/g) || []).map((w) => w.toLowerCase().replace(/^'+|'+$/g, ""));

    const flags = {
      hasCap: /^[A-Z]/.test(raw.replace(/^[\s"'“(]+/, "")),
      hasPunct: /[.!?]["'”’)\]]*$/.test(raw),
      hasAdj: tokens.some((w) => ADJ_SET.has(w)),
      hasPrep: tokens.some((w) => PREP_SET.has(w)),
      hasVerb: tokens.some((w) => isVerbToken(w)),
      subject: getSubjectInfo(tokens)
    };

    // 1) 한국어 섞임 / 영어 없음
    if (/[가-힣]/.test(raw)) {
      add(1, "korean", "영어로 쓰기", "🇰🇷", "영어 문장에는 영어 단어로 써 볼까? 한국어로 생각한 것을 영어 단어로 하나씩 바꿔 봐!");
    }
    if (!tokens.length) {
      add(2, "noEnglish", "영어로 쓰기", "🔤", "알파벳 영어 단어로 문장을 써 볼까?");
      return finishAnalyze(raw, tokens, issues, flags, origTokens);
    }

    // 2) 주어가 맨 앞에 있는지
    const firstWord = tokens[0];
    if (isVerbToken(firstWord) && !BE_FORMS.includes(firstWord) && !["is", "are", "am"].includes(firstWord)) {
      const kinds0 = verbKinds(firstWord);
      if (kinds0.indexOf("base") !== -1 || kinds0.indexOf("s") !== -1 || kinds0.indexOf("past") !== -1) {
        add(5, "noSubject", "주어(주인공)", "🙋", "문장 맨 앞에 ‘누가’ 하는지 주인공(주어)이 보이나? 주인공을 맨 앞에 써 볼까?");
      }
    }

    // 3) 동사가 있는지
    if (!flags.hasVerb) {
      if (flags.hasAdj || flags.subject) {
        add(6, "missingVerb", "동사", "🏃", "주어 다음에 ‘~이다/있다’ 같은 상태를 이어 주는 동사(be동사)가 들어갔는지 다시 봐 봐. I 다음에 오는 be동사는 무엇이었지?");
      } else {
        add(6, "missingVerb", "동사", "🏃", "누가 무엇을 하는지 알려 주는 동사가 들어갔는지 다시 봐 봐.");
      }
    }

    // 4) be동사 맞춤
    if (flags.subject && flags.subject.type !== "unknown") {
      const beIdx = flags.subject.end + 1;
      const beWord = tokens[beIdx];
      if (["am", "is", "are"].indexOf(beWord) !== -1) {
        if (flags.subject.type === "i" && beWord !== "am") add(10, "beAgree", "be동사", "🪞", "주인공이 ‘I’일 때 be동사는 무엇이었지? 소리 내어 말해 봐!");
        if (flags.subject.type === "third" && beWord === "are") add(10, "beAgree", "be동사", "🪞", "주인공이 한 사람(he/she/it, 단수)일 때 be동사는 무엇이었지?");
        if (flags.subject.type === "plural" && beWord === "is") add(10, "beAgree", "be동사", "🪞", "주인공이 여러 명(we/you/they)일 때 be동사는 무엇이었지?");
        if (flags.subject.type === "i" && beWord === "are") add(10, "beAgree", "be동사", "🪞", "주인공이 ‘I’일 때 be동사는 무엇이었지? 소리 내어 말해 봐!");
        if (flags.subject.type === "plural" && beWord === "am") add(10, "beAgree", "be동사", "🪞", "주인공이 여러 명일 때 be동사는 무엇이었지?");
      }
    }

    // 5) be + 동사원형 (I am play)
    for (let i = 0; i < tokens.length - 1; i++) {
      if (["am", "is", "are"].indexOf(tokens[i]) !== -1) {
        const nextW = tokens[i + 1];
        if (isVerbToken(nextW)) {
          const kinds = verbKinds(nextW);
          if (kinds.indexOf("base") !== -1 && kinds.indexOf("s") === -1 && kinds.indexOf("past") === -1 && kinds.indexOf("be") === -1 && nextW !== "be") {
            add(12, "bePlusBase", "동사 모양", "🏃", "be동사 다음에 오는 동사 모양을 다시 봐 봐. ‘지금 하고 있는 중’을 말할 때 동사 끝에 무엇이 붙었지?");
          }
        }
      }
    }

    const past = hasPastMarker(tokens);
    const routine = hasPresentRoutineMarker(tokens);

    // 6) 3인칭 단수 -s
    if (flags.subject && (flags.subject.type === "third" || flags.subject.type === "i" || flags.subject.type === "plural")) {
      const vIdx = findFirstVerbIndex(tokens, flags.subject.end + 1);
      if (vIdx !== -1 && vIdx <= flags.subject.end + 2) {
        const vw = tokens[vIdx];
        const kinds = verbKinds(vw);
        const prev = tokens[vIdx - 1];
        const afterToOrModal = prev === "to" || MODALS.has(prev) || ["do", "does", "did", "don't", "doesn't", "didn't", "can", "can't", "will", "won't", "not"].indexOf(prev) !== -1;
        if (!afterToOrModal) {
          if (flags.subject.type === "third" && !past && kinds.indexOf("base") !== -1 && kinds.indexOf("s") === -1 && kinds.indexOf("past") === -1 && kinds.indexOf("be") === -1 && vw !== "be") {
            add(14, "thirdPersonS", "3인칭 단수", "👤", "주어가 ‘he/she/it’처럼 한 사람·한 가지일 때, 동사 끝에 무엇을 붙였는지 다시 확인해 볼까?");
          }
          if ((flags.subject.type === "i" || flags.subject.type === "plural") && kinds.indexOf("s") !== -1 && kinds.indexOf("base") === -1 && kinds.indexOf("past") === -1 && kinds.indexOf("be") === -1 && kinds.indexOf("pp") === -1) {
            add(15, "subjectVerb", "주어와 동사", "🪞", "주인공이 ‘I’이거나 여러 명(we/you/they)일 때 동사는 어떤 모양이었지? 동사 끝을 다시 봐 봐!");
          }
        }
      }
    }

    // 7) 시제
    if (past && flags.hasVerb) {
      const vIdx = findFirstVerbIndex(tokens, 0);
      if (vIdx !== -1) {
        const vw = tokens[vIdx];
        const kinds = verbKinds(vw);
        const hasPast = kinds.indexOf("past") !== -1;
        if (!hasPast && (kinds.indexOf("base") !== -1 || kinds.indexOf("s") !== -1)) {
          add(16, "tense", "시제", "⏳", "yesterday·last·ago 같은 말이 있으면 ‘이미 지난 일’이야. 동사 모양이 지난 일에 맞게 바뀌었는지 다시 봐 봐. -ed나 과거 모양이 필요할지 생각해 봐!");
        }
        if (["is", "am", "are"].indexOf(vw) !== -1) {
          add(16, "tense", "시제", "⏳", "지난 일을 말하고 있는데 be동사가 지금 모양이야. was와 were 중에 어떤 것이 어울릴까?");
        }
      }
    }
    if (routine && flags.hasVerb) {
      const vIdx = findFirstVerbIndex(tokens, 0);
      if (vIdx !== -1) {
        const kinds = verbKinds(tokens[vIdx]);
        if (kinds.indexOf("past") !== -1 && kinds.indexOf("base") === -1 && kinds.indexOf("ing") === -1) {
          add(17, "tense", "시제", "⏳", "every day·always처럼 매일 반복되는 일을 말하고 있어. 지금도 하는 일에는 어떤 동사 모양을 쓰지?");
        }
      }
    }

    // 8) a / an
    for (let i = 0; i < tokens.length - 1; i++) {
      const w = tokens[i];
      if (w !== "a" && w !== "an") continue;
      const next = tokens[i + 1];
      if (!next) continue;
      const vowel = startsWithVowelSound(next);
      if (w === "a" && vowel) add(20, "article", "a / an", "🎩", "a와 an 중에 어떤 걸 골라야 할까? 바로 다음 단어의 첫소리를 소리 내어 읽어 봐!");
      if (w === "an" && !vowel) add(20, "article", "a / an", "🎩", "a와 an 중에 어떤 걸 골라야 할까? 바로 다음 단어의 첫소리를 소리 내어 읽어 봐!");
      // a/an + 복수 명사
      if (PLURAL_TO_SINGULAR[next] || (/s$/.test(next) && !/ss$/.test(next) && next.length > 3 && next !== "this" && next !== "has" && next !== "is")) {
        add(21, "articlePlural", "하나와 여럿", "1️⃣", "하나를 말할 때 명사는 어떤 모양이어야 할까? a/an 다음에 오는 명사 끝을 다시 봐 봐!");
      }
    }

    // 9) 숫자 + 단수 명사
    for (let i = 0; i < tokens.length - 1; i++) {
      const w = tokens[i];
      if (NUMBER_WORDS[w] >= 2 || w === "many") {
        for (let j = i + 1; j <= i + 2 && j < tokens.length; j++) {
          const cand = tokens[j];
          if (ADJ_SET.has(cand)) continue;
          if (NOUN_SINGULAR.has(cand) && !UNCOUNTABLE.has(cand) && pluralize(cand) !== cand) {
            add(22, "plural", "하나와 여럿", "🔢", "숫자가 둘 이상이거나 many가 있으면 명사는 어떻게 변했는지 다시 봐 봐. 여러 개면 명사 끝에 무엇을 붙이지?");
          }
          break;
        }
      }
    }

    // 10) 형용사 자리 (명사 뒤 형용사)
    if (flags.hasVerb) for (let i = 1; i < tokens.length; i++) {
      const w = tokens[i];
      if (!ADJ_SET.has(w)) continue;
      if (isVerbToken(w) && verbKinds(w).indexOf("base") !== -1) continue; // 예: run, clean 같은 겸용어 보호
      const prev = tokens[i - 1];
      const prevPrev = tokens[i - 2];
      if (NOUN_SINGULAR.has(prev) && !["something", "anything", "nothing"].includes(prev)) {
        if (["is", "am", "are", "was", "were", "be", "very", "too", "so"].indexOf(prevPrev) !== -1) continue;
        if (["is", "am", "are", "was", "were", "be"].indexOf(prev) !== -1) continue;
        add(24, "adjOrder", "형용사 자리", "🎨", "꾸며 주는 말(형용사)은 명사 앞이나 be동사 뒤에 와. 지금 형용사의 자리를 다시 봐 봐!");
        break;
      }
    }

    // 11) 장소 앞 전치사 (go school)
    for (let i = 0; i < tokens.length - 1; i++) {
      if (!MOVEMENT_VERBS.has(tokens[i])) continue;
      const v = tokens[i];
      for (let j = i + 1; j <= i + 2 && j < tokens.length; j++) {
        const cand = tokens[j];
        if (PREP_SET.has(cand)) break;
        if (["home", "there", "here", "outside", "inside", "up", "down", "out", "back"].indexOf(cand) !== -1 && j === i + 1) break; // go home, come here
        if (PLACE_NOUNS.has(cand) && j === i + 1) {
          add(26, "missingPrep", "전치사", "🗺️", "영어는 장소 앞에 작은 안내판(전치사)을 세워요. go ___ " + cand + "에서 빈칸에 to·in·at·on 중 어떤 말이 어울릴까? (home은 예외!)");
          break;
        }
        if (["the", "a", "an", "my", "our", "his", "her", "their", "this", "that"].indexOf(cand) !== -1 && tokens[j + 1] && PLACE_NOUNS.has(tokens[j + 1])) {
          add(26, "missingPrep", "전치사", "🗺️", "영어는 장소 앞에 작은 안내판(전치사)을 세워요. " + v + " ___ " + tokens[j + 1] + "에서 빈칸에 to·in·at·on 중 어떤 말이 어울릴까?");
          break;
        }
        break;
      }
    }

    // 12) 장소 + 동사 어순 (I school go)
    for (let i = 0; i < tokens.length - 1; i++) {
      if (PLACE_NOUNS.has(tokens[i]) && MOVEMENT_VERBS.has(tokens[i + 1])) {
        const prev = tokens[i - 1];
        if (prev === "to" || prev === "at" || prev === "in" || prev === "from" || prev === "into" || prev === "near" || prev === "the" || prev === "a" || prev === "my" || prev === "our") continue;
        add(27, "wordOrderPlace", "어순", "🔀", "한국어는 ‘나는 학교에 가요’처럼 동사가 맨 끝이지만, 영어는 주인공 다음에 동사가 와. 지금 문장의 순서를 다시 봐 봐!");
        break;
      }
    }

    // 13) 동사 + 동사원형 (want go) → to가 필요
    for (let i = 0; i < tokens.length - 2; i++) {
      if (LINK_VERBS.has(tokens[i]) && isVerbToken(tokens[i + 1])) {
        const kinds = verbKinds(tokens[i + 1]);
        if (kinds.indexOf("base") !== -1 && kinds.indexOf("s") === -1 && kinds.indexOf("past") === -1 && tokens[i + 1] !== "be") {
          add(28, "needTo", "동사 연결", "🔗", "두 동사를 이어 줄 때 사이에 어떤 작은 말이 필요할까? ‘want ___ go’에서 빈칸에 무엇이 들어갈지 생각해 봐!");
          break;
        }
      }
    }
    // 14) modal + to + 동사
    for (let i = 0; i < tokens.length - 2; i++) {
      if (MODALS.has(tokens[i]) && tokens[i + 1] === "to" && isVerbToken(tokens[i + 2])) {
        add(28, "modalTo", "동사 연결", "🔗", "can·will 같은 말 다음에는 to를 붙이지 않아. can 다음에 오는 동사를 다시 봐 봐!");
        break;
      }
    }

    // 15) 대문자 시작
    if (!flags.hasCap) add(30, "capital", "대문자", "🔠", "문장의 첫 글자를 다시 봐 봐. 알파벳 대문자로 시작했는지 확인해 줘!");
    // 16) 끝 문장부호
    if (!flags.hasPunct) add(31, "punct", "마침표", "🛑", "문장 끝에 어떤 표시가 필요할까? . ! ? 중에 무엇을 붙일지 생각해 봐!");

    // 17) 소문자 i
    if (/(^|[^A-Za-z])i(?![A-Za-z])/.test(raw)) {
      add(32, "iCapital", "대문자", "🔠", "영어에서 ‘나’를 뜻하는 i는 언제나 대문자야. 소문자 i를 찾아서 고쳐 볼까?");
    }
    // 18) 줄인 말 철자
    for (const w0c of origTokens) {
      const w = w0c.toLowerCase();
      if (CONTRACTIONS.has(w)) {
        add(33, "contraction", "작은따옴표", "✏️", "줄인 말에는 작은따옴표(‘)가 들어가요. " + w + "의 어느 글자 사이에 들어가야 할까?");
        break;
      }
    }
    // 19) 같은 단어 반복
    for (let i = 1; i < tokens.length; i++) {
      if (tokens[i] === tokens[i - 1] && tokens[i].length > 1) {
        add(34, "repeat", "반복", "👀", "같은 단어가 두 번 이어서 나왔어. 한 번만 써도 될 것 같지? 다시 한번 읽어 봐!");
        break;
      }
    }
    // 20) 띄어쓰기 (camelCase)
    if (/[a-z][A-Z]/.test(raw)) {
      add(35, "spacing", "띄어쓰기", "␣", "단어 사이에 빈칸이 빠진 곳은 없나? 알파벳이 붙어 있으면 단어를 나눠 써야 해!");
    }

    return finishAnalyze(raw, tokens, issues, flags, origTokens);
  }

  function finishAnalyze(raw, tokens, issues, flags, origTokens) {
    issues.sort((a, b) => a.prio - b.prio);
    // 중복 id 제거
    const seen = new Set();
    const uniq = [];
    issues.forEach((x) => { if (!seen.has(x.id)) { seen.add(x.id); uniq.push(x); } });

    const praise = [];
    if (flags.hasCap && flags.hasPunct) praise.push("대문자로 시작하고 문장 끝 표시도 잘 넣었어!");
    else if (flags.hasCap) praise.push("문장을 대문자로 잘 시작했어!");
    if (flags.subject) praise.push("누가 하는 일인지 주인공(주어)을 잘 보여 줬어!");
    if (flags.hasVerb) praise.push("동사를 넣어 문장에 생기를 불어넣었어!");
    if (flags.hasAdj) praise.push("형용사로 멋지게 꾸몄어!");
    if (flags.hasPrep) praise.push("전치사로 장소·시간을 잘 알려 줬어!");
    if (tokens.length >= 6) praise.push("문장이 길고 풍성해! 멋져!");
    if (!praise.length) praise.push("용기 내서 영어 문장을 써 봤어! 👏");

    return { empty: false, issues: uniq, praise: praise, tokens: tokens, flags: flags };
  }

  /* ============================================================
     7. 라이팅 탭 UI
     ============================================================ */
  const ROLE_META = {
    noun: { label: "주인공(명사)", emoji: "🏷️", q: "누가 또는 무엇에 대해 말할까? 주인공을 골라 봐!" },
    verb: { label: "행동(동사)", emoji: "🏃", q: "주인공이 무엇을 하거나 어떤 상태인지 골라 봐!" },
    adj: { label: "꾸밈(형용사)", emoji: "🎨", q: "어떤지, 어떤 점이 좋은지 꾸며 주는 말을 골라 봐!" },
    prep: { label: "장소·시간(전치사)", emoji: "🗺️", q: "어디서, 언제 하는지 알려 주는 표현을 골라 봐!" }
  };
  const ROLE_ORDER = ["noun", "verb", "adj", "prep"];
  let currentMissionId = null;
  let currentStep = 0;
  let tray = []; // [{en, ko, role}]
  let attempt = { checks: 0 };

  function getMission(id) {
    return (window.MISSIONS || []).find((m) => m.id === id) || (window.MISSIONS || [])[0];
  }

  function renderMissionList() {
    const wrap = $("#mission-list");
    if (!wrap) return;
    wrap.innerHTML = (window.MISSIONS || []).map((m) => {
      const done = state.completedMissions.indexOf(m.id) !== -1;
      return '<button class="mission-pill' + (m.id === currentMissionId ? " active" : "") + (done ? " done" : "") + '" type="button" data-mission="' + esc(m.id) + '">' +
        '<span class="mp-emoji" aria-hidden="true">' + m.emoji + "</span><span>" + esc(m.title) + "</span></button>";
    }).join("");
  }

  function renderMissionCard() {
    const card = $("#mission-card");
    if (!card) return;
    const m = getMission(currentMissionId);
    if (!m) { card.innerHTML = ""; return; }
    const role = ROLE_ORDER[currentStep];
    const meta = ROLE_META[role];
    const chips = (m.chips && m.chips[role]) || [];
    const dots = ROLE_ORDER.map((r, i) => '<span class="step-dot' + (i === currentStep ? " active" : i < currentStep ? " done" : "") + '"></span>').join("");
    const chipHtml = chips.map((c) => {
      const sel = tray.some((t) => t.en === c[0] && t.role === role);
      return '<button class="role-chip' + (sel ? " selected" : "") + '" type="button" data-add-chip="' + esc(c[0]) + '" data-chip-ko="' + esc(c[1]) + '" data-role="' + role + '" aria-pressed="' + (sel ? "true" : "false") + '">' +
        '<span class="rc-en" lang="en">' + esc(c[0]) + '</span><span class="rc-ko">' + esc(c[1]) + "</span></button>";
    }).join("");
    card.innerHTML = '' +
      '<div class="mission-card">' +
        '<h3 class="mission-title"><span aria-hidden="true">' + m.emoji + "</span> " + esc(m.title) + "</h3>" +
        '<p class="mission-prompt">' + esc(m.prompt) + " <b>" + (m.tense === "past" ? "⏳ 지난 일이라 동사가 과거 모양이야!" : "지금 일어나는 일이야!") + "</b></p>" +
        '<ul class="mission-questions">' + m.questions.map((q) => "<li>" + esc(q) + "</li>").join("") + "</ul>" +
        '<div class="steps-dots" aria-hidden="true">' + dots + "</div>" +
        '<div class="step-box">' +
          '<div class="step-title">' + (currentStep + 1) + ". " + meta.emoji + " " + meta.label + " 고르기</div>" +
          '<div class="step-q">' + meta.q + "</div>" +
          '<div class="chip-grid">' + chipHtml + "</div>" +
          '<div class="step-nav">' +
            (currentStep > 0 ? '<button class="btn btn-soft btn-small" type="button" data-step="prev">← 이전</button>' : "<span></span>") +
            (currentStep < ROLE_ORDER.length - 1
              ? '<button class="btn btn-primary btn-small" type="button" data-step="next">다음 단계 →</button>'
              : '<button class="btn btn-primary btn-small" type="button" data-step="write">문장 쓰러 가기 ✏️</button>') +
          "</div>" +
        "</div>" +
        '<div class="tray">' +
          '<div class="tray-title">🧺 내 단어 주머니 (고른 재료로 문장을 직접 만들어 봐!)</div>' +
          (tray.length
            ? '<div class="tray-chips">' + tray.map((t, i) => '<button class="tray-chip" type="button" data-remove-tray="' + i + '" title="눌러서 빼기">' + esc(t.en) + " <small>" + esc(t.ko) + "</small> ✕</button>").join("") + "</div>"
            : '<div class="tray-empty">아직 고른 재료가 없어. 위의 칩을 눌러 골라 봐! (칩은 완성 문장이 아니라 재료 단어야 😊)</div>') +
        "</div>" +
      "</div>";
  }

  function resetAttempt() {
    attempt = { checks: 0 };
  }

  function renderWritingSuccess(res, addedStars, newly, duplicate, missionBonus) {
    const fb = $("#writing-feedback");
    if (!fb) return;
    let html = '<div class="fb-card fb-success">' +
      '<div class="fb-title">🌟 문장 완성! 멋져!</div>' +
      (addedStars > 0 ? '<div class="stars-earned" aria-label="별 ' + addedStars + '개 획득">' + "⭐".repeat(addedStars) + "</div>" : "") +
      '<p class="fb-intro">' + (duplicate
        ? "이 문장은 이미 내 문장 노트에 있어! 새로운 문장에 도전해 볼까?"
        : "별 " + addedStars + "개를 받았어!" + (missionBonus ? " 미션 완료 보너스 ⭐도 받았어!" : "")) + "</p>" +
      '<div class="fb-praise"><div class="praise-title">👏 이 점이 정말 좋았어!</div><ul>' + res.praise.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
      '<p class="fb-intro" style="margin-top:8px">✍️ 더 멋지게 만들고 싶다면: 형용사를 하나 더 넣거나, 장소·시간을 전치사로 붙여 봐!</p>';
    if (newly && newly.length) {
      html += '<div class="new-badge-row">' + newly.map((b) => '<div class="new-badge">' + b.emoji + " 새 배지: " + esc(b.title) + "</div>").join("") + "</div>";
    }
    html += '<div class="fb-actions">' +
      '<button class="btn btn-sky btn-small" type="button" data-step="write">한 문장 더 쓰기 ✏️</button>' +
      '<button class="btn btn-soft btn-small" type="button" data-action="next-mission">다음 미션 보기 🚀</button>' +
      "</div></div>";
    fb.innerHTML = html;
  }

  function checkSentence() {
    const input = $("#sentence-input");
    const raw = input ? input.value : "";
    const text = raw.trim();
    const fb = $("#writing-feedback");
    if (!text) {
      if (fb) fb.innerHTML = '<div class="fb-card fb-issues"><div class="fb-title">✏️ 우선 문장을 써 볼까?</div><p class="fb-intro">미션의 질문에 답하면서 영어 문장을 한 개 써 봐. 다 쓰면 ‘문장 확인 받기’를 눌러!</p></div>';
      input && input.focus();
      return;
    }

    const m = getMission(currentMissionId);
    const res = analyzeSentence(text);
    attempt.checks = (attempt.checks || 0) + 1;

    if (!res.issues.length) {
      // 성공!
      const normText = text.toLowerCase().replace(/[.!?]+$/g, "").replace(/\s+/g, " ").trim();
      const duplicate = state.sentences.some((s) => s.norm === normText);
      let addedStars = 0;
      let missionBonus = 0;
      const newly = [];
      if (!duplicate) {
        const firstTry = attempt.checks === 1;
        addedStars = firstTry ? 3 : 2;
        state.stars += addedStars;
        state.sentences.unshift({ text: text, missionId: m ? m.id : null, missionTitle: m ? m.title : "", stars: addedStars, date: Date.now(), norm: normText });
        state.stats.sentences += 1;
        if (firstTry) state.stats.firstTry += 1; else state.stats.selfFixed += 1;
        if (res.flags.hasAdj) state.stats.adjSentences += 1;
        if (res.flags.hasPrep) state.stats.prepSentences += 1;
        if (m && state.completedMissions.indexOf(m.id) === -1) {
          state.completedMissions.push(m.id);
          state.stats.missionsCompleted += 1;
          missionBonus = 1;
          state.stars += 1;
          addedStars += 1;
        }
        saveState();
        awardBadges().forEach((b) => newly.push(b));
        renderMissionList();
      }
      renderWritingSuccess(res, addedStars, newly, duplicate, missionBonus);
      resetAttempt();
      return;
    }

    // 질문형 힌트 보여 주기 (최대 3개)
    const show = res.issues.slice(0, 3);
    let html = '<div class="fb-card fb-issues">' +
      '<div class="fb-title">🤔 스스로 생각해 볼 점이 있어!</div>' +
      '<p class="fb-intro">정답은 알려 주지 않을 거야. 아래 질문을 읽고 직접 고쳐서 다시 확인 받아 봐!</p>';
    show.forEach((it) => {
      html += '<div class="hint-card"><span class="hint-icon" aria-hidden="true">' + it.icon + "</span>" +
        '<div><span class="hint-tag">' + esc(it.tag) + '</span><div class="hint-text">' + esc(it.hint) + "</div></div></div>";
    });
    if (res.issues.length > 3) {
      html += '<p class="fb-more">아직 더 고치면 좋을 점이 ' + (res.issues.length - 3) + "개 더 있어. 위의 것부터 하나씩 고치고 다시 확인 받아 보자!</p>";
    }
    html += '<div class="fb-praise"><div class="praise-title">👏 여기까지 잘했어!</div><ul>' + res.praise.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
      '<div class="fb-actions"><button class="btn btn-primary btn-small" type="button" data-action="focus-input">✏️ 고쳐서 다시 쓰기</button>' +
      '<button class="btn btn-soft btn-small" type="button" data-action="helper-link" data-helper="' + helperIdForIssue(show[0].id) + '">📚 품사 도우미 보기</button></div>' +
      "</div>";
    if (fb) fb.innerHTML = html;
  }

  function helperIdForIssue(id) {
    if (["article", "articlePlural"].indexOf(id) !== -1) return "noun";
    if (["thirdPersonS", "beAgree", "bePlusBase", "tense", "subjectVerb", "missingVerb"].indexOf(id) !== -1) return "verb";
    if (["adjOrder"].indexOf(id) !== -1) return "adj";
    if (["missingPrep", "wordOrderPlace"].indexOf(id) !== -1) return "prep";
    if (["noSubject", "wordOrderPlace"].indexOf(id) !== -1) return "particle";
    if (["needTo", "modalTo"].indexOf(id) !== -1) return "verb";
    return "noun";
  }

  function selectMission(id, keepTray) {
    currentMissionId = id;
    state.lastMissionId = id;
    saveState();
    currentStep = 0;
    if (!keepTray) tray = [];
    resetAttempt();
    const fb = $("#writing-feedback");
    if (fb) fb.innerHTML = "";
    renderMissionList();
    renderMissionCard();
  }

  function initWriting() {
    const saved = state.lastMissionId && getMission(state.lastMissionId) ? state.lastMissionId : (window.MISSIONS[0] && window.MISSIONS[0].id);
    currentMissionId = saved;
    currentStep = 0;
    tray = [];
    resetAttempt();
    renderMissionList();
    renderMissionCard();
  }

  /* ============================================================
     8. 품사 도우미 UI
     ============================================================ */
  let helperDetailId = null;
  function emphasize(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }

  function renderHelperQuick() {
    const wrap = $("#helper-quick");
    if (!wrap) return;
    wrap.innerHTML = (window.GRAMMAR_HELP || []).map((g) =>
      '<button class="chip chip-helper" type="button" data-open-helper="' + esc(g.id) + '">' + g.emoji + " " + esc(g.title) + "</button>"
    ).join("");
  }

  function renderHelperList() {
    const root = $("#helper-root");
    if (!root) return;
    root.innerHTML = '<div class="helper-grid">' + (window.GRAMMAR_HELP || []).map((g) => {
      const read = !!state.helperViews[g.id];
      return '<button class="helper-tile' + (read ? " read" : "") + '" type="button" data-open-helper="' + esc(g.id) + '" data-id="' + esc(g.id) + '">' +
        '<span class="ht-emoji" aria-hidden="true">' + g.emoji + "</span>" +
        '<span class="ht-title">' + esc(g.title) + "</span>" +
        '<span class="ht-sub">' + esc(g.oneLine) + (read ? " · 읽음 ✓" : "") + "</span></button>";
    }).join("") + "</div>";
  }

  function renderHelperDetail(id) {
    const g = (window.GRAMMAR_HELP || []).find((x) => x.id === id);
    const root = $("#helper-root");
    if (!g || !root) { helperDetailId = null; renderHelperList(); return; }
    helperDetailId = id;
    let html = '<div class="helper-detail">' +
      '<button class="btn btn-soft btn-small helper-back" type="button" data-helper-back="1">← 품사 목록으로</button>' +
      '<div class="helper-hero">' +
        (function () {
          const lab = (window.POS_LABELS || {})[g.id];
          const enLine = esc(g.en) + (lab && lab.short ? " · " + esc(lab.short) : "");
          return '<div class="hh-top"><span class="hh-emoji" aria-hidden="true">' + g.emoji + '</span><div><h3>' + esc(g.title) + '</h3><span class="hh-en">' + enLine + "</span></div></div>";
        })() +
        '<div class="hh-oneline">' + esc(g.oneLine) + "</div>" +
        '<div class="hh-metaphor">' + emphasize(g.metaphor) + "</div>" +
      "</div>";
    (g.points || []).forEach((p) => {
      html += '<div class="helper-section"><h4>📌 ' + esc(p.h) + "</h4><ul>" + p.items.map((it) => "<li>" + emphasize(it) + "</li>").join("") + "</ul></div>";
    });
    html += '<div class="helper-section"><h4>✏️ 예시로 보기</h4><ul class="helper-ex">' + g.examples.map((e) =>
      '<li><span class="he-en" lang="en">' + esc(e[0]) + '</span><span class="he-ko">' + esc(e[1]) + "</span></li>"
    ).join("") + "</ul>" +
      '<div class="helper-find">🔎 <b>찾는 법:</b> ' + esc(g.findTip) + "</div></div>";
    if (g.quiz) {
      html += '<div class="helper-section helper-quiz" data-quiz-id="' + esc(g.id) + '">' +
        '<h4>🧠 한 문제 풀어 볼까?</h4>' +
        '<div class="quiz-q">' + esc(g.quiz.q) + "</div>" +
        '<div class="quiz-choices">' + g.quiz.choices.map((c, i) => '<button class="quiz-choice" type="button" data-quiz="' + i + '">' + esc(c) + "</button>").join("") + "</div>" +
        '<div class="quiz-fb" id="quiz-fb"></div></div>';
    }
    html += "</div>";
    root.innerHTML = html;

    if (!state.helperViews[id]) {
      state.helperViews[id] = true;
      saveState();
      awardBadges();
    }
  }

  /* ============================================================
     9. 보상 탭 UI
     ============================================================ */
  function renderRewards() {
    const root = $("#rewards-root");
    if (!root) return;
    const unlocked = state.badges || [];
    let html = '<div class="reward-summary">' +
      '<div class="reward-stat"><div class="rs-num">' + state.stars + '</div><div class="rs-label">⭐ 내 별</div></div>' +
      '<div class="reward-stat"><div class="rs-num">' + state.stats.sentences + '</div><div class="rs-label">✍️ 완성한 문장</div></div>' +
      '<div class="reward-stat"><div class="rs-num">' + unlocked.length + '/' + (window.BADGES || []).length + '</div><div class="rs-label">🏅 배지</div></div>' +
      "</div>";
    html += '<div class="card"><div class="section-label">🏅 내 배지</div><div class="badge-grid">' +
      (window.BADGES || []).map((b) => {
        const ok = unlocked.indexOf(b.id) !== -1;
        return '<div class="badge-card' + (ok ? " unlocked" : "") + '"><span class="bc-emoji" aria-hidden="true">' + b.emoji + '</span><div><div class="bc-title">' + esc(b.title) + '</div><div class="bc-desc">' + esc(b.desc) + "</div></div></div>";
      }).join("") + "</div></div>";
    html += '<div class="card"><div class="section-label">📒 내 문장 노트</div>';
    if (state.sentences.length) {
      html += state.sentences.map((s) => '<div class="notebook-item"><div class="ni-text" lang="en">' + esc(s.text) + '</div><div class="ni-meta">' + "⭐".repeat(Math.min(4, s.stars || 1)) + " · " + esc(s.missionTitle || "자유 문장") + " · " + new Date(s.date).toLocaleDateString("ko-KR", { month: "short", day: "numeric" }) + "</div></div>").join("");
    } else {
      html += '<div class="empty-note">아직 완성한 문장이 없어. 라이팅 탭에서 첫 문장에 도전해 봐! ✏️</div>';
    }
    html += "</div>";
    root.innerHTML = html;
  }

  /* ============================================================
     10. 탭 전환 · 설정 · 이벤트
     ============================================================ */
  function switchTab(tabId) {
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + tabId));
    $$(".nav-btn").forEach((b) => {
      const on = b.getAttribute("data-tab") === tabId;
      b.classList.toggle("active", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    if (tabId === "rewards") renderRewards();
    if (tabId === "helper" && !helperDetailId) renderHelperList();
    if (tabId === "writing") { renderMissionList(); renderMissionCard(); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSettings() { $("#settings-modal").classList.remove("hidden"); $("#ai-key-input").value = (state.settings && state.settings.aiKey) || ""; }
  function closeSettings() { $("#settings-modal").classList.add("hidden"); }

  function bindEvents() {
    // 하단 네비
    $$(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.getAttribute("data-tab"))));
    $("#quick-helper-btn").addEventListener("click", () => switchTab("helper"));

    // 단어 탭
    $("#word-search-btn").addEventListener("click", () => handleLookup($("#word-input").value));
    $("#word-input").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleLookup($("#word-input").value); } });
    $("#word-input").addEventListener("input", () => { if ($("#word-input").value.trim() === "") hideBlockMessage(); });
    $("#word-mic-btn").addEventListener("click", () => startRecognition("input"));
    $("#word-random-btn").addEventListener("click", () => {
      const list = HEADWORDS.filter((w) => w.indexOf(" ") === -1);
      const w = list[Math.floor(Math.random() * list.length)];
      $("#word-input").value = w;
      handleLookup(w);
    });
    $("#quick-words").addEventListener("click", (e) => {
      const b = e.target.closest("[data-quick]");
      if (!b) return;
      const w = b.getAttribute("data-quick");
      $("#word-input").value = w;
      handleLookup(w);
    });
    $("#word-suggestions").addEventListener("click", (e) => {
      const b = e.target.closest("[data-quick]");
      if (!b) return;
      const w = b.getAttribute("data-quick");
      $("#word-input").value = w;
      handleLookup(w);
    });
    $("#helper-quick").addEventListener("click", (e) => {
      const b = e.target.closest("[data-open-helper]");
      if (!b) return;
      openHelper(b.getAttribute("data-open-helper"));
    });
    $("#word-result").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      if (action === "speak") speak(btn.getAttribute("data-word"), parseFloat(btn.getAttribute("data-rate")) || 0.9, btn);
      else if (action === "play-audio") playAudioUrl(btn.getAttribute("data-url"));
      else if (action === "pron-check") startRecognition("pron", btn.getAttribute("data-word"));
      else if (action === "related") {
        // 비슷한 말·반대말 칩 — 검색창을 바꾸고 바로 그 낱말의 뜻을 찾습니다
        const w = btn.getAttribute("data-word");
        if (!w) return;
        const input = $("#word-input");
        if (input) input.value = w;
        hideBlockMessage();
        handleLookup(w);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // 라이팅 탭
    $("#mission-list").addEventListener("click", (e) => {
      const b = e.target.closest("[data-mission]");
      if (!b) return;
      selectMission(b.getAttribute("data-mission"), false);
    });
    $("#mission-card").addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-chip]");
      if (addBtn) {
        const en = addBtn.getAttribute("data-add-chip");
        const ko = addBtn.getAttribute("data-chip-ko");
        const role = addBtn.getAttribute("data-role");
        const idx = tray.findIndex((t) => t.en === en && t.role === role);
        if (idx === -1) tray.push({ en: en, ko: ko, role: role }); else tray.splice(idx, 1);
        renderMissionCard();
        return;
      }
      const rm = e.target.closest("[data-remove-tray]");
      if (rm) {
        const i = parseInt(rm.getAttribute("data-remove-tray"), 10);
        if (!isNaN(i)) { tray.splice(i, 1); renderMissionCard(); }
        return;
      }
      const stepBtn = e.target.closest("[data-step]");
      if (stepBtn) {
        const dir = stepBtn.getAttribute("data-step");
        if (dir === "next") { currentStep = Math.min(ROLE_ORDER.length - 1, currentStep + 1); renderMissionCard(); }
        else if (dir === "prev") { currentStep = Math.max(0, currentStep - 1); renderMissionCard(); }
        else if (dir === "write") { const ta = $("#sentence-input"); if (ta) { ta.scrollIntoView({ behavior: "smooth", block: "center" }); ta.focus(); } }
      }
    });
    $("#check-btn").addEventListener("click", checkSentence);
    $("#clear-btn").addEventListener("click", () => {
      $("#sentence-input").value = "";
      $("#writing-feedback").innerHTML = "";
      resetAttempt();
      $("#sentence-input").focus();
    });
    $("#writing-feedback").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action],[data-step],[data-helper-link]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const step = btn.getAttribute("data-step");
      if (step === "write") { $("#sentence-input").value = ""; $("#writing-feedback").innerHTML = ""; resetAttempt(); $("#sentence-input").focus(); $("#sentence-input").scrollIntoView({ behavior: "smooth", block: "center" }); }
      else if (action === "focus-input") { $("#sentence-input").focus(); $("#sentence-input").scrollIntoView({ behavior: "smooth", block: "center" }); }
      else if (action === "next-mission") {
        const list = window.MISSIONS || [];
        const idx = list.findIndex((m) => m.id === currentMissionId);
        const next = list[(idx + 1) % list.length];
        selectMission(next.id, false);
        $("#mission-list").scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (action === "helper-link") {
        openHelper(btn.getAttribute("data-helper"));
      }
    });

    // 품사 도우미
    $("#helper-root").addEventListener("click", (e) => {
      const open = e.target.closest("[data-open-helper]");
      if (open) { renderHelperDetail(open.getAttribute("data-open-helper")); const r = $("#helper-root"); if (r) r.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      const back = e.target.closest("[data-helper-back]");
      if (back) { helperDetailId = null; renderHelperList(); return; }
      const qb = e.target.closest("[data-quiz]");
      if (qb) {
        const wrap = qb.closest(".helper-quiz");
        const g = (window.GRAMMAR_HELP || []).find((x) => x.id === wrap.getAttribute("data-quiz-id"));
        if (!g || !g.quiz) return;
        const idx = parseInt(qb.getAttribute("data-quiz"), 10);
        const chosen = g.quiz.choices[idx];
        $$(".quiz-choice", wrap).forEach((b) => b.classList.remove("correct", "wrong"));
        const fbEl = $("#quiz-fb", wrap);
        if (chosen === g.quiz.answer) {
          qb.classList.add("correct");
          fbEl.className = "quiz-fb ok";
          fbEl.textContent = "정답이야! 🎉 " + g.quiz.why;
        } else {
          qb.classList.add("wrong");
          fbEl.className = "quiz-fb no";
          fbEl.textContent = "음, 다시 한번 생각해 볼까? 🤔 힌트: 위의 설명을 다시 읽어 봐!";
        }
      }
    });

    // 설정
    $("#settings-btn").addEventListener("click", openSettings);
    $("#settings-close").addEventListener("click", closeSettings);
    $("#settings-modal").addEventListener("click", (e) => { if (e.target === $("#settings-modal")) closeSettings(); });
    $("#save-settings-btn").addEventListener("click", () => {
      state.settings.aiKey = ($("#ai-key-input").value || "").trim();
      saveState();
      closeSettings();
      toast(state.settings.aiKey ? "AI 키를 저장했어! 이제 없는 단어도 AI가 알려 줘." : "저장했어! 키 없이도 모든 기능이 동작해.");
    });
    $("#reset-progress-btn").addEventListener("click", () => {
      if (window.confirm("별·배지·문장 노트를 모두 지울까? 이 동작은 되돌릴 수 없어.")) {
        const keepKey = (state.settings && state.settings.aiKey) || "";
        state = defaultState();
        state.settings.aiKey = keepKey;
        saveState();
        initWriting();
        renderRewards();
        renderHelperList();
        helperDetailId = null;
        closeSettings();
        toast("진행 기록을 지웠어. 처음부터 다시 시작해 보자!");
      }
    });
  }

  function openHelper(id) {
    switchTab("helper");
    helperDetailId = id;
    renderHelperDetail(id);
  }

  /* ============================================================
     11. 시작!
     ============================================================ */
  function init() {
    loadState();
    // 시작 단어 추천
    const quick = ["apple", "happy", "run", "light", "beautiful", "in", "play", "friend"];
    const qw = $("#quick-words");
    if (qw) qw.innerHTML = quickWordChips(quick);
    const info = $("#word-count-info");
    if (info) info.textContent = "내장 단어 " + HEADWORDS.length + "개";
    const info2 = $("#word-count-help");
    if (info2) info2.textContent = String(HEADWORDS.length);

    renderHelperQuick();
    renderHelperList();
    initWriting();
    renderRewards();
    bindEvents();

    if (!recognitionSupported()) {
      const st = $("#word-mic-status");
      // 버튼은 두되, 눌렀을 때 친절히 안내하도록 그대로 둠
    }

    // 서비스 워커 등록 (오프라인/PWA)
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js?v=12").catch(() => { /* 등록 실패해도 앱은 동작 */ });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  /* ============================================================
     12. 검증용 공개 API (테스트에서 직접 함수 확인)
     ============================================================ */
  window.EnglishTutor = {
    BLOCK_MESSAGE: BLOCK_MESSAGE,
    countEnglishWords: countEnglishWords,
    getPronunciationTips: getPronunciationTips,
    evaluatePronunciation: evaluatePronunciation,
    analyzeSentence: analyzeSentence,
    handleLookup: handleLookup,
    lookup: function (w) { handleLookup(w); return document.getElementById("word-result").innerText; },
    simulatePronResult: function (target, alts) { showPronunciationResult(target, alts); },
    speak: speak,
    lastSpeech: function () { return speechLog.length ? speechLog[speechLog.length - 1] : null; },
    speechLog: function () { return speechLog.slice(-12); },
    wordCount: HEADWORDS.length,
    pluralize: pluralize,
    relEntry: relEntry,
    relBox: function (w, pos, syn, ant) { return relBoxHtml(w, pos, syn, ant); },
    state: function () { return state; }
  };
})();

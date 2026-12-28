/* ============================================================================
   쉬운말 풀이 (easy-words) — 어려운 말을 초등 눈높이로 풀어 주는 정적 PWA
   - 서버·AI 키·요금 없음. 모든 계산과 풀이는 이 브라우저 안에서만.
   - 정답/계산은 알려 주지 않는다(가드).
   - 기록(최근 찾은 말·저장한 말)은 localStorage(이 기기)에만.
   ============================================================================ */
(function () {
  "use strict";

  var WORDS = Array.isArray(window.EASY_WORDS) ? window.EASY_WORDS : [];
  var PHRASES = Array.isArray(window.EASY_PHRASES) ? window.EASY_PHRASES : [];

  var GUARD_MESSAGE = "나는 문제의 정답은 알려주지 않아! 대신 문제에 나오는 어려운 말의 뜻을 물어보면 쉽게 풀어줄게 😊";
  var QUICK_QUERIES = [
    "영감을 통해 탁월함을 추구한다",
    "창의적으로 문제를 해결하다",
    "근거를 들어 설명하다",
    "지속 가능한 발전",
    "협력과 배려로 함께 성장하다",
    "책임감 있는 민주 시민",
    "비판적 사고로 탐구하다",
    "주제를 파악하고 요약하다"
  ];

  /* ---------------------------------------------------------------- 1. 텍스트 유틸 */
  function nfc(s) {
    s = String(s == null ? "" : s);
    try { return s.normalize ? s.normalize("NFC") : s; } catch (e) { return s; }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* 낱말 비교용: 소문자, 공백·문장부호 제거 */
  function compact(s) {
    return nfc(s).toLowerCase().replace(/[\s\u00a0]+/g, "").replace(/[.,!?~…"'“”‘’·、。:;()\[\]{}<>《》「」\'`]/g, "");
  }
  /* 화면 표시용: 앞뒤 공백·문장부호만 정리 */
  function tidy(s) {
    return nfc(s).replace(/[\s\u00a0]+/g, " ").replace(/^[\s.,!?~…"'“”‘’·]+/, "").replace(/[\s.,!?~…"'“”‘’·]+$/, "").trim();
  }

  /* ---------------------------------------------------------------- 2. 색인 만들기 */
  var WORD_BY_KEY = Object.create(null);   // 압축 키 -> { entry, surface }
  var PHRASE_BY_KEY = Object.create(null); // 압축 키 -> phrase entry
  var SCAN_BY_FIRST = Object.create(null);// 첫 글자 -> [{key, entry, surface}] (긴 키부터)
  var PHRASES_FOR_WORD = Object.create(null);

  function addWordKey(key, entry, surface) {
    if (!key || WORD_BY_KEY[key]) return false;
    WORD_BY_KEY[key] = { entry: entry, surface: surface || key };
    return true;
  }
  function autoVerbForms(word) {
    var out = [];
    if (/하다$/.test(word)) {
      var b = word.slice(0, -2);
      ["한다", "하는", "하여", "해", "한", "할", "함", "하기", "합니다", "했습니다", "했다", "해요", "하자", "하고", "하며", "하니", "했어", "했어요", "했던", "해야", "하길", "했지", "해라", "하도록", "하기로"].forEach(function (e) { out.push(b + e); });
    }
    if (/되다$/.test(word)) {
      var c = word.slice(0, -2);
      ["된다", "되는", "되어", "된", "될", "됨", "되면", "되고", "되며", "됩니다", "되었다", "됐다", "돼", "돼요", "되니"].forEach(function (e) { out.push(c + e); });
    }
    return out;
  }
  (function buildIndexes() {
    WORDS.forEach(function (w) {
      var e = w;
      addWordKey(compact(w.word), e, w.word);
    });
    WORDS.forEach(function (w) {
      (w.aliases || []).forEach(function (a) {
        var k = compact(a);
        if (k && k !== compact(w.word)) addWordKey(k, w, tidy(a));
      });
      autoVerbForms(w.word).forEach(function (f) {
        var k = compact(f);
        if (k && !WORD_BY_KEY[k]) addWordKey(k, w, f);
      });
    });
    PHRASES.forEach(function (p) {
      var k = compact(p.phrase);
      if (k && !PHRASE_BY_KEY[k]) PHRASE_BY_KEY[k] = p;
    });
    Object.keys(WORD_BY_KEY).forEach(function (k) {
      var first = k.charAt(0);
      (SCAN_BY_FIRST[first] = SCAN_BY_FIRST[first] || []).push({ key: k, entry: WORD_BY_KEY[k].entry, surface: WORD_BY_KEY[k].surface });
    });
    Object.keys(SCAN_BY_FIRST).forEach(function (f) {
      SCAN_BY_FIRST[f].sort(function (a, b) { return b.key.length - a.key.length; });
    });
    // 낱말이 들어간 문장 찾아 두기
    WORDS.forEach(function (w) {
      PHRASES_FOR_WORD[w.word] = [];
    });
    PHRASES.forEach(function (p) {
      var seen = {};
      scanWords(p.phrase).forEach(function (m) {
        if (seen[m.entry.word]) return;
        seen[m.entry.word] = 1;
        (PHRASES_FOR_WORD[m.entry.word] = PHRASES_FOR_WORD[m.entry.word] || []).push(p);
      });
    });
  })();

  /* ---------------------------------------------------------------- 3. 정답 차단 가드 */
  function checkAnswerGuard(raw) {
    var s = tidy(raw);
    if (!s) return { blocked: false };
    var noDae = s.replace(/대답/g, "말");
    // 1) 계산식: 숫자 + 연산자 + 숫자 (3+5, 3 곱하기 7, 12 나누기 3 …)
    var digitOpDigit = /[0-9]\s*(?:[+\-*/×÷^]|[xX](?=\s*[0-9])|곱하기|나누기|더하기|빼기|플러스|마이너스)\s*[0-9]/.test(s);
    var opWithDigit = /(?:[+\-*/×÷]|곱하기|나누기|더하기|빼기)\s*[0-9]/.test(s) || /[0-9]\s*(?:곱하기|나누기|더하기|빼기)/.test(s);
    // 2) 답·풀이 요청
    var answerReq = /(정답|답안|정답은|답\s*(?:좀\s*)?(?:알려|말해|가르쳐|뭐|뭔|무엇|내놔|쓰|적|불러|알려줘|알려\s*줘)|답이\s*(?:뭐|뭔|무엇|몇)|답은\s*(?:뭐|뭔|몇)|몇\s*번|풀어\s*(?:줘|주세요|봐|줄래|줘요|보자)|대신\s*(?:해|풀|써)|숙제\s*(?:좀\s*)?(?:답|풀|도와)|시험\s*(?:좀\s*)?(?:답|풀)|문제\s*(?:좀\s*)?(?:답|풀)|계산\s*(?:해|좀|해\s*줘|해주세요|해줄래|해\s*봐)|얼마야|얼마예요|얼마인가요|얼마일까|몇\s*이야|몇\s*이에요|몇\s*일까|몇\s*인지|답이야|답이에요|답일까)/;
    if (digitOpDigit || opWithDigit) {
      return { blocked: true, reason: "calc" };
    }
    if (answerReq.test(noDae)) {
      return { blocked: true, reason: "answer-request" };
    }
    return { blocked: false };
  }

  /* ---------------------------------------------------------------- 4. 질문 꼬리·조사 떼기 */
  var JOSA = ["으로부터", "에서부터", "에게서", "으로서", "으로써", "에게로", "이라고", "이라는", "이란",
    "라는", "란", "에서", "에게", "으로", "까지", "부터", "처럼", "만큼", "보다", "하고", "이랑",
    "와", "과", "을", "를", "이", "가", "은", "는", "의", "에", "로", "도", "만", "랑", "나", "야", "요", "께", "인", "다"];

  function stripTrailingJosa(comp) {
    for (var i = 0; i < JOSA.length; i++) {
      var suf = JOSA[i];
      if (comp.length - suf.length >= 2 && comp.slice(-suf.length) === suf) {
        return comp.slice(0, -suf.length);
      }
    }
    return comp;
  }

  var TAIL_RULES = [
    // "~라는 게 뭐야" 안의 꼬리 말부터
    [/\s*(?:에\s*대해|에\s*대한|에\s*관해|에\s*관한)\s*(?:서|서는|서도)?\s*(?:알려줘|알려\s*줘|알려주세요|알려\s*주세요|설명해줘|설명해\s*줘|설명해주세요|설명해\s*주세요|말해줘|말해\s*줘|말해주세요|가르쳐줘|가르쳐\s*줘|알고\s*싶어|알고\s*싶어요|궁금해)?\s*$/g, ""],
    [/\s*(?:은|는|이|가|을|를)?\s*(?:무슨|어떤|무엇인|어떠한)\s*(?:뜻|의미|말|소리)(?:이|가|은|는)?\s*(?:이야|야|이에요|예요|인지|인가요|인가|일까요|일까|이니|이지|뭐야|뭐지|뭔데|궁금해|알려줘|알려\s*줘|설명해줘|설명해\s*줘|설명해주세요)\s*$/g, ""],
    [/\s*(?:은|는|이|가|을|를)?\s*(?:무슨|어떤|무엇인|어떠한)\s*(?:거|것|게|건)(?:이야|야|이에요|예요|인지|인가요|인가)?\s*$/g, ""],
    [/\s*(?:은|는|이|가|을|를)?\s*(?:뭐야|뭔데|뭐지|뭐예요|뭐에요|뭐야요|뭐냐|무엇이야|무엇인가요|무엇인지|무엇일까요|무엇일까|무엇이지|뭔지|뭐인지|뭐길래|뭡니까|뭐임)\s*$/g, ""],
    [/\s*(?:의)?\s*(?:뜻|의미)(?:이|가|은|는)?\s*(?:이야|야|이에요|예요|알려줘|알려\s*줘|설명해줘|궁금해|인지|인가요)?\s*$/g, ""],
    [/\s*(?:좀\s*)?(?:쉽게\s*|자세히\s*|아주\s*|잘\s*)?(?:알려줘|알려\s*줘|알려주세요|알려\s*주세요|알려줄래|알려\s*줄래|알려줄래요|설명해줘|설명해\s*줘|설명해주세요|설명해\s*주세요|설명해줄래|설명해\s*줄래|풀어줘|풀어\s*줘|풀어주세요|풀어\s*주세요|풀어줄래|말해줘|말해\s*줘|말해주세요|말해\s*주세요|가르쳐줘|가르쳐\s*줘|가르쳐주세요|뜻풀이해줘|뜻풀이\s*해줘|뜻을\s*알려줘|뜻을\s*알려\s*줘|뭐라고\s*해|뭐라고\s*뜻해|어떻게\s*읽어|어떻게\s*써)\s*$/g, ""],
    [/\s*(?:이라는|라는|이란|란)\s*(?:게|건|것|거|말이야|말은|말이|말|뜻이|뜻은|의미가|의미는|뜻|의미|거야|거지|거니|겁니다)?\s*$/g, ""],
    [/\s+(?:게|건|것|거|거야|거지|거니|겁니다|거예요|거에요)\s*$/g, ""],
    [/\s*(?:이야|이에요|예요|인가요|인가|일까요|일까)\s*$/g, ""]
  ];

  function stripQuestionTails(raw) {
    var s = tidy(raw);
    // 맨 앞 군더더기
    s = s.replace(/^(?:저기|있잖아|혹시|내가|나는|질문|질문은|질문이|질문인데|궁금한데|궁금한\s*게|그\s*단어|이\s*단어|그\s*말|이\s*말|말\s*좀)\s+/g, "");
    s = s.replace(/^(?:이거|그거|저거|이건|그건|저건|이게|그게|저게)\s+/g, "");
    for (var loop = 0; loop < 8; loop++) {
      var before = s;
      // "~한다는 게 / ~한다는 것은" → 동사 어형("한다")을 남긴다
      var m = s.match(/^(.*?)(한다는|된다는|하다는|되는|한|할|된|될)\s*(?:게|건|것|거)\s*$/);
      if (m && /(?:한다는|된다는|하다는)$/.test(m[2])) {
        s = m[1] + m[2].slice(0, -1);
      }
      for (var i = 0; i < TAIL_RULES.length; i++) {
        s = s.replace(TAIL_RULES[i][0], TAIL_RULES[i][1]);
      }
      s = tidy(s);
      if (s === before) break;
    }
    return s;
  }

  /* 토큰 하나에서 조사·어미를 떼어 낸 뒤보기 후보들 */
  function wordCandidates(tok) {
    var seen = Object.create(null), out = [], q = [tok];
    function push(x) { if (x && x.length >= 2 && !seen[x]) q.push(x); }
    while (q.length) {
      var c = q.shift();
      if (seen[c]) continue;
      seen[c] = 1;
      out.push(c);
      if (c.length <= 2) continue;
      for (var i = 0; i < JOSA.length; i++) {
        var suf = JOSA[i];
        if (c.length - suf.length >= 2 && c.slice(-suf.length) === suf) push(c.slice(0, -suf.length));
      }
      var m;
      if ((m = c.match(/^(.*)한다$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하는$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하여$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)해$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)한$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)할$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)함$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하기$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)합니다$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)했다$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)해요$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하면$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하고$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하며$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하자$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하길$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)해야$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)하게$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)했어$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)했어요$/))) push(m[1] + "하다");
      if ((m = c.match(/^(.*)된다$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)되는$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)되어$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)된$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)될$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)됨$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)돼$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)되면$/))) push(m[1] + "되다");
      if ((m = c.match(/^(.*)되고$/))) push(m[1] + "되다");
    }
    return out.sort(function (a, b) { return b.length - a.length; });
  }

  function findWordExact(comp) {
    if (!comp) return null;
    if (WORD_BY_KEY[comp]) return WORD_BY_KEY[comp];
    var cands = wordCandidates(comp);
    for (var i = 0; i < cands.length; i++) {
      if (WORD_BY_KEY[cands[i]]) return WORD_BY_KEY[cands[i]];
    }
    return null;
  }

  /* 문장 안에서 내장 낱말을 긴 것부터 찾아낸다 */
  function scanWords(text) {
    var s = compact(text);
    var res = [], i = 0;
    while (i < s.length) {
      var list = SCAN_BY_FIRST[s.charAt(i)];
      var hit = null;
      if (list) {
        for (var j = 0; j < list.length; j++) {
          var k = list[j].key;
          if (s.substr(i, k.length) === k) { hit = list[j]; break; }
        }
      }
      if (hit) {
        var prev = res[res.length - 1];
        if (!prev || prev.key !== hit.key) {
          res.push({ key: hit.key, entry: hit.entry, surface: hit.surface, start: i, end: i + hit.key.length });
        }
        i += hit.key.length;
      } else {
        i += 1;
      }
    }
    return res;
  }

  function chipLabelOf(m) {
    var w = m.entry.word;
    if (m.surface && m.surface !== w && /(하다|되다)$/.test(w)) return m.surface;
    return w;
  }

  function findPhrase(cleaned) {
    var comp = compact(cleaned);
    if (!comp) return null;
    if (PHRASE_BY_KEY[comp]) return PHRASE_BY_KEY[comp];
    var noJosa = stripTrailingJosa(comp);
    if (PHRASE_BY_KEY[noJosa]) return PHRASE_BY_KEY[noJosa];
    var bestKey = "", best = null;
    for (var k in PHRASE_BY_KEY) {
      if (k.length >= 6 && comp.indexOf(k) !== -1 && k.length > bestKey.length) {
        bestKey = k; best = PHRASE_BY_KEY[k];
      }
    }
    if (best) return best;
    var noJosa2 = stripTrailingJosa(comp);
    for (var k2 in PHRASE_BY_KEY) {
      if (k2.length >= 6 && noJosa2.indexOf(k2) !== -1 && k2.length > bestKey.length) {
        bestKey = k2; best = PHRASE_BY_KEY[k2];
      }
    }
    return best;
  }

  /* ---------------------------------------------------------------- 5. 분석(질문 → 결과) */
  function analyze(raw) {
    var original = tidy(raw);
    if (!original) return { type: "empty", original: "" };

    var guard = checkAnswerGuard(original);
    if (guard.blocked) {
      var gWords = uniqueMatches(scanWords(original));
      return { type: "guard", original: original, message: GUARD_MESSAGE, words: gWords, reason: guard.reason };
    }

    var cleaned = stripQuestionTails(original);
    var comp = compact(cleaned);
    if (!comp) return { type: "empty", original: original };

    // (1) 대표 문장·구절
    var phrase = findPhrase(cleaned);
    if (phrase) {
      return { type: "phrase", original: original, query: cleaned, entry: phrase, words: uniqueMatches(scanWords(phrase.phrase)) };
    }

    // (2) 낱말 하나 (조사·어미 떼어 보기)
    var direct = findWordExact(comp);
    if (direct) {
      return { type: "word", original: original, query: direct.entry.word, entry: direct.entry, surface: direct.surface };
    }

    // (3) 긴 문장 → 쪼개기
    var matches = scanWords(cleaned);
    if (matches.length) {
      var covered = matches.reduce(function (a, m) { return a + (m.end - m.start); }, 0);
      if (matches.length === 1 && (comp.length - covered) <= 3) {
        return { type: "word", original: original, query: matches[0].entry.word, entry: matches[0].entry, surface: matches[0].surface };
      }
      return { type: "split", original: original, query: cleaned, sentence: cleaned, words: matches };
    }

    // (4) 내장 사전에 없음 → 외부 백과사전 조회(비동기, 실패해도 조용히)
    return { type: "unknown", original: original, query: cleaned, term: cleaned };
  }

  function uniqueMatches(matches) {
    var seen = {}, out = [];
    (matches || []).forEach(function (m) {
      if (seen[m.entry.word]) return;
      seen[m.entry.word] = 1;
      out.push(m);
    });
    return out;
  }

  function suggestWords(comp, limit) {
    comp = compact(comp);
    if (!comp) return [];
    var out = [];
    for (var i = 0; i < WORDS.length && out.length < (limit || 6); i++) {
      var k = compact(WORDS[i].word);
      if (k === comp) continue;
      if ((comp.length >= 2 && k.indexOf(comp.slice(0, 2)) !== -1) || (k.length >= 2 && comp.indexOf(k.slice(0, 2)) !== -1)) {
        out.push(WORDS[i].word);
      }
    }
    return out;
  }

  /* ---------------------------------------------------------------- 6. 외부 무료 Fallback */
  function stripTags(t) {
    return String(t || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  }
  function fetchExternal(term, cb) {
    var done = false;
    var timer = null;
    function finish(res) {
      if (done) return;
      done = true;
      if (timer) clearTimeout(timer);
      try { cb(res); } catch (e) { /* ignore */ }
    }
    if (typeof fetch !== "function") { finish(null); return; }
    timer = setTimeout(function () { finish(null); }, 6000);

    var wikt = "https://ko.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(term);
    fetch(wikt, { headers: { Accept: "application/json" } }).then(function (r) {
      if (!r.ok) throw new Error("wikt " + r.status);
      return r.json();
    }).then(function (data) {
      var ko = data && data.ko;
      var lines = [];
      if (Array.isArray(ko)) {
        ko.forEach(function (group) {
          (group.definitions || []).forEach(function (d) {
            var t = stripTags(d.definition);
            if (t && lines.indexOf(t) === -1) lines.push(t);
          });
        });
      }
      if (lines.length) {
        finish({ source: "위키낱말사전", term: term, lines: lines.slice(0, 3) });
        return;
      }
      throw new Error("empty");
    }).catch(function () {
      var summ = "https://ko.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(term);
      fetch(summ, { headers: { Accept: "application/json" } }).then(function (r) {
        if (!r.ok) throw new Error("wiki " + r.status);
        return r.json();
      }).then(function (d) {
        if (d && d.type === "standard" && d.extract && d.title) {
          var ex = String(d.extract).replace(/\s+/g, " ").trim();
          if (ex.length > 240) ex = ex.slice(0, 238).replace(/\s+\S*$/, "") + "…";
          finish({ source: "위키백과", term: term, title: d.title, lines: [ex] });
        } else {
          finish(null);
        }
      }).catch(function () { finish(null); });
    });
  }

  /* ---------------------------------------------------------------- 7. 저장소(localStorage) */
  var KEY_RECENT = "easyWords.recent.v1";
  var KEY_SAVED = "easyWords.saved.v1";
  var memStore = {};
  function storageGet(key, fallback) {
    try {
      var raw = window.localStorage ? window.localStorage.getItem(key) : memStore[key];
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function storageSet(key, value) {
    try {
      var raw = JSON.stringify(value);
      if (window.localStorage) window.localStorage.setItem(key, raw); else memStore[key] = raw;
    } catch (e) { /* ignore */ }
  }
  function loadRecent() { var v = storageGet(KEY_RECENT, []); return Array.isArray(v) ? v : []; }
  function loadSaved() { var v = storageGet(KEY_SAVED, []); return Array.isArray(v) ? v : []; }

  function resultKey(res) {
    if (!res) return "";
    if (res.type === "word") return "word:" + res.entry.word;
    if (res.type === "phrase") return "phrase:" + res.entry.phrase;
    if (res.type === "split") return "sentence:" + compact(res.sentence);
    return "";
  }
  function resultLabel(res) {
    if (!res) return "";
    if (res.type === "word") return res.entry.word;
    if (res.type === "phrase") return res.entry.phrase;
    if (res.type === "split") return res.sentence;
    return "";
  }
  function resultQueryText(res) {
    if (!res) return "";
    if (res.type === "word") return res.entry.word;
    if (res.type === "phrase") return res.entry.phrase;
    if (res.type === "split") return res.sentence;
    return "";
  }
  function pushRecent(res) {
    var key = resultKey(res);
    if (!key) return;
    var label = resultLabel(res), q = resultQueryText(res);
    var list = loadRecent().filter(function (x) { return x && x.key !== key; });
    list.unshift({ key: key, label: label, q: q, type: res.type, at: Date.now() });
    storageSet(KEY_RECENT, list.slice(0, 12));
  }
  function toggleSaved(res) {
    var key = resultKey(res);
    if (!key) return false;
    var list = loadSaved();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].key === key) { idx = i; break; }
    if (idx >= 0) {
      list.splice(idx, 1);
      storageSet(KEY_SAVED, list);
      return false;
    }
    list.unshift({ key: key, label: resultLabel(res), q: resultQueryText(res), type: res.type, at: Date.now() });
    storageSet(KEY_SAVED, list);
    return true;
  }
  function isSavedKey(key) {
    return loadSaved().some(function (x) { return x && x.key === key; });
  }

  /* ---------------------------------------------------------------- 8. 소리로 읽어 주기 (ko-KR) */
  var voicesCache = [];
  var speechLog = [];
  var speakToken = 0;
  var speakingEl = null;
  function loadVoices() {
    try { voicesCache = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : []; } catch (e) { voicesCache = []; }
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    loadVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === "function") window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.onvoiceschanged = loadVoices;
    } catch (e) { /* ignore */ }
  }
  function pickKoreanVoice() {
    if (!voicesCache.length) loadVoices();
    var ko = voicesCache.filter(function (v) { return /^ko([-_]|$)/i.test(v.lang || "") || (v.lang || "").toLowerCase().indexOf("ko") === 0; });
    var kr = ko.filter(function (v) { return /ko[-_]kr/i.test(v.lang || ""); });
    var pool = kr.length ? kr : ko;
    var prefer = ["yuna", "suhyun", "sora", "gyeongbok", "sunhi", "heami", "google 한국", "유나", "수현", "지민", "siri"];
    for (var i = 0; i < prefer.length; i++) {
      for (var j = 0; j < pool.length; j++) {
        if ((pool[j].name || "").toLowerCase().indexOf(prefer[i]) !== -1) return pool[j];
      }
    }
    return pool[0] || null;
  }
  function speechBusy(synth) {
    try { return !!(synth.speaking || synth.pending || synth.paused); } catch (e) { return false; }
  }
  function speechAlive(synth) {
    try { return !!(synth.speaking || synth.pending); } catch (e) { return false; }
  }
  function setSpeakingMark(el, on) {
    if (!el) return;
    if (on) {
      if (speakingEl && speakingEl !== el && speakingEl.classList) speakingEl.classList.remove("is-speaking");
      speakingEl = el;
      try { if (el.classList) el.classList.add("is-speaking"); } catch (e) {}
    } else {
      if (speakingEl === el) speakingEl = null;
      try { if (el.classList) el.classList.remove("is-speaking"); } catch (e) {}
    }
  }
  /* iOS Safari·홈 화면 앱 무음 방지 (english-tutor v11 패턴):
     (1) 지금 소리가 나고 있을 때만 cancel()
     (2) 새 문장은 180ms 뒤에 speak() + paused면 resume()
     (3) 0.8초 안에 시작 신호가 없으면 한 번만 다시 시도 */
  function speak(text, rate, el) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
      toast("이 기기에서는 소리로 읽어 주기를 지원하지 않아요. 설명을 직접 읽어 봐!");
      return;
    }
    var synth = window.speechSynthesis;
    var speed = rate || 0.95;
    var token = ++speakToken;
    if (speakingEl && speakingEl !== el) setSpeakingMark(speakingEl, false);
    setSpeakingMark(el || null, true);
    speechLog.push({ text: clean, rate: speed, at: Date.now(), result: "requested" });
    if (speechLog.length > 20) speechLog.shift();

    function finish(result) {
      if (token !== speakToken) return;
      setSpeakingMark(el || null, false);
      speechLog.push({ text: clean, rate: speed, at: Date.now(), result: result });
      if (speechLog.length > 20) speechLog.shift();
    }
    function fire(attempt) {
      if (token !== speakToken) return;
      var started = false;
      var u = new SpeechSynthesisUtterance(clean);
      u.lang = "ko-KR";
      var v = pickKoreanVoice();
      if (v) u.voice = v;
      u.rate = speed;
      u.pitch = 1.02;
      u.volume = 1;
      u.onstart = function () { started = true; speechLog.push({ text: clean, rate: speed, at: Date.now(), result: "started" }); };
      u.onend = function () { finish("ended"); };
      u.onerror = function () { finish("error"); };
      try {
        synth.speak(u);
        if (synth.paused) synth.resume();   // iOS: 취소 뒤 멈춰 있으면 넣은 문장을 재생하지 않음
      } catch (e) {
        finish("error");
        return;
      }
      window.setTimeout(function () {
        if (token !== speakToken) return;
        if (started || speechAlive(synth)) {
          window.setTimeout(function () { if (!speechAlive(synth)) finish("ended"); }, 25000);
          return;
        }
        if (attempt >= 1) { finish("silent"); return; }
        try { synth.cancel(); } catch (e) {}
        window.setTimeout(function () {
          if (token !== speakToken) return;
          fire(attempt + 1);
        }, 220);
      }, 800);
    }
    if (speechBusy(synth)) {
      try { synth.cancel(); } catch (e) {}
      window.setTimeout(function () {
        if (token !== speakToken) return;
        try { if (synth.paused) synth.resume(); } catch (e) {}
        fire(0);
      }, 180);
    } else {
      fire(0);
    }
  }

  /* ---------------------------------------------------------------- 9. 마이크 (ko-KR) */
  var recognizer = null;
  var recSession = 0;
  var micListening = false;

  function recognitionSupported() {
    return typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }
  function inAppBrowser() {
    var ua = (navigator.userAgent || "");
    return /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER\(inapp|DaumApps|Snapchat|TikTok|everytime/i.test(ua);
  }
  function setMicListening(on) {
    micListening = !!on;
    var btn = $("#mic-btn");
    if (btn) {
      if (btn.classList) btn.classList.toggle("listening", !!on);
      if (btn.setAttribute) btn.setAttribute("aria-pressed", on ? "true" : "false");
      var label = btn.querySelector ? btn.querySelector(".mic-label") : null;
      if (label) label.textContent = on ? "듣고 있어…" : "눌러서 말하기";
    }
    var status = $("#mic-status");
    if (status) {
      if (status.classList) status.classList.toggle("hidden", !on);
      status.textContent = on ? "🎤 듣고 있어… 어려운 말을 말해 봐!" : "";
    }
  }
  /* 이전 인식 인스턴스의 핸들러를 떼어 낸 뒤 중단한다 — 늦게 오는 이벤트가 새 세션을 건드리지 않게 */
  function disposeRecognizer() {
    var old = recognizer;
    recognizer = null;
    micListening = false;
    if (!old) return false;
    try {
      old.onstart = null; old.onresult = null; old.onerror = null; old.onend = null;
      old.onnomatch = null; old.onaudiostart = null; old.onaudioend = null;
      old.onspeechstart = null; old.onspeechend = null;
    } catch (e) { /* ignore */ }
    try { old.abort(); } catch (e) { /* ignore */ }
    return true;
  }
  function stopListening() {
    var had = disposeRecognizer();
    setMicListening(false);
    if (had) toast("마이크를 멈췄어.");
  }
  function micErrorText(code) {
    if (code === "not-allowed" || code === "service-not-allowed") return "마이크 권한이 필요해요. 주소창 옆에서 마이크를 ‘허용’해 줘!";
    if (code === "no-speech") return "소리가 잘 안 들렸어. 조금 더 크고 또렷하게 말해 볼까?";
    if (code === "network") return "마이크 인식은 인터넷 연결이 필요해요.";
    if (code === "audio-capture") return "마이크를 찾지 못했어요. 기기의 마이크를 확인해 봐!";
    if (code === "aborted") return "";
    return "잘 듣지 못했어요. 다시 한번 말해 볼까?";
  }
  function startRecognition() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast("이 브라우저에서는 마이크 말하기를 지원하지 않아요. 직접 입력해 봐! (Safari·Chrome 최신 버전에서 잘 돼요)");
      showMicNote("이 브라우저에서는 마이크를 쓸 수 없어요. <b>Safari</b>나 <b>Chrome</b>으로 열면 마이크가 잘 돼요! 아래 입력창에 직접 써도 돼.");
      return;
    }
    // 1) 이전 인식이 남아 있으면 정리하고 표시를 초기화
    var restarted = disposeRecognizer();
    setMicListening(false);

    // 2) 새 세션 — 입력창을 비우고 새로 듣는다(이전 값이 남아 덮어쓰이지 않게)
    var session = ++recSession;
    var input = $("#q-input");
    if (input) input.value = "";
    hideGuard();
    setMicListening(true);

    var tries = 0;
    function begin() {
      if (session !== recSession) return;
      var rec;
      try { rec = new SR(); } catch (e) {
        if (session === recSession) { micListening = false; setMicListening(false); }
        toast("마이크를 시작하지 못했어요. 다시 한번 눌러 봐!");
        return;
      }
      recognizer = rec;
      rec.lang = "ko-KR";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.continuous = false;

      var gotResult = false;
      function isCurrent() { return session === recSession && recognizer === rec; }

      rec.onstart = function () { if (isCurrent()) setMicListening(true); };
      rec.onresult = function (event) {
        if (!isCurrent()) return;             // 이전 세션의 늦은 결과는 버린다
        try {
          var results = event && event.results && event.results[0];
          var alts = [];
          if (results) {
            for (var i = 0; i < results.length; i++) {
              var tr = (results[i] && results[i].transcript) || "";
              if (tr.trim()) alts.push(tr.trim());
            }
          }
          if (!alts.length) return;
          gotResult = true;
          try { rec.stop(); } catch (e) { /* ignore */ }
          recognizer = null;
          micListening = false;
          setMicListening(false);
          var spoken = alts[0].replace(/[.,!?;:]+$/g, "").trim();
          var inp = $("#q-input");
          if (inp) inp.value = spoken;       // 이전 질문을 새 말로 덮어쓰기
          runLookup(spoken);                 // 바로 풀이
        } catch (e) { /* ignore */ }
      };
      rec.onnomatch = function () {
        if (!isCurrent()) return;
        recognizer = null; micListening = false; setMicListening(false);
        if (!gotResult) toast("말한 내용을 알아듣지 못했어요. 다시 한번 말해 볼까?");
      };
      rec.onerror = function (event) {
        if (!isCurrent()) return;
        var msg = micErrorText(event && event.error);
        recognizer = null; micListening = false; setMicListening(false);
        if (msg) toast(msg);
      };
      rec.onend = function () {
        if (session !== recSession || recognizer !== rec) return;
        recognizer = null; micListening = false; setMicListening(false);
      };

      tries += 1;
      try {
        rec.start();
      } catch (e) {
        if (recognizer === rec) recognizer = null;
        if (session === recSession && tries < 2) {
          setTimeout(function () { if (session === recSession) begin(); }, 150);   // iOS Safari: 오디오 정리될 틈
        } else if (session === recSession) {
          micListening = false; setMicListening(false);
          toast("마이크를 시작하지 못했어요. 다시 한번 눌러 봐!");
        }
      }
    }
    if (restarted) setTimeout(begin, 60); else begin();
  }
  function toggleMic() {
    if (recognizer) stopListening();
    else startRecognition();
  }

  /* ---------------------------------------------------------------- 10. 카드 HTML 만들기 */
  var SPEAK_PARTS = {};

  function chipBtn(label, q) {
    return '<button class="chip" type="button" data-action="lookup" data-q="' + esc(q || label) + '">' + esc(label) + "</button>";
  }
  function plainChip(label) {
    return '<span class="chip chip-plain">' + esc(label) + "</span>";
  }
  /* v2 — 낱말 칩에 짧은 쉬운 뜻(3~5어절)을 같이 보여 줘서 누르지 않아도 바로 이해되게 */
  function wordChipBtn(label, q, short) {
    return '<button class="chip chip-word" type="button" data-action="lookup" data-q="' + esc(q || label) + '">' +
      '<span class="chip-w">' + esc(label) + '</span>' +
      (short ? '<span class="chip-s">' + esc(short) + '</span>' : '') + "</button>";
  }
  /* v2 — 번호·화살표 흐름 카드: ① 영감 → 좋은 생각이 톡! 처럼 한눈에 읽히는 단계 카드 */
  var CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳";
  function flowCardsHTML(words) {
    if (!words || !words.length) return "";
    var rows = words.map(function (m, i) {
      var e = m.entry;
      var num = CIRCLED.charAt(i) || String(i + 1);
      var short = e.short || e.easy || "";
      return '<li class="flow-row">' +
        '<span class="flow-num" aria-hidden="true">' + num + '</span>' +
        '<button class="flow-word" type="button" data-action="lookup" data-q="' + esc(e.word) + '">' + esc(chipLabelOf(m)) + '</button>' +
        '<span class="flow-arrow" aria-hidden="true">→</span>' +
        '<span class="flow-short">' + esc(short) + '</span>' +
        '</li>';
    }).join("");
    return '<ol class="flow-list">' + rows + '</ol>';
  }
  function relatedChip(label) {
    var k = compact(label);
    if (PHRASE_BY_KEY[k] || findWordExact(k)) return chipBtn(label, label);
    return plainChip(label);
  }
  function relatedHTML(syn, ant) {
    syn = syn || []; ant = ant || [];
    if (!syn.length && !ant.length) return "";
    var parts = [];
    if (syn.length) {
      parts.push('<div class="rel-row"><span class="rel-label">🌱 비슷하게 쓰는 쉬운 말</span><div class="chip-row">' + syn.map(relatedChip).join("") + "</div></div>");
    }
    if (ant.length) {
      parts.push('<div class="rel-row"><span class="rel-label">↔️ 반대말 · 반대 뜻</span><div class="chip-row">' + ant.map(relatedChip).join("") + "</div></div>");
    }
    return '<section class="sec sec-rel"><h3 class="sec-title">🌱 비슷하게 쓰는 쉬운 말 / 반대말</h3>' + parts.join("") + "</section>";
  }
  function starBtnHTML(key) {
    return '<button class="star-btn" type="button" data-action="save" data-key="' + esc(key) + '" aria-pressed="false">☆ 저장</button>';
  }
  function speakBtnHTML(part, label, cls) {
    return '<button class="' + (cls || "speak-btn") + '" type="button" data-action="speak" data-part="' + esc(part) + '">' + label + "</button>";
  }
  function exampleListHTML(examples) {
    return '<ul class="example-list">' + examples.map(function (ex, i) {
      return '<li class="example-item"><span class="example-text">' + esc(ex) + "</span>" +
        '<button class="speak-mini" type="button" data-action="speak" data-part="example:' + i + '" aria-label="예시 듣기">🔊</button></li>';
    }).join("") + "</ul>";
  }

  function wordCardHTML(res) {
    var e = res.entry;
    var key = "word:" + e.word;
    var used = PHRASES_FOR_WORD[e.word] || [];
    var usedHTML = "";
    if (used.length) {
      usedHTML = '<section class="sec sec-used"><h3 class="sec-title">📚 이 낱말이 쓰인 문장</h3><div class="chip-row">' +
        used.slice(0, 5).map(function (p) { return chipBtn(p.phrase, p.phrase); }).join("") + "</div></section>";
    }
    return '<article class="result-card word-card" data-type="word" data-key="' + esc(key) + '">' +
      '<div class="card-top"><span class="type-badge badge-word">📖 어려운 낱말</span><div class="card-tools">' +
      speakBtnHTML("all", "🔊 전체 읽어 주기") + starBtnHTML(key) + "</div></div>" +
      '<div class="card-title-row"><h2 class="card-title">' + esc(e.word) + "</h2>" +
      '<button class="speak-round" type="button" data-action="speak" data-part="title" aria-label="낱말 듣기">🔊</button></div>' +
      (e.short ? '<p class="word-short">' + esc(e.short) + "</p>" : "") +
      '<section class="sec sec-easy"><h3 class="sec-title">💬 쉬운 말 한 줄</h3><p class="easy-text">' + esc(e.easy) + "</p></section>" +
      '<section class="sec sec-detail"><h3 class="sec-title">📖 더 자세히</h3><p class="detail-text">' + esc(e.detail) + "</p></section>" +
      '<section class="sec sec-examples"><h3 class="sec-title">🎒 우리 생활 속 예시</h3>' + exampleListHTML(e.examples) + "</section>" +
      relatedHTML(e.synonyms, e.antonyms) +
      '<section class="sec sec-metaphor"><h3 class="sec-title">💡 기억하는 한마디</h3><p class="metaphor-text">' + esc(e.metaphor) + "</p>" +
      speakBtnHTML("metaphor", "🔊 듣기", "speak-mini") + "</section>" +
      usedHTML +
      "</article>";
  }

  function phraseCardHTML(res) {
    var p = res.entry;
    var key = "phrase:" + p.phrase;
    return '<article class="result-card phrase-card" data-type="phrase" data-key="' + esc(key) + '">' +
      '<div class="card-top"><span class="type-badge badge-phrase">📚 어려운 문장</span><div class="card-tools">' +
      speakBtnHTML("all", "🔊 전체 읽어 주기") + starBtnHTML(key) + "</div></div>" +
      '<div class="card-title-row"><h2 class="card-title">' + esc(p.phrase) + "</h2></div>" +
      '<section class="sec sec-easy"><h3 class="sec-title">💬 쉬운 말 한 줄</h3><p class="easy-text">' + esc(p.easy) + "</p></section>" +
      (res.words.length ? '<section class="sec sec-split sec-flow"><h3 class="sec-title">🧩 어려운 말 쪼개기</h3>' +
        flowCardsHTML(res.words) +
        '<p class="split-hint">①②③ 차례대로 읽어 봐! 낱말을 누르면 그 낱말을 자세히 풀어 줘!</p></section>' : "") +
      '<section class="sec sec-detail"><h3 class="sec-title">📖 더 자세히</h3><p class="detail-text">' + esc(p.detail) + "</p></section>" +
      '<section class="sec sec-examples"><h3 class="sec-title">🎒 우리 생활 속 예시</h3>' + exampleListHTML(p.examples) + "</section>" +
      relatedHTML(p.synonyms, p.antonyms) +
      '<section class="sec sec-metaphor"><h3 class="sec-title">💡 기억하는 한마디</h3><p class="metaphor-text">' + esc(p.metaphor) + "</p>" +
      speakBtnHTML("metaphor", "🔊 듣기", "speak-mini") + "</section>" +
      "</article>";
  }

  function splitCardHTML(res) {
    var key = "sentence:" + compact(res.sentence);
    var list = res.words.map(function (m, i) {
      var e = m.entry;
      return '<div class="mini-card" data-word="' + esc(e.word) + '">' +
        '<div class="mini-head"><span class="mini-num">' + (i + 1) + '</span><span class="mini-word">' + esc(chipLabelOf(m)) + "</span>" +
        '<span class="mini-headword">' + (chipLabelOf(m) !== e.word ? "→ " + esc(e.word) : "") + "</span>" +
        '<button class="speak-mini" type="button" data-action="speak" data-part="mini:' + i + '" aria-label="낱말 설명 듣기">🔊</button></div>' +
        (e.short ? '<p class="mini-short">' + esc(e.short) + "</p>" : "") +
        '<p class="mini-easy"><b>💬 쉬운 말</b> ' + esc(e.easy) + "</p>" +
        '<p class="mini-ex"><b>🎒 예시</b> ' + esc(e.examples[0]) + "</p>" +
        '<button class="mini-more" type="button" data-action="lookup" data-q="' + esc(e.word) + '">자세히 보기 →</button>' +
        "</div>";
    }).join("");
    return '<article class="result-card split-card" data-type="split" data-key="' + esc(key) + '">' +
      '<div class="card-top"><span class="type-badge badge-split">🧩 문장 쪼개기 결과</span><div class="card-tools">' +
      speakBtnHTML("all", "🔊 전체 읽어 주기") + starBtnHTML(key) + "</div></div>" +
      '<div class="card-title-row"><h2 class="card-title">문장 쪼개기 결과</h2></div>' +
      '<p class="split-original">“' + esc(res.sentence) + '”</p>' +
      '<p class="split-lead">이 문장에서 어려운 낱말 <b>' + res.words.length + '개</b>를 찾았어! 아래 차례대로 읽어 보자.</p>' +
      '<section class="sec sec-flow">' + flowCardsHTML(res.words) + '</section>' +
      '<div class="mini-cards">' + list + "</div>" +
      '<section class="sec sec-metaphor"><h3 class="sec-title">💡 기억하는 한마디</h3><p class="metaphor-text">낱말을 하나씩 알면 긴 문장도 무섭지 않아!</p></section>' +
      "</article>";
  }

  function unknownCardHTML(res) {
    var key = "unknown:" + compact(res.term || "");
    return '<article class="result-card unknown-card" data-type="unknown" data-key="' + esc(key) + '" data-term="' + esc(res.term) + '">' +
      '<div class="card-top"><span class="type-badge badge-unknown">🔎 찾아보는 중…</span></div>' +
      '<div class="card-title-row"><h2 class="card-title">' + esc(res.term) + "</h2></div>" +
      '<div class="unknown-body"><p class="unknown-loading">내 사전에서 찾아보고, 백과사전에도 물어보는 중이야… ⏳</p></div>' +
      "</article>";
  }

  function guardCardHTML(res) {
    var chips = res.words.length ?
      ('<p class="guard-sub">혹시 이 낱말이 궁금했어? 하나 눌러 봐!</p><div class="chip-row">' +
        res.words.map(function (m) { return chipBtn(m.entry.word, m.entry.word); }).join("") + "</div>") :
      ('<p class="guard-sub">대신 이런 말의 뜻을 물어보면 쉽게 풀어 줄게!</p><div class="chip-row">' +
        QUICK_QUERIES.slice(0, 4).map(function (q) { return chipBtn(q, q); }).join("") + "</div>");
    return '<div class="guard-emoji" aria-hidden="true">🙅‍♀️</div>' +
      '<p class="guard-text">' + esc(GUARD_MESSAGE) + "</p>" + chips;
  }

  function emptySavedHTML() {
    return '<div class="empty-saved"><div class="empty-emoji" aria-hidden="true">⭐</div>' +
      '<p>아직 저장한 말이 없어.<br>마음에 드는 말을 찾으면 <b>☆ 저장</b>을 눌러 봐!</p></div>';
  }
  function savedListHTML(list) {
    if (!list.length) return emptySavedHTML();
    var names = { word: "낱말", phrase: "문장", split: "문장 쪼개기" };
    return list.map(function (it) {
      return '<div class="saved-item" data-key="' + esc(it.key) + '">' +
        '<div class="saved-main"><span class="saved-type">' + esc(names[it.type] || "말") + '</span><div class="saved-label">' + esc(it.label) + "</div></div>" +
        '<div class="saved-tools"><button class="btn-mini" type="button" data-action="lookup" data-q="' + esc(it.q) + '">다시 보기</button>' +
        '<button class="btn-mini btn-mini-danger" type="button" data-action="unsave" data-key="' + esc(it.key) + '" aria-label="저장 지우기">🗑</button></div></div>';
    }).join("");
  }

  /* ---------------------------------------------------------------- 11. 화면 갱신 */
  var state = { tab: "home", current: null, lookupSeq: 0 };

  function $(sel) {
    if (typeof document === "undefined" || !document || !document.querySelector) return null;
    try { return document.querySelector(sel); } catch (e) { return null; }
  }
  function $$(sel) {
    if (typeof document === "undefined" || !document || !document.querySelectorAll) return [];
    try { return Array.prototype.slice.call(document.querySelectorAll(sel)); } catch (e) { return []; }
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    if (el.classList) el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (el.classList) el.classList.add("hidden"); }, 3600);
  }
  function hideGuard() {
    var g = $("#guard-card");
    if (g && g.classList) g.classList.add("hidden");
  }
  function showMicNote(html) {
    var n = $("#inapp-note");
    if (!n) return;
    if (n.classList) n.classList.remove("hidden");
    n.innerHTML = html;
  }
  function syncStarButtons() {
    var saved = loadSaved();
    $$('[data-action="save"]').forEach(function (btn) {
      var key = btn.getAttribute("data-key");
      var on = saved.some(function (x) { return x && x.key === key; });
      if (btn.classList) btn.classList.toggle("saved", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "★ 저장됨" : "☆ 저장";
    });
  }
  function renderRecent() {
    var card = $("#recent-card"), box = $("#recent-chips");
    if (!card || !box) return;
    var list = loadRecent();
    if (!list.length) { if (card.classList) card.classList.add("hidden"); return; }
    if (card.classList) card.classList.remove("hidden");
    box.innerHTML = list.slice(0, 8).map(function (x) { return chipBtn(x.label, x.q || x.label); }).join("");
  }
  function renderSaved() {
    var list = loadSaved();
    var box = $("#saved-list");
    if (box) box.innerHTML = savedListHTML(list);
    var count = $("#saved-count");
    if (count) count.textContent = String(list.length);
  }

  function buildSpeakText(res) {
    if (!res) return "";
    if (res.type === "word") {
      var e = res.entry;
      return e.word + ". " + e.easy + " 예를 들면, " + (e.examples[0] || "") + (e.examples[1] ? " " + e.examples[1] : "");
    }
    if (res.type === "phrase") {
      var p = res.entry;
      return p.phrase + ". " + p.easy + " 예를 들면, " + (p.examples[0] || "");
    }
    if (res.type === "split") {
      var parts = res.words.map(function (m) { return m.entry.word + ": " + m.entry.easy; });
      return res.sentence + ". 이 문장에는 어려운 낱말이 " + res.words.length + "개 있어. " + parts.join(" ");
    }
    if (res.type === "unknown") {
      return res.term + "를 찾아보는 중이야.";
    }
    return "";
  }
  function textForPart(res, part) {
    if (!res) return "";
    if (part === "all") return buildSpeakText(res);
    if (part === "title") return res.type === "word" ? res.entry.word : (res.entry ? res.entry.phrase : (res.term || ""));
    if (part === "easy") return res.entry ? res.entry.easy : "";
    if (part === "detail") return res.entry ? res.entry.detail : "";
    if (part === "metaphor") return res.entry ? res.entry.metaphor : "";
    if (part.indexOf("example:") === 0) {
      var i = parseInt(part.slice(8), 10);
      return res.entry && res.entry.examples ? (res.entry.examples[i] || "") : "";
    }
    if (part.indexOf("mini:") === 0) {
      var k = parseInt(part.slice(5), 10);
      var m = res.words && res.words[k];
      return m ? (m.entry.word + ". " + m.entry.easy + " 예를 들면, " + (m.entry.examples[0] || "")) : "";
    }
    return "";
  }

  function renderResult(res) {
    state.current = res;
    var area = $("#result-area");
    if (!area) return;
    if (!res || res.type === "empty") { area.innerHTML = ""; return; }
    hideGuard();
    var html = "";
    if (res.type === "word") html = wordCardHTML(res);
    else if (res.type === "phrase") html = phraseCardHTML(res);
    else if (res.type === "split") html = splitCardHTML(res);
    else if (res.type === "unknown") html = unknownCardHTML(res);
    area.innerHTML = html;
    syncStarButtons();
    // 외부 백과사전 조회가 필요한 경우
    if (res.type === "unknown") {
      var seq = ++state.lookupSeq;
      var term = res.term;
      fetchExternal(term, function (ext) {
        if (seq !== state.lookupSeq || !state.current || state.current.type !== "unknown" || state.current.term !== term) return;
        var card = $("#result-area .unknown-card");
        if (!card) return;
        var body = card.querySelector(".unknown-body");
        var badge = card.querySelector(".type-badge");
        if (ext && ext.lines && ext.lines.length) {
          if (badge) badge.textContent = "📚 " + ext.source + "에서 찾았어";
          if (body) body.innerHTML = '<p class="unknown-lead">내 사전에는 없는 낱말이라 <b>' + esc(ext.source) + "</b>에서 찾아봤어. 참고로 읽어 봐!</p>" +
            ext.lines.map(function (l) { return '<p class="unknown-line">' + esc(l) + "</p>"; }).join("") +
            '<p class="unknown-note">사전 설명이라 조금 어려울 수 있어. 어려운 말이 있으면 또 물어봐!</p>';
          state.current.external = ext;
        } else {
          var sug = suggestWords(term, 6);
          if (badge) badge.textContent = "🤔 아직 내 사전에 없는 낱말";
          if (body) body.innerHTML = '<p class="unknown-lead">‘' + esc(term) + "’은 아직 내 사전에 없어! 다른 낱말을 찾아보거나, 철자를 한 번 확인해 봐.</p>" +
            (sug.length ? '<p class="guard-sub">혹시 이 낱말을 찾았어?</p><div class="chip-row">' + sug.map(function (w) { return chipBtn(w, w); }).join("") + "</div>" : "") +
            '<p class="unknown-note">시험 보거나 공부하다 만난 말이면 선생님께도 물어보자! 😊</p>';
        }
      });
    }
  }

  function runLookup(raw) {
    var res = analyze(raw);
    var input = $("#q-input");
    if (input && res.type !== "empty" && res.original) input.value = res.original;

    if (res.type === "empty") {
      var area = $("#result-area");
      if (area) area.innerHTML = "";
      hideGuard();
      return res;
    }
    if (res.type === "guard") {
      state.current = res;
      var areaEl = $("#result-area");
      if (areaEl) areaEl.innerHTML = "";
      var g = $("#guard-card");
      if (g) {
        g.innerHTML = guardCardHTML(res);
        if (g.classList) g.classList.remove("hidden");
      }
      hideGuardIfAlreadyShown();
      return res;
    }
    renderResult(res);
    pushRecent(res);
    renderRecent();
    scrollToResult();
    return res;
  }
  function hideGuardIfAlreadyShown() { /* 자리 표시: 가드는 위에서 보여 준다 */ }
  function scrollToResult() {
    try {
      if (typeof window === "undefined" || !window.scrollTo) return;
      var area = $("#result-area");
      if (area && area.getBoundingClientRect && typeof window.requestAnimationFrame === "function") {
        var y = area.getBoundingClientRect().top + (window.pageYOffset || 0) - 84;
        if (y > 40) window.scrollTo({ top: y, behavior: "smooth" });
      }
    } catch (e) { /* ignore */ }
  }

  function switchTab(tab) {
    state.tab = tab === "saved" ? "saved" : "home";
    $$(".tab-panel").forEach(function (p) {
      if (p.id === "tab-saved") p.classList.toggle("active", state.tab === "saved");
      if (p.id === "tab-home") p.classList.toggle("active", state.tab === "home");
    });
    $$(".nav-btn").forEach(function (b) {
      var on = b.getAttribute("data-tab") === state.tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
    if (state.tab === "saved") renderSaved();
    try { if (window.scrollTo) window.scrollTo({ top: 0, behavior: "auto" }); } catch (e) {}
  }

  /* ---------------------------------------------------------------- 12. 이벤트 연결 */
  function handleClick(ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    var el = target.closest("[data-action]");
    if (el) {
      var action = el.getAttribute("data-action");
      if (action === "lookup") {
        var q = el.getAttribute("data-q") || "";
        if (q) { switchTab("home"); runLookup(q); }
        return;
      }
      if (action === "speak") {
        var part = el.getAttribute("data-part") || "all";
        var text = textForPart(state.current, part);
        var rate = part === "title" ? 0.85 : 0.95;
        if (text) speak(text, rate, el);
        return;
      }
      if (action === "save") {
        if (!state.current || !resultKey(state.current)) return;
        var nowSaved = toggleSaved(state.current);
        syncStarButtons();
        renderSaved();
        toast(nowSaved ? "⭐ 저장했어! ‘저장한 말’ 탭에서 다시 볼 수 있어." : "저장을 풀었어.");
        return;
      }
      if (action === "unsave") {
        var key = el.getAttribute("data-key");
        var list = loadSaved().filter(function (x) { return x && x.key !== key; });
        storageSet(KEY_SAVED, list);
        renderSaved(); syncStarButtons();
        toast("저장한 말에서 지웠어.");
        return;
      }
      return;
    }
    var nav = target.closest(".nav-btn");
    if (nav) { switchTab(nav.getAttribute("data-tab")); return; }
    var tabBtn = target.closest("[data-tab-btn]");
    if (tabBtn) { switchTab(tabBtn.getAttribute("data-tab-btn")); }
  }

  function initDom() {
    var quick = $("#quick-chips");
    if (quick) quick.innerHTML = QUICK_QUERIES.map(function (q) { return chipBtn(q, q); }).join("");

    var mic = $("#mic-btn");
    if (mic && mic.addEventListener) mic.addEventListener("click", function (e) { e.preventDefault(); toggleMic(); });

    var submit = $("#q-submit");
    if (submit && submit.addEventListener) submit.addEventListener("click", function () {
      var inp = $("#q-input");
      var v = inp ? inp.value : "";
      if (!v || !v.trim()) { toast("궁금한 낱말이나 문장을 먼저 적어 봐!"); return; }
      runLookup(v);
    });
    var input = $("#q-input");
    if (input && input.addEventListener) input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); var v = input.value; if (v && v.trim()) runLookup(v); }
    });

    var helpBtn = $("#help-btn");
    if (helpBtn && helpBtn.addEventListener) helpBtn.addEventListener("click", function () {
      var card = $("#help-card");
      if (card && card.classList) card.classList.toggle("hidden");
    });

    if (document.addEventListener) document.addEventListener("click", handleClick);

    if (inAppBrowser()) {
      showMicNote("지금은 앱 안 브라우저 같아요. 마이크가 잘 안 되면 오른쪽 위 <b>⋯</b> 메뉴에서 <b>‘Safari로 열기’</b> 또는 <b>‘Chrome으로 열기’</b>를 눌러 봐!");
    } else if (!recognitionSupported()) {
      showMicNote("이 브라우저에서는 마이크 말하기를 지원하지 않아요. <b>Safari</b>나 <b>Chrome</b>으로 열면 마이크가 잘 돼요! 아래 입력창에 직접 써도 돼.");
    }

    renderRecent();
    renderSaved();
    syncStarButtons();

    // 서비스 워커(PWA 오프라인 껍데기)
    try {
      if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
        navigator.serviceWorker.register("sw.js").catch(function () { /* ignore */ });
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------------------------------------------------------------- 13. 시작 & 테스트용 공개 */
  window.EasyWords = {
    analyze: analyze,
    lookup: runLookup,
    checkAnswerGuard: checkAnswerGuard,
    cleanQuery: stripQuestionTails,
    scanWords: scanWords,
    findExternal: fetchExternal,
    speak: speak,
    speechLog: function () { return speechLog.slice(); },
    speechTextFor: buildSpeakText,
    startRecognition: startRecognition,
    stopListening: stopListening,
    toggleMic: toggleMic,
    isListening: function () { return !!recognizer; },
    wordCount: WORDS.length,
    phraseCount: PHRASES.length,
    saved: loadSaved,
    recent: loadRecent,
    toggleSave: function () { return state.current ? toggleSaved(state.current) : false; },
    clearStorage: function () { storageSet(KEY_RECENT, []); storageSet(KEY_SAVED, []); renderRecent(); renderSaved(); },
    state: function () { return state; },
    _internals: { WORD_BY_KEY: WORD_BY_KEY, PHRASE_BY_KEY: PHRASE_BY_KEY, compact: compact, findWordExact: findWordExact, stripTrailingJosa: stripTrailingJosa }
  };

  if (typeof document !== "undefined" && document && typeof document.addEventListener === "function") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initDom);
    else initDom();
  }
})();

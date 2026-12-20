/* 품사 도우미 · 라이팅 미션 · 배지 데이터 */
(function () {
  window.GRAMMAR_HELP = [
    {
      id: "noun", emoji: "🏷️", title: "명사", en: "Noun",
      oneLine: "이름표! 사람·동물·물건·장소·생각에 붙이는 이름",
      metaphor: "세상 모든 것에 이름표를 붙인다고 생각해 봐. '강아지'에도, '학교'에도, '사랑'이라는 마음에도 이름표가 있지? 그게 바로 명사야.",
      points: [
        { h: "이럴 때 써요", items: ["누가인지, 무엇인지 말할 때", "a / an / the 같은 '모자'를 씌울 수 있어요 (a dog, an apple, the sun)", "여러 개면 끝에 -s / -es를 붙여요 (dog → dogs, box → boxes)"] },
        { h: "찾는 법", items: ["a, an, the, my, this 뒤에 오면 거의 명사!", "'~이/가, ~을/를'을 붙여 말이 되면 명사예요. '사과가 맛있어' → 사과 = 명사"] }
      ],
      examples: [["My dog is cute.", "내 강아지는 귀여워요. (dog = 명사)"], ["I eat an apple.", "나는 사과를 먹어요. (apple = 명사)"], ["The school is big.", "학교는 커요. (school = 명사)"]],
      findTip: "a / an / the 뒤에 있는 단어를 살펴봐. '이름표'가 붙은 단어가 명사야!",
      quiz: { q: "dog, run, happy 중에서 명사(이름표)는 무엇일까?", choices: ["dog", "run", "happy"], answer: "dog", why: "dog는 동물의 이름표! run은 동사, happy는 형용사야." }
    },
    {
      id: "verb", emoji: "🏃", title: "동사", en: "Verb",
      oneLine: "움직임과 상태를 알려 주는 말 — 문장의 심장!",
      metaphor: "동사는 문장의 심장이야. 심장이 뛰어야 문장이 살아나. '달리다, 먹다' 같은 움직임도 동사이고, '~이다, 있다, 좋아하다' 같은 상태와 마음도 동사야.",
      points: [
        { h: "이럴 때 써요", items: ["누가 무엇을 하는지 말할 때 (I run)", "어떤 상태인지 이어 줄 때 — be동사 am/is/are (I am happy)", "무엇을 좋아하는지 말할 때 (I like apples)"] },
        { h: "모양이 변해요", items: ["주어가 he / she / it이면 동사 끝에 -s / -es를 붙여요 (He plays, She goes)", "이미 지난 일이면 -ed를 붙이거나 과거 모양으로 바꿔요 (play → played, go → went)", "I 다음에는 am, you / we / they 다음에는 are, he / she / it 다음에는 is"] }
      ],
      examples: [["I run in the park.", "나는 공원에서 달려요. (run = 동사)"], ["She is my teacher.", "그녀는 내 선생님이에요. (is = 동사)"], ["He likes apples.", "그는 사과를 좋아해요. (likes = 동사, he라서 -s!)"]],
      findTip: "'~하다' 또는 '~이다'로 말이 되는지 확인해 봐. 주어 다음에 오는 말이 동사인 경우가 많아!",
      quiz: { q: "I ___ happy. 빈칸에 알맞은 be동사는?", choices: ["am", "is", "are"], answer: "am", why: "I 다음에는 am! you/we/they는 are, he/she/it은 is를 써요." }
    },
    {
      id: "adj", emoji: "🎨", title: "형용사", en: "Adjective",
      oneLine: "꾸미개! 명사의 색·크기·기분을 예쁘게 꾸며 주는 말",
      metaphor: "형용사는 명사에 입히는 예쁜 옷이야. '강아지'에게 '귀여운'이라는 옷을 입히면 '귀여운 강아지'가 돼. 한국어와 영어 둘 다 명사 앞에 옷을 입혀요.",
      points: [
        { h: "두 가지 자리", items: ["명사 앞에: a cute dog (귀여운 강아지)", "be동사 뒤에: The dog is cute. (강아지는 귀여워.)", "명사 뒤에 쓰면 안 돼요! 'a dog cute'는 어색해요."] },
        { h: "여러 가지 형용사", items: ["크기·모양: big, small, long, short, round", "색: red, blue, yellow, green, pink", "기분·성격: happy, sad, kind, brave, funny", "맛·느낌: delicious, sweet, hot, soft"] }
      ],
      examples: [["I have a big dog.", "나는 큰 개가 있어요. (big이 dog를 꾸며요)"], ["The cake is delicious.", "케이크가 맛있어요. (is 뒤에 온 형용사)"]],
      findTip: "명사 앞이나 be동사 뒤에서 '어떤, 어떤지'를 설명하는 단어를 찾아봐!",
      quiz: { q: "cute, apple, eat 중에서 형용사는 무엇일까?", choices: ["cute", "apple", "eat"], answer: "cute", why: "cute는 '귀여운'이라는 꾸밈말! apple은 명사, eat은 동사야." }
    },
    {
      id: "adv", emoji: "🧂", title: "부사", en: "Adverb",
      oneLine: "조미료! 동사·형용사·문장을 도와주는 말",
      metaphor: "부사는 요리에 뿌리는 조미료 같아. '달린다'에 '빠르게'를 뿌리면 '빠르게 달린다'가 되지. '아주(very)', '항상(always)', '여기(here)'도 모두 부사야.",
      points: [
        { h: "무엇을 꾸며요?", items: ["동사: He runs fast. (빠르게 달려요)", "형용사: very cute (아주 귀여운)", "언제·어디서: always, now, here, there"] },
        { h: "만드는 법", items: ["형용사 + -ly → 부사: quick → quickly, slow → slowly", "모양이 그대로인 부사도 있어요: fast, hard, early, late, well"] }
      ],
      examples: [["She sings well.", "그녀는 노래를 잘해요."], ["I always brush my teeth.", "나는 항상 이를 닦아요."]],
      findTip: "'어떻게, 얼마나, 언제, 어디서'를 알려 주는 말을 찾아봐. -ly로 끝나면 부사일 때가 많아!",
      quiz: { q: "quickly, quick, quickness 중에서 부사는?", choices: ["quickly", "quick", "quickness"], answer: "quickly", why: "-ly가 붙은 quickly가 '빠르게'를 알려 주는 부사야." }
    },
    {
      id: "prep", emoji: "🗺️", title: "전치사", en: "Preposition",
      oneLine: "위치·방향·시간을 알려 주는 작은 안내판",
      metaphor: "전치사는 지도 위의 작은 화살표·안내판이야. '안에(in)', '위에(on)', '~로(to)', '함께(with)'처럼 명사 앞에 서서 어디인지, 언제인지 알려 줘.",
      points: [
        { h: "in / on / at", items: ["in = 안에: in the box (상자 안), in the room (방 안), in May (5월)", "on = 표면 위에: on the desk (책상 위), on Monday (월요일에)", "at = 콕 찍은 한 지점·시각: at the bus stop (정류장에), at 7 o'clock (7시에)", "to = ~로(방향): go to school (학교에 가다)", "with = ~와 함께: with my friend (친구와 함께)"] },
        { h: "더 많은 전치사", items: ["under (~ 아래에), behind (~ 뒤에), between (~ 사이에)", "from (~에서), for (~를 위해), about (~에 대하여)", "after (~ 후에), before (~ 전에), into (~ 안으로)"] },
        { h: "영어는 전치사를 꼭 붙여요", items: ["한국어 '학교에 가요'에서 '에'가 전치사 to 역할을 해요.", "'go school'이 아니라 'go to school'! 'home'만 예외로 go home이에요."] }
      ],
      examples: [["The cat is in the box.", "고양이가 상자 안에 있어요."], ["The book is on the desk.", "책이 책상 위에 있어요."], ["I go to school at eight.", "나는 8시에 학교에 가요."], ["I play with my friend.", "나는 친구와 함께 놀아요."]],
      findTip: "명사 앞에 있는 짧은 단어 중 위치·방향·시간을 알려 주는 말을 찾아봐!",
      quiz: { q: "The book is ___ the desk. (책이 책상 '위에' 있어요) 빈칸에는?", choices: ["on", "in", "at"], answer: "on", why: "표면 위에 올려져 있으면 on! in은 안에, at은 한 지점이에요." }
    },
    {
      id: "particle", emoji: "🔗", title: "조사 → 영어 어순", en: "Korean Particle",
      oneLine: "한국어 조사(은·는, 이·가, 을·를, 에)는 영어에서 '순서'와 '전치사'로 바뀌어요!",
      metaphor: "한국어에는 명사 뒤에 붙는 작은 꼬리표(조사)가 있어. '사과를', '학교에'처럼. 그런데 영어에는 이런 꼬리표가 없어! 대신 **누가 하는지 맨 앞에 두고, 하는 일(동사)을 그다음에, 받는 것(목적어)을 그 뒤에** 놓는 '순서'로 같은 일을 해. 장소에는 in/on/at/to 같은 전치사 화살표를 붙여.",
      points: [
        { h: "조사 하나씩 바꿔 보기", items: ["은 / 는 (주제) → 주인공을 문장 맨 앞에! 나는 = I", "이 / 가 (주어) → 영어도 주어를 동사 앞에! 고양이가 = The cat", "을 / 를 (목적어) → 영어는 동사 뒤로 이동! 나는 사과를 먹어요 → I eat an apple (사과를 → eat 뒤)", "에 / 에서 (장소) → 전치사로! 학교에 가요 → go to school, 집에서 → at home, 상자 안에 → in the box", "와 / 과 / 하고 (함께) → with! 친구와 놀아요 → play with my friend", "의 (소유) → 's 또는 my/your! 엄마의 가방 → my mom's bag", "도 (또한) → too / also! 나도 좋아해 → I like it, too."] },
        { h: "가장 중요한 차이: 어순!", items: ["한국어: 나는(주어) + 학교에(장소) + 가요(동사) → 동사가 맨 끝!", "영어: I(주어) + go(동사) + to school(장소) → 동사가 주어 바로 뒤!", "'나는 학교에 가요'를 영어 순서로 바꾸면 I go to school!"] }
      ],
      examples: [["나는 사과를 먹어요. → I eat an apple.", "를 = 목적어가 동사 eat 뒤로 이동!"], ["고양이가 상자 안에 있어요. → The cat is in the box.", "이/가 = 주어 The cat, 안에 = in!"]],
      findTip: "영어 문장을 쓸 때는 먼저 '누가(주어)'를 맨 앞에, 그다음 '무엇을 하다(동사)', 그 뒤에 '무엇을/어디서/언제' 순서로 놓아 봐!",
      quiz: { q: "나는 학교에 가요. 를 영어 어순으로 바르게 만든 것은?", choices: ["I go to school.", "I to school go.", "School to I go."], answer: "I go to school.", why: "주어(I) → 동사(go) → 장소(to school) 순서! '에'는 to가 되어 장소 앞에 와요." }
    }
  ];

  window.BADGES = [
    { id: "first_sentence", emoji: "🎉", title: "첫 문장 완성", desc: "라이트 탭에서 첫 문장을 완성했어요", check: function (s) { return s.stats.sentences >= 1; } },
    { id: "self_fixer", emoji: "🛠️", title: "스스로 고쳐요", desc: "힌트를 보고 스스로 고쳐서 문장을 완성했어요", check: function (s) { return s.stats.selfFixed >= 1; } },
    { id: "perfect_writer", emoji: "🌟", title: "한 번에 통과", desc: "첫 확인에서 바로 통과한 문장 2개", check: function (s) { return s.stats.firstTry >= 2; } },
    { id: "sentence_5", emoji: "📚", title: "문장 수집가", desc: "문장 5개를 완성했어요", check: function (s) { return s.stats.sentences >= 5; } },
    { id: "sentence_10", emoji: "🏆", title: "문장 달인", desc: "문장 10개를 완성했어요", check: function (s) { return s.stats.sentences >= 10; } },
    { id: "adj_fairy", emoji: "🎨", title: "꾸밈 요정", desc: "형용사를 넣어 완성한 문장 3개", check: function (s) { return s.stats.adjSentences >= 3; } },
    { id: "prep_wizard", emoji: "🗺️", title: "장소 마법사", desc: "전치사를 넣어 완성한 문장 3개", check: function (s) { return s.stats.prepSentences >= 3; } },
    { id: "mission_3", emoji: "🚀", title: "미션 탐험가", desc: "라이팅 단계(미션)를 3개 완료했어요", check: function (s) { return s.stats.missionsCompleted >= 3; } },
    { id: "writer_level_3", emoji: "📗", title: "3단계 작가", desc: "라이팅 3단계까지 모두 클리어했어요", check: function (s) { return !!(s.writing && s.writing.clearedLevels && s.writing.clearedLevels.length >= 3); } },
    { id: "writer_level_5", emoji: "📘", title: "5단계 작가", desc: "라이팅 5단계까지 모두 클리어했어요", check: function (s) { return !!(s.writing && s.writing.clearedLevels && s.writing.clearedLevels.length >= 5); } },
    { id: "writer_level_10", emoji: "🏆", title: "10단계 라이팅 마스터", desc: "라이팅 10단계를 모두 클리어했어요", check: function (s) { return !!(s.writing && s.writing.clearedLevels && s.writing.clearedLevels.length >= 10); } },
    { id: "chat_hello", emoji: "👋", title: "첫 인사", desc: "릴리와 첫 대화를 나눴어요", check: function (s) { return !!(s.chat && s.chat.turns >= 1); } },
    { id: "chat_3min", emoji: "💬", title: "3분 대화 완성", desc: "릴리와 하루 3분 대화를 채웠어요", check: function (s) { return !!(s.chat && s.chat.stamps && s.chat.stamps.length >= 1); } },
    { id: "chat_streak3", emoji: "🔥", title: "3일 연속 수다", desc: "릴리와 3일 연속으로 대화했어요", check: function (s) { return !!(s.chat && s.chat.streak >= 3); } },
    { id: "word_spy", emoji: "🔍", title: "단어 탐정", desc: "단어를 10개 찾아봤어요", check: function (s) { return s.stats.lookups >= 10; } },
    { id: "pron_star", emoji: "🎤", title: "발음 스타", desc: "내 발음 체크를 3번 해 봤어요", check: function (s) { return s.stats.pronChecks >= 3; } },
    { id: "star_15", emoji: "⭐", title: "별 수집가", desc: "별을 15개 모았어요", check: function (s) { return s.stars >= 15; } },
    { id: "helper_reader", emoji: "📖", title: "품사 박사", desc: "품사 도우미 6가지를 모두 읽어 봤어요", check: function (s) { return Object.keys(s.helperViews || {}).length >= 6; } }
  ];

  /* 라이팅 미션 — 완성 문장은 넣지 않고, 품사별 재료 단어/표현만 칩으로 제공 */
  window.MISSIONS = [
    {
      id: "favorite", emoji: "💛", title: "내가 좋아하는 것", tense: "present",
      prompt: "내가 정말 좋아하는 것 한 가지를 영어로 소개해 봐!",
      questions: ["무엇을 정말 좋아해?", "왜 좋아해? 어떤 점이 좋아?", "언제 또는 어디서 좋아해?"],
      chips: {
        noun: [["I", "나는"], ["a book", "책"], ["a game", "게임"], ["a song", "노래"], ["pizza", "피자"], ["my bike", "내 자전거"], ["a robot", "로봇"]],
        verb: [["like", "좋아하다"], ["love", "아주 좋아하다"], ["enjoy", "즐기다"], ["play", "놀다/하다"], ["read", "읽다"], ["watch", "보다"]],
        adj: [["fun", "재미있는"], ["great", "대단한"], ["funny", "웃긴"], ["special", "특별한"], ["delicious", "맛있는"], ["cute", "귀여운"]],
        prep: [["every day", "매일"], ["after school", "방과 후에"], ["in my room", "내 방에서"], ["with my friend", "친구와 함께"]]
      }
    },
    {
      id: "family", emoji: "👨‍👩‍👧‍👦", title: "우리 가족 소개", tense: "present",
      prompt: "우리 가족 중 한 사람을 영어로 소개해 봐!",
      questions: ["누구를 소개할 거야?", "그분은 어떤 분이야?", "무엇을 잘하시거나 좋아하셔?"],
      chips: {
        noun: [["my mom", "우리 엄마"], ["my dad", "우리 아빠"], ["my sister", "내 자매"], ["my brother", "내 형제"], ["my grandmother", "우리 할머니"], ["my dog", "우리 강아지"]],
        verb: [["is", "~이다"], ["likes", "좋아하시다"], ["cooks", "요리하시다"], ["works", "일하시다"], ["plays", "놀다/하다"], ["helps", "도와주시다"]],
        adj: [["kind", "친절한"], ["funny", "웃긴"], ["busy", "바쁜"], ["tall", "키가 큰"], ["smart", "똑똑한"], ["strong", "힘센"]],
        prep: [["at home", "집에서"], ["every day", "매일"], ["with me", "나와 함께"], ["after work", "일이 끝나고"]]
      }
    },
    {
      id: "myroom", emoji: "🏠", title: "내 방과 우리 집", tense: "present",
      prompt: "내 방이나 우리 집의 물건 하나를 영어로 설명해 봐!",
      questions: ["무엇에 대해 말할 거야?", "그것은 어디에 있어?", "어떻게 생겼어?"],
      chips: {
        noun: [["my room", "내 방"], ["a bed", "침대"], ["a desk", "책상"], ["a window", "창문"], ["my dog", "우리 강아지"], ["a clock", "시계"]],
        verb: [["is", "~이다"], ["have", "가지다"], ["sit", "앉다"], ["sleep", "자다"], ["play", "놀다"], ["study", "공부하다"]],
        adj: [["big", "큰"], ["small", "작은"], ["clean", "깨끗한"], ["bright", "밝은"], ["soft", "부드러운"], ["cute", "귀여운"]],
        prep: [["on the desk", "책상 위에"], ["near the window", "창문 가까이에"], ["under the bed", "침대 아래에"], ["in my room", "내 방 안에"]]
      }
    },
    {
      id: "food", emoji: "🍕", title: "좋아하는 음식", tense: "present",
      prompt: "내가 좋아하는 음식 하나를 영어로 소개해 봐!",
      questions: ["무엇을 좋아해?", "맛이 어때?", "언제 누구와 먹어?"],
      chips: {
        noun: [["pizza", "피자"], ["ice cream", "아이스크림"], ["apples", "사과들"], ["bread", "빵"], ["soup", "수프"], ["chicken", "닭고기"]],
        verb: [["like", "좋아하다"], ["love", "아주 좋아하다"], ["eat", "먹다"], ["cook", "요리하다"], ["make", "만들다"], ["taste", "맛이 나다"]],
        adj: [["delicious", "맛있는"], ["sweet", "달콤한"], ["hot", "뜨거운"], ["spicy", "매운"], ["fresh", "신선한"], ["salty", "짠"]],
        prep: [["for lunch", "점심으로"], ["at home", "집에서"], ["every weekend", "주말마다"], ["with my family", "가족과 함께"]]
      }
    },
    {
      id: "animal", emoji: "🐶", title: "좋아하는 동물", tense: "present",
      prompt: "내가 좋아하는 동물 하나를 영어로 소개해 봐!",
      questions: ["어떤 동물을 좋아해?", "어떻게 생겼어?", "무엇을 잘해?"],
      chips: {
        noun: [["my dog", "우리 강아지"], ["a cat", "고양이"], ["rabbits", "토끼들"], ["an elephant", "코끼리"], ["birds", "새들"], ["a robot dog", "로봇 강아지"]],
        verb: [["like", "좋아하다"], ["love", "아주 좋아하다"], ["have", "가지다"], ["play", "놀다"], ["run", "달리다"], ["jump", "뛰다"]],
        adj: [["cute", "귀여운"], ["big", "큰"], ["small", "작은"], ["fast", "빠른"], ["strong", "힘센"], ["funny", "웃긴"]],
        prep: [["in the park", "공원에서"], ["at home", "집에서"], ["every day", "매일"], ["with my dog", "내 강아지와 함께"]]
      }
    },
    {
      id: "weekend", emoji: "🌈", title: "주말에 한 일", tense: "past",
      prompt: "지난 주말에 한 일을 영어로 써 봐! 이미 지난 일이야.",
      questions: ["누구와 무엇을 했어?", "어땠어?", "어디서 했어?"],
      chips: {
        noun: [["I", "나는"], ["my family", "우리 가족"], ["my friend", "내 친구"], ["a movie", "영화"], ["a book", "책"], ["my bike", "내 자전거"]],
        verb: [["played", "놀았다"], ["watched", "봤다"], ["went", "갔다"], ["ate", "먹었다"], ["read", "읽었다"], ["visited", "방문했다"], ["rode", "탔다"]],
        adj: [["fun", "재미있는"], ["happy", "행복한"], ["great", "대단한"], ["amazing", "놀라운"], ["delicious", "맛있는"], ["tired", "피곤한"]],
        prep: [["last Saturday", "지난 토요일에"], ["in the park", "공원에서"], ["at my grandma's house", "할머니 댁에서"], ["with my family", "가족과 함께"]]
      }
    },
    {
      id: "myday", emoji: "⏰", title: "나의 하루", tense: "present",
      prompt: "내 하루 중 한 가지 일을 영어로 소개해 봐!",
      questions: ["언제 무엇을 해?", "어떻게 해?", "그 일은 어때?"],
      chips: {
        noun: [["I", "나는"], ["my mom", "우리 엄마"], ["breakfast", "아침 식사"], ["school", "학교"], ["homework", "숙제"], ["my dog", "우리 강아지"]],
        verb: [["get up", "일어나다"], ["brush", "닦다"], ["eat", "먹다"], ["go", "가다"], ["study", "공부하다"], ["sleep", "자다"]],
        adj: [["early", "이른"], ["busy", "바쁜"], ["happy", "행복한"], ["tired", "피곤한"], ["good", "좋은"], ["fun", "재미있는"]],
        prep: [["at seven", "7시에"], ["in the morning", "아침에"], ["after school", "방과 후에"], ["at night", "밤에"]]
      }
    },
    {
      id: "weather", emoji: "☀️", title: "날씨와 옷", tense: "present",
      prompt: "오늘 날씨와 내가 입은 옷을 영어로 말해 봐!",
      questions: ["날씨는 어때?", "무엇을 입었어?", "그 옷은 어때?"],
      chips: {
        noun: [["today", "오늘"], ["the weather", "날씨"], ["the sun", "해"], ["the sky", "하늘"], ["a hat", "모자"], ["a coat", "코트"], ["my shoes", "내 신발"]],
        verb: [["is", "~이다"], ["wear", "입다"], ["like", "좋아하다"], ["see", "보다"], ["go", "가다"]],
        adj: [["hot", "뜨거운"], ["cold", "추운"], ["warm", "따뜻한"], ["cool", "시원한"], ["bright", "밝은"], ["new", "새로운"]],
        prep: [["today", "오늘"], ["in summer", "여름에는"], ["in winter", "겨울에는"], ["outside", "밖에서"]]
      }
    },
    {
      id: "friend", emoji: "👫", title: "가장 친한 친구", tense: "present",
      prompt: "가장 친한 친구를 영어로 소개해 봐!",
      questions: ["친구 이름은 뭐야?", "어떤 친구야?", "함께 무엇을 해?"],
      chips: {
        noun: [["my friend", "내 친구"], ["she", "그녀는"], ["he", "그는"], ["a game", "게임"], ["a book", "책"], ["soccer", "축구"]],
        verb: [["is", "~이다"], ["likes", "좋아하다"], ["plays", "놀다/하다"], ["reads", "읽다"], ["helps", "돕다"], ["laughs", "웃다"]],
        adj: [["kind", "친절한"], ["funny", "웃긴"], ["smart", "똑똑한"], ["cute", "귀여운"], ["brave", "용감한"], ["happy", "행복한"]],
        prep: [["with me", "나와 함께"], ["at school", "학교에서"], ["every day", "매일"], ["after class", "수업 후에"]]
      }
    },
    {
      id: "travel", emoji: "✈️", title: "가 보고 싶은 곳", tense: "present",
      prompt: "가 보고 싶은 곳과 거기서 하고 싶은 일을 영어로 써 봐!",
      questions: ["어디에 가고 싶어?", "거기서 무엇을 하고 싶어?", "왜 거기가 좋아?"],
      chips: {
        noun: [["I", "나는"], ["the beach", "바닷가"], ["the zoo", "동물원"], ["Jeju", "제주도"], ["the sea", "바다"], ["the mountain", "산"]],
        verb: [["want", "원하다"], ["go", "가다"], ["see", "보다"], ["swim", "수영하다"], ["play", "놀다"], ["visit", "방문하다"]],
        adj: [["beautiful", "아름다운"], ["big", "큰"], ["fun", "재미있는"], ["amazing", "놀라운"], ["warm", "따뜻한"], ["special", "특별한"]],
        prep: [["this summer", "이번 여름에"], ["with my family", "가족과 함께"], ["by plane", "비행기로"], ["in Jeju", "제주도에서"]]
      }
    },
    {
      id: "school", emoji: "🏫", title: "학교에서 제일 좋은 시간", tense: "present",
      prompt: "학교에서 내가 제일 좋아하는 시간을 영어로 소개해 봐!",
      questions: ["무엇을 제일 좋아해?", "왜 좋아해?", "언제 그래?"],
      chips: {
        noun: [["I", "나는"], ["my teacher", "우리 선생님"], ["my friends", "내 친구들"], ["English", "영어"], ["lunch", "점심"], ["the library", "도서관"]],
        verb: [["like", "좋아하다"], ["love", "아주 좋아하다"], ["study", "공부하다"], ["read", "읽다"], ["eat", "먹다"], ["play", "놀다"]],
        adj: [["fun", "재미있는"], ["easy", "쉬운"], ["hard", "어려운"], ["great", "대단한"], ["happy", "행복한"], ["special", "특별한"]],
        prep: [["at school", "학교에서"], ["in the library", "도서관에서"], ["after lunch", "점심 후에"], ["every Monday", "월요일마다"]]
      }
    },
    {
      id: "sport", emoji: "⚽", title: "좋아하는 운동과 놀이", tense: "present",
      prompt: "내가 좋아하는 운동이나 놀이를 영어로 소개해 봐!",
      questions: ["무엇을 좋아해?", "어디서 누구와 해?", "어때?"],
      chips: {
        noun: [["I", "나는"], ["my friends", "내 친구들"], ["soccer", "축구"], ["a bike", "자전거"], ["the ball", "공"], ["swimming", "수영"]],
        verb: [["play", "하다"], ["kick", "차다"], ["run", "달리다"], ["jump", "뛰다"], ["swim", "수영하다"], ["ride", "타다"]],
        adj: [["fast", "빠른"], ["fun", "재미있는"], ["strong", "힘센"], ["brave", "용감한"], ["happy", "행복한"], ["great", "대단한"]],
        prep: [["in the park", "공원에서"], ["every weekend", "주말마다"], ["with my friends", "친구들과 함께"], ["after school", "방과 후에"]]
      }
    }
  ];

  /* 품사가 무엇인지 초등 눈높이로 풀어 쓴 한 줄 설명 */
  window.POS_GLOSS = {
    noun: "사람·동물·물건·장소의 이름을 나타내는 말이에요.",
    verb: "움직임이나 상태를 나타내는 말이에요.",
    adj: "모양·색깔·기분·성격을 꾸며 주는 말이에요.",
    adv: "언제·어디서·어떻게·얼마나인지 꾸며 주는 말이에요.",
    prep: "위치·시간·방향을 이어 주는 말이에요. 우리말 조사(에·에서·로)와 비슷한 역할을 해요.",
    pron: "이름 대신 부르는 말이에요. 나, 너, 그것처럼요.",
    interj: "놀람·기쁨 같은 느낌을 나타내는 말이에요.",
    det: "명사 앞에서 '어떤 것인지'를 콕 정해 주는 말이에요. a, the, my처럼요.",
    conj: "단어와 단어, 문장과 문장을 이어 주는 말이에요.",
    other: "품사를 아직 모르는 낱말이에요."
  };

  /* 품사 라벨 — short는 '명사 (noun · 이름: 사람·사물·장소)'처럼 괄호 안에 늘 반복해 보여 주는 짧은 표기 */
  window.POS_LABELS = {
    noun: { ko: "명사", en: "Noun", emoji: "🏷️", short: "이름: 사람·사물·장소" },
    verb: { ko: "동사", en: "Verb", emoji: "🏃", short: "행동·움직임" },
    adj: { ko: "형용사", en: "Adjective", emoji: "🎨", short: "모습·상태 꾸밈" },
    adv: { ko: "부사", en: "Adverb", emoji: "🧂", short: "언제·어디·어떻게" },
    prep: { ko: "전치사·조사", en: "Preposition", emoji: "🗺️", short: "~에, ~에서, ~로" },
    pron: { ko: "대명사", en: "Pronoun", emoji: "🙋", short: "이름 대신 부름" },
    det: { ko: "한정사", en: "Determiner", emoji: "🎩", short: "명사 앞에서 정해 줌" },
    conj: { ko: "접속사", en: "Conjunction", emoji: "🔗", short: "말과 말을 이어 줌" },
    interj: { ko: "감탄사", en: "Interjection", emoji: "💬", short: "느낌·소리" },
    other: { ko: "낱말", en: "Word", emoji: "📘", short: "" }
  };
})();

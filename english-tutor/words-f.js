/* 내장 단어장 F — 초등·SR 3~4점대 고빈도 단어 보강 (형용사·명사·동사, 짧은 핵심 뜻) */
(function () {
  var N = function (ko, use, tip, ex) { return { pos: "noun", ko: ko, use: use, tip: tip, ex: ex || [] }; };
  var V = function (ko, use, tip, ex) { return { pos: "verb", ko: ko, use: use, tip: tip, ex: ex || [] }; };
  var A = function (ko, use, tip, ex) { return { pos: "adj", ko: ko, use: use, tip: tip, ex: ex || [] }; };

  var data = {
    /* ===== 형용사 ===== */
    "active": [
      A("활발한, 활동적인", "몸을 많이 움직이거나 잘 움직이는 것을 말해요.", "ac-tive, '액티브'. c는 'ㅋ' 소리, 끝은 살짝 '브'!", [["My dog is very active.", "우리 개는 아주 활발해요."]]),
      N("행동, 능동", "'하는 쪽'이라는 뜻으로 명사처럼 쓸 때가 있어요.", "형용사 active와 같은 철자! '~하는 쪽'이라는 이름으로도 써요.", [["the active voice", "능동태"]]),
    ],
    "passive": [A("수동적인, 가만히 있는", "스스로 움직이지 않고 가만히 있는 것을 말해요.", "pas-sive, '패시브'. active의 반대말이에요!", [["He is a passive boy.", "그는 수동적인 아이예요."]])],
    "positive": [A("긍정적인, 좋게 생각하는", "좋은 쪽으로 생각하고 말할 때 써요.", "pos-i-tive, '파지티브'. '좋아!' 하고 생각하는 마음!", [["She has a positive mind.", "그녀는 긍정적인 마음을 가졌어요."]])],
    "negative": [A("부정적인, 안 좋게 생각하는", "안 좋은 쪽으로 생각하거나 '아니'라고 말할 때 써요.", "neg-a-tive, '네거티브'. no에 가까운 마음이에요.", [["Don't be negative!", "부정적으로 생각하지 마!"]])],
    "creative": [A("창의적인, 기발한", "새로운 생각으로 무언가를 잘 만들 때 써요.", "cre-a-tive, '크리에이티브'. create(만들다) + ive!", [["She is a creative girl.", "그녀는 창의적인 아이예요."]])],
    "healthy": [A("건강한, 건강에 좋은", "몸이 튼튼하거나 몸에 좋은 것을 말해요.", "health(건강) + y → healthy. '헬씨'!", [["Fruit is healthy food.", "과일은 건강에 좋은 음식이에요."]])],
    "famous": [A("유명한, 이름난", "많은 사람이 아는 것을 말해요.", "fa-mous, '페이머스'. fame(명성)에서 왔어요.", [["He is a famous singer.", "그는 유명한 가수예요."]])],
    "popular": [A("인기 있는, 잘 알려진", "많은 사람이 좋아하는 것을 말해요.", "pop-u-lar, '파퓰러'. pop(인기)을 떠올려 봐!", [["This song is popular.", "이 노래는 인기 있어요."]])],
    "nervous": [A("긴장한, 떨리는", "시험이나 발표 앞에서 마음이 조마조마할 때 써요.", "ner-vous, '너버스'. 발표 전 두근두근한 기분!", [["I am nervous before the test.", "나는 시험 전에 긴장돼요."]])],
    "proud": [A("자랑스러운", "잘한 일이 기특하고 뿌듯할 때 써요.", "p-r-o-u-d, '프라우드'. be proud of = ~을 자랑스러워하다.", [["I am proud of my sister.", "나는 내 동생이 자랑스러워요."]])],
    "useful": [A("쓸모 있는, 유용한", "쓰기에 좋고 도움이 될 때 써요.", "use(쓰다) + ful(가득한) → 쓸모가 가득!", [["This map is useful.", "이 지도는 쓸모가 있어요."]])],
    "careful": [A("조심하는, 꼼꼼한", "다치지 않게 살피고 꼼꼼할 때 써요.", "care(돌봄) + ful. '케어풀'! be careful = 조심해!", [["Be careful on the stairs.", "계단에서 조심해."]])],
    "helpful": [A("도움이 되는, 친절한", "남을 잘 도와주는 것을 말해요.", "help(돕다) + ful(가득한) → 도움이 가득!", [["My brother is helpful.", "내 오빠는 잘 도와줘요."]])],
    "terrible": [A("끔찍한, 아주 나쁜", "아주 안 좋거나 무서운 것을 말해요.", "ter-ri-ble, '테러블'. r을 두 번 굴려요!", [["The weather is terrible.", "날씨가 끔찍해요."]])],
    "awesome": [A("멋진, 굉장한", "정말 멋지고 대단할 때 쓰는 칭찬 말이에요.", "awe(놀라움) + some. '어썸'! 놀랄 만큼 멋져요.", [["Your drawing is awesome!", "네 그림 정말 멋져!"]])],
    "afraid": [A("무서워하는, 두려운", "무섭거나 걱정될 때 써요. be afraid of로 많이 써요.", "a-fraid, '어프레이드'. 무서운 것을 만났을 때!", [["I am afraid of dogs.", "나는 개가 무서워요."]])],
    "enough": [A("충분한, 넉넉한", "더 필요 없을 만큼 있을 때 써요.", "e-nough, '이너프'. gh는 'ㅍ' 소리!", [["I have enough time.", "나는 시간이 충분해요."]])],
    "friendly": [A("친절한, 다정한", "웃으면서 잘 대해 주는 사람을 말해요.", "friend(친구) + ly → 친구 같은!", [["My teacher is friendly.", "우리 선생님은 다정해요."]])],
    "important": [A("중요한", "꼭 챙겨야 하는 것을 말해요.", "im-por-tant, '임포턴트'. 세 번 끊어 읽어요!", [["This is an important day.", "오늘은 중요한 날이에요."]])],
    "quick": [A("빠른, 재빠른", "움직임이 빠를 때 써요.", "q-u-i-c-k, '퀵'. quickly(빠르게)의 원래 말!", [["He is a quick runner.", "그는 빠른 달리기 선수예요."]])],

    /* ===== 명사 ===== */
    "energy": [N("기운, 에너지", "몸을 움직이게 하는 힘을 말해요.", "en-er-gy, '에너지'. 세 번 톡톡 끊어 읽어요!", [["I have a lot of energy.", "나는 기운이 넘쳐요."]])],
    "habit": [N("습관, 버릇", "자꾸 되풀이해서 몸에 밴 일을 말해요.", "hab-it, '해빗'. 매일 하는 일이 습관!", [["Reading is a good habit.", "독서는 좋은 습관이에요."]])],
    "hobby": [N("취미", "재미로 즐겨 하는 일을 말해요. 복수는 hobbies.", "hob-by, '하비'. y가 i로 바뀌어 hobbies!", [["My hobby is drawing.", "내 취미는 그림 그리기예요."]])],
    "idea": [N("생각, 아이디어", "머리에 떠오른 생각을 말해요.", "i-de-a, '아이디어'. '아이디어가 떠올랐어!'", [["That is a good idea.", "좋은 생각이야."]])],
    "reason": [N("이유, 까닭", "왜 그런지 알려 주는 것을 말해요.", "rea-son, '리즌'. why에 대한 대답!", [["Tell me the reason.", "이유를 알려 줘."]])],
    "result": [N("결과, 성적", "일이 끝난 뒤에 나온 것을 말해요.", "re-sult, '리절트'. 시험 결과, 경기 결과!", [["The result was great.", "결과가 아주 좋았어요."]])],
    "chance": [N("기회, 한 번의 가능성", "해 볼 수 있는 좋은 때를 말해요.", "ch-a-nce, '챈스'. ch는 'ㅊ' 소리!", [["Give me a chance!", "나에게 기회를 줘!"]])],
    "choice": [N("선택, 고른 것", "여럿 중에 고르는 일이나 고른 것을 말해요.", "ch-oice, '초이스'. choose(고르다)의 명사!", [["Make a good choice.", "좋은 선택을 해."]])],
    "memory": [N("기억, 추억", "마음속에 남아 있는 것을 말해요. 복수는 memories.", "mem-o-ry, '메모리'. 사진처럼 마음에 저장!", [["I have a happy memory.", "나는 행복한 기억이 있어요."]])],
    "secret": [N("비밀", "남에게 말하지 않는 것을 말해요.", "se-cret, '시크릿'. '쉿!' 비밀이에요.", [["Can you keep a secret?", "비밀 지킬 수 있어?"]])],
    "future": [N("미래, 앞으로 올 때", "아직 오지 않은 뒤의 시간을 말해요.", "fu-ture, '퓨처'. time machine으로 가는 곳!", [["I want to be a pilot in the future.", "나는 미래에 조종사가 되고 싶어요."]])],
    "nature": [N("자연", "산·강·나무처럼 사람이 만들지 않은 세상을 말해요.", "na-ture, '네이처'. 산과 바다가 모두 nature!", [["I love nature.", "나는 자연을 사랑해요."]])],
    "culture": [N("문화", "나라마다 다른 생활 방식과 생각을 말해요.", "cul-ture, '컬처'. 음식·옷·노래가 모두 문화!", [["I like Korean culture.", "나는 한국 문화를 좋아해요."]])],
    "planet": [N("행성, 별", "해 주위를 도는 큰 별을 말해요. 지구도 행성이에요.", "plan-et, '플래닛'. 우리는 지구라는 행성에 살아요.", [["Earth is our planet.", "지구는 우리의 행성이에요."]])],
    "project": [N("과제, 프로젝트", "여럿이 함께 오래 해서 끝내는 일을 말해요.", "proj-ect, '프로젝트'. j는 'ㅈ' 소리!", [["We made a robot project.", "우리는 로봇 과제를 만들었어요."]])],
    "promise": [N("약속, 다짐", "꼭 하겠다고 마음먹고 말한 것을 말해요.", "prom-ise, '프라미스'. 손가락 걸고 하는 약속!", [["Keep your promise.", "약속을 지켜."]]), V("약속하다", "꼭 하겠다고 다짐할 때 동사로 써요.", "I promise! = 약속해!", [["I promise to come early.", "나는 일찍 오기로 약속할게."]])],
    "respect": [N("존경, 존중", "소중하게 여기고 잘 대하는 마음을 말해요.", "re-spect, '리스펙트'. '존중'이라는 마음!", [["Show respect to your teacher.", "선생님을 존중해."]]), V("존경하다, 존중하다", "소중히 여길 때 동사로 써요.", "respect + 사람 = 그 사람을 존중하다.", [["I respect my grandmother.", "나는 할머니를 존경해요."]])],
    "air": [N("공기, (하늘) 공중", "우리가 숨쉬는 것을 말해요.", "a-i-r, '에어'. 보이지 않지만 꼭 필요해요!", [["The air is fresh.", "공기가 상쾌해요."]])],
    "art": [N("미술, 예술", "그림·조각처럼 아름답게 만드는 것을 말해요.", "a-r-t, '아트'. 미술 시간은 art class!", [["I like art class.", "나는 미술 시간을 좋아해요."]])],
    "child": [N("아이", "어린 사람을 말해요. 복수는 children.", "c-h-i-l-d, '차일드'. 복수 children은 꼭 외워!", [["The child is smiling.", "그 아이가 웃고 있어요."]])],
    "clothes": [N("옷, 의복", "입는 옷 전체를 말해요. 항상 복수로 써요.", "clothes는 '클로즈'. '옷'은 셀 수 없이 여러 벌!", [["I wash my clothes.", "나는 내 옷을 빨아요."]])],
    "example": [N("예, 모범", "설명을 도와주는 하나의 보기를 말해요.", "ex-am-ple, '이그잼플'. for example = 예를 들어!", [["Give me an example.", "예를 하나 들어 줘."]])],
    "forest": [N("숲", "나무가 많이 모여 있는 곳을 말해요.", "for-est, '포리스트'. 나무가 가득한 곳!", [["We walked in the forest.", "우리는 숲을 걸었어요."]])],
    "mistake": [N("실수, 틀린 것", "잘못한 것을 말해요.", "mis-take, '미스테이크'. take를 잘못(mis) 하면 실수!", [["I made a mistake.", "나는 실수를 했어요."]])],
    "problem": [N("문제, 골치 아픈 일", "풀어야 하거나 해결해야 할 일을 말해요.", "prob-lem, '프라블럼'. 수학 문제도 problem!", [["No problem!", "문제없어!"]])],
    "rule": [N("규칙, 규정", "지켜야 하는 약속을 말해요.", "r-u-l-e, '룰'. 교실 규칙은 class rules!", [["Follow the rules.", "규칙을 따라."]])],
    "sound": [N("소리", "귀로 들리는 것을 말해요.", "s-o-u-n-d, '사운드'. ou는 '아우' 소리!", [["I hear a sound.", "나는 소리가 들려요."]])],
    "space": [N("우주, 공간", "별과 행성이 있는 넓은 곳, 또는 빈 자리를 말해요.", "s-p-a-c-e, '스페이스'. 우주선은 spaceship!", [["I want to go to space.", "나는 우주에 가고 싶어요."]])],
    "team": [N("팀, 모둠", "함께 일하는 사람들의 모임을 말해요.", "t-e-a-m, '팀'. ea는 '이' 소리!", [["We are a good team.", "우리는 좋은 팀이에요."]])],
    "vacation": [N("방학, 휴가", "학교를 쉬는 긴 기간을 말해요.", "va-ca-tion, '베케이션'. 여름 방학 = summer vacation!", [["We go to Jeju on vacation.", "우리는 방학에 제주에 가요."]])],
    "voice": [N("목소리", "말하거나 노래할 때 나는 소리를 말해요.", "v-oice, '보이스'. v는 윗니를 아랫입술에 대고!", [["She has a nice voice.", "그녀는 목소리가 좋아요."]])],
    "way": [N("길, 방법", "가는 길이나 어떤 것을 하는 방법을 말해요.", "w-a-y, '웨이'. This way = 이쪽으로!", [["Show me the way.", "길을 알려 줘."]])],

    /* ===== 동사 ===== */
    "solve": [V("풀다, 해결하다", "문제나 수수께끼를 풀 때 써요.", "s-o-l-v-e, '솔브'. 수학 문제를 solve!", [["I can solve this problem.", "나는 이 문제를 풀 수 있어요."]])],
    "create": [V("만들다, 창조하다", "새로운 것을 처음 만들어 낼 때 써요.", "cre-ate, '크리에이트'. 없던 것을 새로 만들기!", [["We create a new game.", "우리는 새 놀이를 만들어요."]])],
    "decide": [V("정하다, 결정하다", "여럿 중에 하나를 고르기로 마음먹을 때 써요.", "de-cide, '디사이드'. c가 i 앞에서 'ㅅ' 소리!", [["I decide to run.", "나는 달리기로 정했어요."]])],
    "explain": [V("설명하다", "알아듣기 쉽게 풀어서 말할 때 써요.", "ex-plain, '익스플레인'. 자세히 알려 주기!", [["Please explain this word.", "이 단어를 설명해 줘."]])],
    "imagine": [V("상상하다", "머릿속에 그림을 그려 볼 때 써요.", "i-mag-ine, '이매진'. 마음속 그림을 그려 봐!", [["Imagine a big castle.", "커다란 성을 상상해 봐."]])],
    "improve": [V("좋아지게 하다, 나아지다", "더 잘하게 되거나 더 좋아질 때 써요.", "im-prove, '임프루브'. before보다 더 좋아지기!", [["I want to improve my English.", "나는 영어를 더 잘하고 싶어요."]])],
    "protect": [V("지키다, 보호하다", "위험에서 안전하게 지킬 때 써요.", "pro-tect, '프로텍트'. 안전하게 감싸 주기!", [["We protect the trees.", "우리는 나무를 지켜요."]])],
    "notice": [V("알아차리다, 눈에 띄다", "보고서도 모르고 있다가 알게 될 때 써요.", "no-tice, '노티스'. '어? 저게 뭐지?' 하고 보기!", [["I notice a small bird.", "나는 작은 새를 알아차렸어요."]])],
    "agree": [V("동의하다, 찬성하다", "'나도 그래' 하고 같은 생각일 때 써요.", "a-gree, '어그리'. 고개를 끄덕이며 '응!'", [["I agree with you.", "나는 네 말에 찬성해요."]])],
    "believe": [V("믿다", "정말이라고 생각할 때 써요.", "be-lieve, '빌리브'. 진짜라고 마음으로 믿기!", [["I believe you.", "나는 너를 믿어."]])],
    "support": [V("돕다, 지지하다", "옆에서 힘을 보태 줄 때 써요.", "sup-port, '서포트'. 뒤에서 받쳐 주기!", [["My family supports me.", "우리 가족은 나를 지지해요."]])],
    "prefer": [V("더 좋아하다", "둘 중에 하나를 더 좋아할 때 써요.", "pre-fer, '프리퍼'. prefer A to B = B보다 A를 더 좋아하다.", [["I prefer milk to juice.", "나는 주스보다 우유를 더 좋아해요."]])],
    "expect": [V("기대하다, 예상하다", "곧 일어날 것 같아 마음이 기다려질 때 써요.", "ex-pect, '익스펙트'. '와, 기대된다!'", [["I expect a good result.", "나는 좋은 결과를 기대해요."]])],
    "add": [V("더하다, 보태다", "수를 더하거나 하나를 보탤 때 써요.", "a-d-d, '애드'. 2 + 3처럼 plus로 더하기!", [["Add two apples.", "사과 두 개를 더해 봐."]])],
    "keep": [V("계속하다, 간직하다", "멈추지 않고 이어 하거나 잘 간직할 때 써요.", "k-e-e-p, '킵'. Keep going = 계속 가!", [["Keep your promise.", "약속을 꼭 지켜."]])],
    "save": [V("구하다, 모으다", "위험에서 구하거나 돈을 모을 때 써요.", "s-a-v-e, '세이브'. v는 윗니를 아랫입술에!", [["I save money for a bike.", "나는 자전거를 사려고 돈을 모아요."]])],
    "stay": [V("머무르다, 있다", "어떤 곳에 그대로 있을 때 써요.", "s-t-a-y, '스테이'. Stay here = 여기 있어!", [["Stay at home today.", "오늘은 집에 있어."]])],
    "understand": [V("이해하다, 알아듣다", "뜻을 알아들을 때 써요.", "un-der-stand, '언더스탠드'. stand under처럼 통째로!", [["I understand the question.", "나는 질문을 이해해요."]])],
    "worry": [V("걱정하다", "안 좋은 일이 생길까 봐 마음이 쓰일 때 써요.", "wor-ry, '워리'. Don't worry = 걱정하지 마!", [["Don't worry about the test.", "시험 걱정하지 마."]])],

    /* ===== 그 밖의 품사 ===== */
    "because": [{ pos: "conj", ko: "왜냐하면, ~때문에", use: "이유를 이어서 말할 때 써요.", tip: "be-cause, '비코즈'. why에 대한 대답!", ex: [["I am happy because it is my birthday.", "오늘은 내 생일이라서 행복해요."]] }],
    "ago": [{ pos: "adv", ko: "전에, ~전에", use: "지난 시간을 말할 때 뒤에 붙여요.", tip: "three days ago = 3일 전. ago는 항상 뒤에!", ex: [["I saw him two days ago.", "나는 이틀 전에 그를 봤어요."]] }],

    /* ===== v16: 문장 자리로 품사 구별하기 ===== */
    "goodwill": [
      N("선의, 좋은 마음", "아무 대가 없이 남을 돕거나 잘해 주려는 좋은 마음을 말해요. 주로 명사로만 써요.", "good(좋은) + will(마음·의지) → ‘좋은 마음’! 한 단어로 붙여 써요.", [["a goodwill gesture", "선의의 표시(몸짓)"], ["She helped us out of goodwill.", "그녀는 선의로 우리를 도왔어요."]])
    ],
    "gesture": [
      N("몸짓, 손짓, 표시", "손이나 몸을 움직여 뜻을 보이는 몸짓, 또는 마음을 나타내는 행동을 말해요. 'a goodwill gesture'처럼 ‘선의의 표시’라는 뜻으로도 써요.", "ges-ture, ‘제스처’. 손을 흔드는 몸짓을 떠올려 봐!", [["a misguided goodwill gesture", "선의였지만 방향이 틀어진 행동(몸짓)"], ["He made a friendly gesture.", "그는 친근한 몸짓을 했어요."]]),
      V("몸짓을 하다, 손짓으로 가리키다", "손이나 몸으로 ‘이쪽이야’ 하고 뜻을 보일 때 써요. 보통 gesture to / toward ~ 처럼 뒤에 to, toward가 와요.", "gesture(몸짓) + -d → gestured! He gestured to me. ‘그는 나에게 손짓했어요.’", [["He gestured to me.", "그는 나에게 손짓했어요."], ["She gestured toward the door.", "그녀는 문 쪽으로 손짓했어요."]])
    ],
    "misguided": [
      A("그릇된, 잘못된 방향의", "좋은 마음이었지만 생각이나 방법이 틀려서 일이 잘못될 때 써요.", "mis-(잘못) + guided(이끌린) → ‘잘못된 쪽으로 이끌린’!", [["a misguided goodwill gesture", "선의였지만 방향이 틀어진 행동"], ["His misguided plan failed.", "그의 그릇된 계획은 실패했어요."]])
    ]
  };
  window.WORD_DB = Object.assign(window.WORD_DB || {}, data);
})();

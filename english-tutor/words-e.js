/* 내장 단어장 E — 동화·동물원·감정 표현 자주 찾는 단어 (초등 보강) */
(function () {
  var N = function (ko, use, tip, ex) { return { pos: "noun", ko: ko, use: use, tip: tip, ex: ex || [] }; };
  var A = function (ko, use, tip, ex) { return { pos: "adj", ko: ko, use: use, tip: tip, ex: ex || [] }; };

  var data = {
    /* ===== 동물원·동물 ===== */
    "giraffe": [N("기린", "목이 아주 긴 동물 기린을 말할 때 써요.", "g-i-r-a-f-f-e, '지래프'. 긴 목을 두 번 늘리는 '프' 소리!", [["The giraffe has a long neck.", "기린은 목이 길어요."]])],
    "kangaroo": [N("캥거루", "배 주머니에 아기를 넣고 다니는 캥거루를 말해요.", "kan-ga-roo, '캥거루'. '캥' 하고 뛰는 소리를 기억해!", [["A kangaroo can jump very high.", "캥거루는 아주 높이 뛸 수 있어요."]])],
    "dinosaur": [N("공룡", "아주 오래전에 살았던 공룡을 말해요.", "di-no-saur, '다이너소어'. 공룡 발자국을 떠올려 봐! 🦕", [["The dinosaur was very big.", "그 공룡은 아주 컸어요."]])],
    "penguin": [N("펭귄", "남극에 사는 펭귄을 말해요.", "pen-guin, '펭귄'. 뒤에 '구인'이 아니라 '귄' 소리!", [["A penguin cannot fly.", "펭귄은 날 수 없어요."]])],
    "dolphin": [N("돌고래", "바다에서 뛰어노는 돌고래를 말해요.", "dol-phin, '돌핀'. ph는 'ㅍ' 소리예요!", [["The dolphin jumps out of the water.", "돌고래가 물 밖으로 뛰어올라요."]])],
    "crocodile": [N("악어", "이빨이 날카로운 악어를 말해요.", "croc-o-dile, '크로커다일'. 세 번 톡톡 끊어 읽어요!", [["The crocodile has sharp teeth.", "악어는 날카로운 이빨이 있어요."]])],

    /* ===== 동화·상상 속 ===== */
    "dragon": [N("용", "동화에 나오는 불을 뿜는 용을 말해요.", "drag-on, '드래곤'. 입에서 불이 나오는 모습을 떠올려! 🐉", [["The dragon can fly.", "그 용은 날 수 있어요."]])],
    "unicorn": [N("유니콘(이마에 뿔이 하나 있는 말)", "동화 속 뿔 하나 달린 말을 말해요.", "uni(하나)+corn(뿔) — 뿔이 하나면 유니콘! 🦄", [["The unicorn is white.", "그 유니콘은 하얘요."]])],
    "monster": [N("괴물", "무섭게 생긴 괴물이나 이야기 속 괴물을 말해요.", "mon-ster, '몬스터'. 두 번 끊어 읽어요!", [["The monster is friendly.", "그 괴물은 친절해요."]])],
    "ghost": [N("유령", "밤에 나타나는 유령 이야기를 할 때 써요.", "g-h-o-s-t, '고스트'. gh는 'ㄱ' 소리만 나요!", [["The ghost says boo!", "유령이 '부!' 하고 소리쳐요."]])],
    "witch": [N("마녀", "빗자루를 타는 마녀 이야기를 할 때 써요.", "w-i-t-c-h, '위치'. tch는 'ㅊ' 소리!", [["The witch has a magic hat.", "마녀는 마법 모자를 쓰고 있어요."]])],
    "magic": [N("마법", "마술이나 마법을 말할 때 써요.", "ma-gic, '매직'. g가 i 앞에서 'ㅈ' 소리!", [["She can do magic.", "그녀는 마법을 부릴 수 있어요."]])],
    "castle": [N("성", "왕과 공주가 사는 성을 말해요.", "cas-tle, '캐슬'. 가운데 t는 소리 내지 않아요!", [["The castle is on the hill.", "성은 언덕 위에 있어요."]])],
    "princess": [N("공주", "왕의 딸인 공주를 말해요.", "prin-cess, '프린세스'. c가 e 앞에서 'ㅅ' 소리!", [["The princess has a crown.", "공주는 왕관을 쓰고 있어요."]])],
    "superhero": [N("슈퍼히어로(영웅)", "힘을 써서 사람을 돕는 영웅을 말해요.", "super(아주)+hero(영웅) — 아주 힘센 영웅!", [["My dad is my superhero.", "우리 아빠는 내 슈퍼히어로예요."]])],
    "alien": [N("외계인", "다른 별에서 온 외계인을 말해요.", "a-li-en, '에일리언'. 세 번 끊어 읽어요!", [["The alien has three eyes.", "그 외계인은 눈이 세 개예요."]])],
    "rocket": [N("로켓", "하늘로 솟아오르는 로켓을 말해요.", "rock-et, '로킷'. 끝의 t를 짧게! 🚀", [["The rocket goes to space.", "로켓이 우주로 날아가요."]])],
    "spaceship": [N("우주선", "우주를 여행하는 우주선을 말해요.", "space(우주)+ship(배) — 우주에 뜬 배!", [["The spaceship is very fast.", "우주선은 아주 빨라요."]])],

    /* ===== 기분·성격 ===== */
    "exciting": [A("신 나는, 흥미진진한", "재미있고 가슴 설레는 일을 말할 때 써요.", "ex-cit-ing, '익사이팅'. c는 'ㅅ' 소리!", [["The game is exciting.", "그 경기는 신 나요."]])],
    "excited": [A("신이 난", "내가 신이 났을 때 써요. exciting은 일이 신 나는 것!", "I am excited. / The trip is exciting. — 나는 신 나고, 여행은 신 나게 해요.", [["I am excited about the trip.", "나는 여행이 기대돼요."]])],
    "interesting": [A("재미있는, 흥미로운", "궁금증이 생기는 재미있는 것을 말할 때 써요.", "in-ter-est-ing, 네 번 끊어 읽어요. '인터레스팅'!", [["This book is interesting.", "이 책은 재미있어요."]])],
    "boring": [A("지루한", "재미없고 심심한 것을 말할 때 써요.", "bor-ing, '보링'. 끝의 ng는 콧소리 'ㅇ'!", [["The movie is boring.", "그 영화는 지루해요."]])],
    "curious": [A("궁금한, 호기심 많은", "무언가 알고 싶어 하는 마음을 말할 때 써요.", "cu-ri-ous, '큐리어스'. '큐' 소리로 시작!", [["I am curious about space.", "나는 우주가 궁금해요."]])],
    "scared": [A("무서운, 겁먹은", "무서워서 겁이 났을 때 써요.", "s-c-a-r-e-d, '스케어드'. scared는 내가 무서운 것, scary는 무서운 대상!", [["I am scared of the dark.", "나는 어둠이 무서워요."]])],
    "clever": [A("영리한, 재치 있는", "머리가 잘 돌아가는 친구를 칭찬할 때 써요.", "clev-er, '클레버'. 두 번 끊어 읽어요!", [["The clever fox ran away.", "영리한 여우가 도망갔어요."]])],
    "polite": [A("예의 바른", "인사를 잘하고 공손한 사람을 말할 때 써요.", "po-lite, '펄라이트'. '폴라이트'가 아니에요!", [["He is polite to everyone.", "그는 모두에게 예의 바르게 말해요."]])],
    "lazy": [A("게으른", "일하기 싫어하고 늘어지는 모습을 말할 때 써요.", "la-zy, '레이지'. 복수형 만들 때는 y가 i로!", [["The lazy cat sleeps all day.", "게으른 고양이는 하루 종일 자요."]])],
    "noisy": [A("시끄러운", "소리가 크고 떠들썩한 곳을 말할 때 써요.", "noi-sy, '노이지'. '노이지'처럼 이어 읽어요!", [["The classroom is noisy.", "교실이 시끄러워요."]])],
    "crowded": [A("붐비는", "사람이 많이 모여 빽빽한 곳을 말할 때 써요.", "crowd-ed, '크라우디드'. 세 번 끊어 읽어요!", [["The bus is crowded.", "버스가 붐벼요."]])],
    "huge": [A("거대한, 아주 큰", "아주아주 큰 것을 말할 때 써요.", "h-u-g-e, '휴즈'. e는 소리가 나지 않아요!", [["An elephant is huge.", "코끼리는 거대해요."]])],
    "tiny": [A("아주 작은", "손톱만큼 작은 것을 말할 때 써요.", "ti-ny, '타이니'. '타이니'처럼 이어 읽어요!", [["The ant is tiny.", "개미는 아주 작아요."]])],
    "freezing": [A("몹시 추운, 얼어붙을 듯한", "겨울에 아주 추운 날씨를 말할 때 써요.", "freez-ing, '프리징'. freeze(얼다)+ing!", [["It is freezing today.", "오늘은 몹시 추워요."]])]
  };
  window.WORD_DB = Object.assign(window.WORD_DB || {}, data);
})();

/* 라이팅 10단계 — 난이도 순(1단계 → 10단계) 문장 만들기 질문
   - steps: 문장을 이루는 품사/구조의 순서. 힌트와 "틀렸을 때 순서 힌트"의 재료가 됩니다.
       alts: ["..."]      → 이 낱말(또는 표현)이 있으면 그 칸이 채워진 것
       vkind: "base"      → 동사원형 / "s" 3인칭 -s / "past" 과거 / "ing" -ing / "pp"
       be: true           → be동사(am·is·are·was·were)
       anyVerb: true      → 아무 동사(be동사 포함)
       adj: true          → 아무 형용사
       optional: true     → 있어도 좋고 없어도 되는 칸
       order: false       → 위치가 자유로운 칸(시간·빈도 표현 등)
   - hints: [힌트 1(순서·구조), 힌트 2(문법 단서·빈칸 슬롯)] — 완성 문장은 절대 넣지 않습니다.
   - samples: 채점 테스트용 모범 문장(화면에는 보여 주지 않음) */
(function () {
  window.WRITING_LEVELS = [
    {
      id: 1, emoji: "🌱", title: "아주 쉬운 문장",
      focus: "I / You + 동사 · This is a + 명사",
      desc: "주인공(주어)과 동사만으로 짧은 문장을 만들어 봐!",
      sr: "SR 3.3~3.4",
      questions: [
        {
          id: "1-1",
          prompt: "‘나는 달려.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" }
          ],
          hints: [
            "여기에서는 먼저 주어(누가)가 오고, 그다음에 동사(행동·움직임)가 와요. 지금 하는 일이니까 동사는 기본 모양 그대로 써요.",
            "주어 ‘I’ 다음에 ‘달리다’라는 뜻의 동사원형이 와요. 슬롯: I + ___ . 문장 끝에 마침표(.)도 잊지 마!"
          ],
          samples: ["I run."]
        },
        {
          id: "1-2",
          prompt: "‘너는 점프해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["you"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" }
          ],
          hints: [
            "여기에서는 먼저 주어(누가)가 오고, 그다음에 동사(행동·움직임)가 와요. 영어는 ‘너는’을 맨 앞에 두고 바로 동사를 써요.",
            "주어 ‘You’ 다음에 ‘점프하다’라는 뜻의 동사원형이 와요. 슬롯: You + ___ ."
          ],
          samples: ["You jump."]
        },
        {
          id: "1-3",
          prompt: "‘이것은 사과예요.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "이것", alts: ["this"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "명사", gloss: "이름", alts: ["an apple"] }
          ],
          hints: [
            "여기에서는 먼저 주어(이것)가 오고, 그다음에 be동사(~이다), 마지막으로 명사(이름)가 와요. ‘이것은 ~예요’는 This is + 명사 순서야.",
            "사과 한 개는 명사 앞에 a가 아니라 an을 붙여요(apple은 모음 소리로 시작!). 슬롯: This is ___ apple."
          ],
          samples: ["This is an apple."]
        },
        {
          id: "1-4",
          prompt: "‘이것은 강아지예요.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "이것", alts: ["this"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "명사", gloss: "이름", alts: ["a dog"] }
          ],
          hints: [
            "여기에서는 먼저 주어(이것) → be동사(~이다) → 명사(이름) 순서로 써요. 명사 앞에는 a 또는 an을 붙여요.",
            "강아지 한 마리예요. 강아지는 a dog라고 해요. 슬롯: This is ___ dog."
          ],
          samples: ["This is a dog."]
        }
      ]
    },
    {
      id: 2, emoji: "😊", title: "be동사 + 형용사",
      focus: "am / is / are + 형용사 (기분·모습 설명)",
      desc: "누가 어떤지 형용사로 꾸며 주는 문장이야!",
      sr: "SR 3.4",
      questions: [
        {
          id: "2-1",
          prompt: "‘나는 행복해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "be동사", gloss: "~이다", be: true },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", adj: true }
          ],
          hints: [
            "여기에서는 먼저 주어(누가)가 오고, 그다음에 be동사(~이다), 마지막으로 형용사(꾸며주는 말)가 와요.",
            "주인공이 ‘I’일 때 be동사는 am! ‘행복한’은 happy예요. 슬롯: I ___ happy."
          ],
          samples: ["I am happy."]
        },
        {
          id: "2-2",
          prompt: "‘그녀는 친절해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["she"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", adj: true }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 형용사(꾸며주는 말) 순서로 써 보세요. 형용사는 be동사 뒤에 와요.",
            "주인공이 한 사람(he/she/it)일 때 be동사는 is! ‘친절한’은 kind예요. 슬롯: She ___ ___ ."
          ],
          samples: ["She is kind."]
        },
        {
          id: "2-3",
          prompt: "‘그 강아지는 귀여워.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the dog"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", adj: true }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 형용사(꾸며주는 말) 순서로 써 보세요. ‘그 강아지’처럼 하나를 콕 집을 때는 명사 앞에 the를 붙여요.",
            "주인공이 ‘the dog’(한 마리)라서 be동사는 is! ‘귀여운’은 cute예요. 슬롯: The dog ___ cute."
          ],
          samples: ["The dog is cute."]
        },
        {
          id: "2-4",
          prompt: "‘우리는 배고파.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["we"] },
            { pos: "be동사", gloss: "~이다", alts: ["are"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", adj: true }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 형용사(꾸며주는 말) 순서로 써 보세요. 주인공이 여러 명이면 be동사가 달라져요.",
            "주인공이 여러 명(we/you/they)일 때 be동사는 are! ‘배고픈’은 hungry예요. 슬롯: We ___ hungry."
          ],
          samples: ["We are hungry."]
        }
      ]
    },
    {
      id: 3, emoji: "🍎", title: "주어 + 동사 + 목적어",
      focus: "좋아하는 것·하고 싶은 것 말하기",
      desc: "‘무엇을 좋아해·해’를 영어 순서로 말해 봐!",
      sr: "SR 3.5",
      questions: [
        {
          id: "3-1",
          prompt: "‘나는 사과를 좋아해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["apples", "an apple"] }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 동사(행동) → 목적어(무엇을) 순서로 써요. 한국어는 ‘사과를 좋아해’지만 영어는 동사 다음에 목적어가 와요!",
            "‘좋아하다’는 like예요. 사과가 여러 개면 apples, 하나면 an apple! 슬롯: I like ___ ."
          ],
          samples: ["I like apples.", "I like an apple."]
        },
        {
          id: "3-2",
          prompt: "‘그는 축구를 좋아해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["he"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "s" },
            { pos: "목적어", gloss: "무엇을", alts: ["soccer", "football"] }
          ],
          hints: [
            "주어(누가) → 동사(행동) → 목적어(무엇을) 순서로 써 보세요. 주어가 ‘he’처럼 한 사람일 때는 동사 모양이 조금 바뀌어요.",
            "주어가 ‘he’이면 like 끝에 -s를 붙여요. ‘축구’는 soccer예요. 슬롯: He ___ soccer."
          ],
          samples: ["He likes soccer."]
        },
        {
          id: "3-3",
          prompt: "‘나는 물을 마셔.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["water"] }
          ],
          hints: [
            "주어(누가) → 동사(행동) → 목적어(무엇을) 순서로 써 보세요.",
            "‘마시다’는 drink예요. 슬롯: I ___ water."
          ],
          samples: ["I drink water."]
        },
        {
          id: "3-4",
          prompt: "‘그녀는 책을 읽어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["she"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "s" },
            { pos: "목적어", gloss: "무엇을", alts: ["a book", "books", "the book"] }
          ],
          hints: [
            "주어(누가) → 동사(행동) → 목적어(무엇을) 순서로 써 보세요. 주어가 ‘she’라서 동사 끝이 바뀌어요.",
            "주어가 ‘she’이면 read 끝에 -s를 붙여요. 슬롯: She ___ a book."
          ],
          samples: ["She reads a book.", "She reads books."]
        }
      ]
    },
    {
      id: 4, emoji: "🗺️", title: "전치사·위치",
      focus: "in · on · under · next to",
      desc: "어디에 있는지 전치사로 알려 줘!",
      sr: "SR 3.6",
      questions: [
        {
          id: "4-1",
          prompt: "‘고양이는 상자 안에 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the cat"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "전치사", gloss: "위치·관계", alts: ["in"] },
            { pos: "명사", gloss: "이름", alts: ["the box"] }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → be동사(~이다) → 전치사(위치) → 명사(이름) 순서로 써요. 전치사는 명사 앞에 서서 위치를 알려 줘요.",
            "‘안에’는 in! 슬롯: The cat is ___ the box."
          ],
          samples: ["The cat is in the box."]
        },
        {
          id: "4-2",
          prompt: "‘책은 책상 위에 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the book"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "전치사", gloss: "위치·관계", alts: ["on"] },
            { pos: "명사", gloss: "이름", alts: ["the desk"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 전치사(위치) → 명사(이름) 순서로 써 보세요.",
            "표면 위에 올려져 있으면 on! 슬롯: The book is ___ the desk."
          ],
          samples: ["The book is on the desk."]
        },
        {
          id: "4-3",
          prompt: "‘공은 침대 아래에 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the ball"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "전치사", gloss: "위치·관계", alts: ["under"] },
            { pos: "명사", gloss: "이름", alts: ["the bed"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 전치사(위치) → 명사(이름) 순서로 써 보세요.",
            "‘아래에’는 under! 슬롯: The ball is ___ the bed."
          ],
          samples: ["The ball is under the bed."]
        },
        {
          id: "4-4",
          prompt: "‘우리 집은 학교 옆에 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["my house", "my home", "our house", "our home"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "전치사", gloss: "위치·관계", alts: ["next to"] },
            { pos: "명사", gloss: "이름", alts: ["the school", "school"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 전치사(위치) → 명사(이름) 순서로 써요. ‘옆에’는 두 낱말을 붙여 쓰는 전치사예요.",
            "‘~ 옆에’는 next to! ‘우리 집’은 my house예요. 슬롯: My house is ___ ___ the school."
          ],
          samples: ["My house is next to the school.", "My home is next to the school."]
        }
      ]
    },
    {
      id: 5, emoji: "🏃", title: "현재진행형",
      focus: "be동사 + 동사-ing (지금 하고 있어)",
      desc: "지금 하고 있는 일을 말해 봐!",
      sr: "SR 3.7",
      questions: [
        {
          id: "5-1",
          prompt: "‘나는 지금 공부하고 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "be동사", gloss: "~이다", alts: ["am"] },
            { pos: "동사-ing", gloss: "지금 하고 있는 중", vkind: "ing" },
            { pos: "부사", gloss: "언제", alts: ["now"], optional: true, order: false }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → be동사(am/is/are) → 동사-ing(지금 하고 있는 중) 순서로 써요. ‘지금 하고 있어’는 be동사와 -ing 동사를 함께 써요.",
            "‘공부하다’ study 끝에 -ing를 붙여요. ‘지금’은 now예요. 슬롯: I ___ ___ now."
          ],
          samples: ["I am studying now.", "I am studying."]
        },
        {
          id: "5-2",
          prompt: "‘그는 축구를 하고 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["he"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "동사-ing", gloss: "지금 하고 있는 중", vkind: "ing" },
            { pos: "목적어", gloss: "무엇을", alts: ["soccer", "football"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 동사-ing → 목적어(무엇을) 순서로 써요.",
            "주어가 ‘he’라서 be동사는 is! ‘하다’ play 끝에 -ing를 붙여요. 슬롯: He is ___ soccer."
          ],
          samples: ["He is playing soccer."]
        },
        {
          id: "5-3",
          prompt: "‘그녀는 책을 읽고 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["she"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "동사-ing", gloss: "지금 하고 있는 중", vkind: "ing" },
            { pos: "목적어", gloss: "무엇을", alts: ["a book", "books", "the book"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 동사-ing → 목적어(무엇을) 순서로 써요.",
            "read 끝에 -ing를 붙여요. 슬롯: She is ___ a book."
          ],
          samples: ["She is reading a book."]
        },
        {
          id: "5-4",
          prompt: "‘우리는 공원에서 달리고 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["we"] },
            { pos: "be동사", gloss: "~이다", alts: ["are"] },
            { pos: "동사-ing", gloss: "지금 하고 있는 중", vkind: "ing" },
            { pos: "전치사", gloss: "위치·관계", alts: ["in"] },
            { pos: "명사", gloss: "이름", alts: ["the park"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 동사-ing → 전치사(장소) → 명사 순서로 써요.",
            "주어가 ‘we’라서 be동사는 are! run에 -ing를 붙일 때는 마지막 글자를 한 번 더 써요. 슬롯: We are ___ in the park."
          ],
          samples: ["We are running in the park."]
        }
      ]
    },
    {
      id: 6, emoji: "🪄", title: "조동사 can · will · should",
      focus: "조동사 + 동사원형",
      desc: "할 수 있는 일·할 일·해야 할 일을 말해 봐!",
      sr: "SR 3.8",
      questions: [
        {
          id: "6-1",
          prompt: "‘나는 수영할 수 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "조동사", gloss: "할 수 있어·할 거야", alts: ["can"] },
            { pos: "동사원형", gloss: "행동·움직임", vkind: "base" }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 조동사(can/will/should) → 동사원형 순서로 써요. 조동사 다음의 동사는 항상 기본 모양이야!",
            "‘~할 수 있어’는 can! ‘수영하다’는 swim이에요. 슬롯: I can ___ ."
          ],
          samples: ["I can swim."]
        },
        {
          id: "6-2",
          prompt: "‘나는 내일 공부할 거야.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "조동사", gloss: "할 수 있어·할 거야", alts: ["will"] },
            { pos: "동사원형", gloss: "행동·움직임", vkind: "base" },
            { pos: "시간", gloss: "언제", alts: ["tomorrow"], optional: true, order: false }
          ],
          hints: [
            "주어(누가) → 조동사(will) → 동사원형 → 시간(언제) 순서로 써요. 조동사 다음에는 동사원형이 와요.",
            "‘~할 거야’는 will! ‘내일’은 tomorrow예요. 슬롯: I will ___ tomorrow."
          ],
          samples: ["I will study tomorrow."]
        },
        {
          id: "6-3",
          prompt: "‘너는 이를 닦아야 해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["you"] },
            { pos: "조동사", gloss: "할 수 있어·할 거야", alts: ["should"] },
            { pos: "동사원형", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["your teeth"] }
          ],
          hints: [
            "주어(누가) → 조동사(should) → 동사원형 → 목적어(무엇을) 순서로 써요. ‘~해야 해’는 should!",
            "‘이를 닦다’는 brush your teeth예요. 슬롯: You should ___ your teeth."
          ],
          samples: ["You should brush your teeth."]
        },
        {
          id: "6-4",
          prompt: "‘그는 자전거를 탈 수 있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["he"] },
            { pos: "조동사", gloss: "할 수 있어·할 거야", alts: ["can"] },
            { pos: "동사원형", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["a bike", "his bike", "the bike"] }
          ],
          hints: [
            "주어(누가) → 조동사(can) → 동사원형 → 목적어(무엇을) 순서로 써요. 조동사 다음이니까 동사에 -s를 붙이지 않아요!",
            "‘타다’는 ride예요. 슬롯: He can ___ a bike."
          ],
          samples: ["He can ride a bike."]
        }
      ]
    },
    {
      id: 7, emoji: "⏳", title: "과거 시제",
      focus: "규칙 동사(-ed) · 불규칙 과거 동사",
      desc: "이미 지난 일을 과거 동사로 말해 봐!",
      sr: "SR 4.0",
      questions: [
        {
          id: "7-1",
          prompt: "‘나는 어제 공원에서 놀았어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "과거 동사", gloss: "이미 지난 일", vkind: "past" },
            { pos: "전치사", gloss: "위치·관계", alts: ["in"] },
            { pos: "명사", gloss: "이름", alts: ["the park"] },
            { pos: "시간", gloss: "언제", alts: ["yesterday"], order: false }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 과거 동사(지난 일) → 전치사(장소) → 명사 순서로 써요. ‘어제’가 있으니 동사는 이미 지난 일 모양이어야 해요.",
            "‘놀다’ play는 규칙 동사라 끝에 -ed를 붙여요. ‘어제’는 yesterday예요. 슬롯: I ___ in the park yesterday."
          ],
          samples: ["I played in the park yesterday.", "Yesterday I played in the park."]
        },
        {
          id: "7-2",
          prompt: "‘나는 어제 피자를 먹었어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "과거 동사", gloss: "이미 지난 일", vkind: "past" },
            { pos: "목적어", gloss: "무엇을", alts: ["pizza"] },
            { pos: "시간", gloss: "언제", alts: ["yesterday"], order: false }
          ],
          hints: [
            "주어(누가) → 과거 동사(지난 일) → 목적어(무엇을) 순서로 써요. ‘어제’가 있으니 동사가 과거 모양이어야 해요.",
            "‘먹다’ eat은 -ed가 아니라 모양이 바뀌는 불규칙 동사예요. eat의 과거 모양을 떠올려 봐! 슬롯: I ___ pizza yesterday."
          ],
          samples: ["I ate pizza yesterday."]
        },
        {
          id: "7-3",
          prompt: "‘그녀는 어제 도서관에 갔어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["she"] },
            { pos: "과거 동사", gloss: "이미 지난 일", vkind: "past" },
            { pos: "전치사", gloss: "위치·관계", alts: ["to"] },
            { pos: "명사", gloss: "이름", alts: ["the library", "library"] },
            { pos: "시간", gloss: "언제", alts: ["yesterday"], order: false }
          ],
          hints: [
            "주어(누가) → 과거 동사 → 전치사(to) → 명사(장소) 순서로 써요. ‘~에 가다’의 ‘에’는 to로 나타내요!",
            "‘가다’ go도 모양이 바뀌는 불규칙 동사예요. go의 과거 모양을 떠올려 봐! 슬롯: She ___ to the library yesterday."
          ],
          samples: ["She went to the library yesterday."]
        },
        {
          id: "7-4",
          prompt: "‘나는 어제 영화를 봤어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "과거 동사", gloss: "이미 지난 일", alts: ["saw", "watched"] },
            { pos: "목적어", gloss: "무엇을", alts: ["a movie", "the movie", "a film"] },
            { pos: "시간", gloss: "언제", alts: ["yesterday"], order: false }
          ],
          hints: [
            "주어(누가) → 과거 동사(지난 일) → 목적어(무엇을) 순서로 써요. ‘보다’의 과거 모양을 떠올려 봐!",
            "see는 불규칙 동사라 모양이 바뀌고, watch는 끝에 -ed를 붙여요. 둘 다 맞아! 슬롯: I ___ a movie yesterday."
          ],
          samples: ["I saw a movie yesterday.", "I watched a movie yesterday."]
        }
      ]
    },
    {
      id: 8, emoji: "🌟", title: "부사와 풍부한 묘사",
      focus: "always · usually · quickly · very",
      desc: "얼마나 자주, 어떻게, 얼마나인지 덧붙여 더 풍성하게!",
      sr: "SR 4.1",
      questions: [
        {
          id: "8-1",
          prompt: "‘나는 항상 아침을 먹어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "빈도부사", gloss: "얼마나 자주", alts: ["always"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["breakfast"] }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 빈도부사(always) → 동사(행동) → 목적어(무엇을) 순서로 써요. 빈도부사는 동사 앞에 와요!",
            "‘항상’은 always, ‘아침 식사’는 breakfast예요. 슬롯: I ___ eat ___ ."
          ],
          samples: ["I always eat breakfast."]
        },
        {
          id: "8-2",
          prompt: "‘그녀는 빠르게 달려.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["she"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "s" },
            { pos: "부사", gloss: "어떻게", alts: ["quickly", "fast"] }
          ],
          hints: [
            "주어(누가) → 동사(행동) → 부사(어떻게) 순서로 써요. ‘빠르게’처럼 -ly가 붙은 말이 부사예요.",
            "주어가 ‘she’라서 run 끝에 -s를 붙여요. ‘빠르게’는 quickly예요. 슬롯: She runs ___ ."
          ],
          samples: ["She runs quickly.", "She runs fast."]
        },
        {
          id: "8-3",
          prompt: "‘나는 보통 7시에 일어나.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "빈도부사", gloss: "얼마나 자주", alts: ["usually"] },
            { pos: "동사", gloss: "행동·움직임", alts: ["get up", "wake up"] },
            { pos: "시간", gloss: "언제", alts: ["at seven"], order: false }
          ],
          hints: [
            "주어(누가) → 빈도부사(usually) → 동사(행동) → 시간(언제) 순서로 써요. ‘일어나다’는 두 낱말로 된 동사예요.",
            "‘보통’은 usually, ‘일어나다’는 get up! ‘7시에’는 at seven이에요. 슬롯: I usually ___ ___ at seven."
          ],
          samples: ["I usually get up at seven.", "I usually wake up at seven."]
        },
        {
          id: "8-4",
          prompt: "‘그 강아지는 아주 귀여워.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the dog"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "부사", gloss: "얼마나", alts: ["very"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", adj: true }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 부사(얼마나) → 형용사(꾸며주는 말) 순서로 써요. 부사 very가 형용사를 더 세게 꾸며 줘요.",
            "‘아주’는 very! 슬롯: The dog is ___ cute."
          ],
          samples: ["The dog is very cute."]
        }
      ]
    },
    {
      id: 9, emoji: "🔗", title: "접속사로 이어 쓰기",
      focus: "because · and · but · when",
      desc: "두 생각을 접속사로 자연스럽게 이어 봐!",
      sr: "SR 4.2",
      questions: [
        {
          id: "9-1",
          prompt: "‘나는 피자를 좋아해. 왜냐하면 아주 맛있거든.’을 because로 이어 한 문장으로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", alts: ["like", "love"] },
            { pos: "목적어", gloss: "무엇을", alts: ["pizza"] },
            { pos: "접속사", gloss: "이유를 이어 주는 말", alts: ["because"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", alts: ["delicious", "tasty", "yummy", "good"] }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 동사(행동) → 목적어(무엇을) 다음에, 접속사 because(왜냐하면)로 이유를 이어 써요. 이유 안에도 주어 + 동사가 있어야 해요!",
            "‘왜냐하면’은 because, ‘맛있는’은 delicious예요. 슬롯: I like pizza because it is ___ ."
          ],
          samples: ["I like pizza because it is delicious.", "I love pizza because it is very good.", "I like pizza because it is tasty."]
        },
        {
          id: "9-2",
          prompt: "‘나는 강아지와 고양이를 좋아해.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", alts: ["like", "love"] },
            { pos: "명사", gloss: "이름", alts: ["dogs", "a dog", "puppies", "puppy"] },
            { pos: "접속사", gloss: "이어 주는 말", alts: ["and"] },
            { pos: "명사", gloss: "이름", alts: ["cats", "a cat", "kittens", "kitten"] }
          ],
          hints: [
            "주어(누가) → 동사(행동) → 명사 → 접속사 and → 명사 순서로 써요. ‘~와’는 명사와 명사 사이에 and를 넣어 줘요.",
            "강아지 여러 마리는 dogs, 고양이 여러 마리는 cats예요. 슬롯: I like ___ and ___ ."
          ],
          samples: ["I like dogs and cats.", "I like a dog and a cat."]
        },
        {
          id: "9-3",
          prompt: "‘그 케이크는 작지만 아주 맛있어.’를 영어로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["the cake"] },
            { pos: "be동사", gloss: "~이다", alts: ["is"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", alts: ["small"] },
            { pos: "접속사", gloss: "이어 주는 말", alts: ["but"] },
            { pos: "형용사", gloss: "어떤지 꾸며주는 말", alts: ["delicious", "tasty", "yummy", "good"] }
          ],
          hints: [
            "주어(누가) → be동사(~이다) → 형용사(꾸며주는 말) → 접속사 but → 형용사 순서로 써요. ‘~지만’은 but!",
            "‘작은’은 small이에요. 슬롯: The cake is small ___ delicious."
          ],
          samples: ["The cake is small but delicious.", "The cake is small, but it is very delicious."]
        },
        {
          id: "9-4",
          prompt: "‘비가 오면 나는 집에서 책을 읽어.’를 when으로 시작해 써 봐!",
          steps: [
            { pos: "접속사", gloss: "언제", alts: ["when"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "s" },
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", vkind: "base" },
            { pos: "목적어", gloss: "무엇을", alts: ["a book", "books", "the book"] },
            { pos: "전치사", gloss: "위치·관계", alts: ["at"] },
            { pos: "명사", gloss: "이름", alts: ["home"] }
          ],
          hints: [
            "여기에서는 먼저 접속사 when(언제)이 오고, 그다음에 ‘주어 + 동사’인 때를 말하는 부분, 그다음에 내가 하는 일이 와요.",
            "‘비가 오다’는 rain을 주어 it에 맞춰 -s를 붙여요. ‘집에서’는 at home이에요. 슬롯: When it ___ , I read a book ___ home."
          ],
          samples: ["When it rains, I read a book at home."]
        }
      ]
    },
    {
      id: 10, emoji: "📖", title: "두 문장으로 이어 쓰기",
      focus: "First… Then… · because · so · 내 생각",
      desc: "순서와 이유를 넣어 두 문장 이야기를 써 봐!",
      sr: "SR 4.3~4.5",
      questions: [
        {
          id: "10-1",
          prompt: "주말에 한 일 두 가지를 ‘First, ... Then, ...’로 이어 두 문장으로 써 봐!",
          steps: [
            { pos: "순서어", gloss: "먼저", alts: ["first"] },
            { pos: "과거 동사", gloss: "이미 지난 일", vkind: "past" },
            { pos: "순서어", gloss: "그다음", alts: ["then", "next"] },
            { pos: "과거 동사", gloss: "이미 지난 일", vkind: "past" }
          ],
          hints: [
            "여기에서는 먼저 First(먼저)가 오고, 그다음에 과거 동사(지난 일), 그다음에 Then(그다음), 마지막으로 또 다른 과거 동사를 써요. 두 문장으로 이어 봐!",
            "First, I played ... . Then, I ate ... . 처럼 슬롯을 채워 봐. 각 문장의 동사는 -ed나 과거 모양이어야 해요!"
          ],
          samples: ["First, I played soccer. Then, I ate pizza.", "First I watched a movie. Then I read a book.", "First, I went to the park. Then, I played with my friend."],
          minSentences: 2,
          sentencesHint: "두 문장으로 써 봐! First로 시작하는 문장을 마침표(.)로 끝내고, Then으로 두 번째 문장을 시작해."
        },
        {
          id: "10-2",
          prompt: "좋아하는 계절과 그 이유를 because로 이어 한 문장으로 써 봐!",
          steps: [
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", alts: ["like", "love"] },
            { pos: "계절", gloss: "명사", alts: ["summer", "winter", "spring", "fall", "autumn"] },
            { pos: "접속사", gloss: "이유를 이어 주는 말", alts: ["because"] },
            { pos: "동사", gloss: "이유 절의 행동", anyVerb: true }
          ],
          hints: [
            "여기에서는 먼저 주어(누가) → 동사(좋아하다) → 계절(명사) 다음에, 접속사 because로 이유를 이어 써요. 이유 안에는 또 다른 동사가 들어가야 해요!",
            "계절: spring·summer·fall(autumn)·winter. 이유 절에는 can + 동사원형이나 be동사가 올 수 있어요. 슬롯: I like ___ because ___ ."
          ],
          samples: ["I like summer because I can swim.", "I love winter because I can play in the snow.", "I like spring because it is warm."]
        },
        {
          id: "10-3",
          prompt: "‘I think ...’로 시작해 네 생각을 말하고, because로 이유를 말하는 두 문장을 써 봐!",
          steps: [
            { pos: "의견 시작", gloss: "내 생각 말하기", alts: ["i think"] },
            { pos: "동사", gloss: "의견 절의 동사", anyVerb: true },
            { pos: "접속사", gloss: "이유를 이어 주는 말", alts: ["because"] },
            { pos: "동사", gloss: "이유 절의 동사", anyVerb: true }
          ],
          hints: [
            "여기에서는 먼저 I think(나는 ~라고 생각해)로 생각을 말하고, 그다음에 두 번째 문장에서 because로 이유를 이어 써요. 두 문장을 마침표(.)로 나눠 써 봐!",
            "슬롯: I think ___ are ___. I like them because ___. 생각과 이유가 모두 들어가야 해요!"
          ],
          samples: ["I think cats are cute. I like them because they are soft.", "I think dogs are the best. I love them because they are friendly."],
          minSentences: 2,
          sentencesHint: "두 문장으로 써 봐! 첫 문장은 내 생각(I think ...), 두 번째 문장은 because로 이유를 말해."
        },
        {
          id: "10-4",
          prompt: "‘오늘은 맑아. 그래서 나는 밖에서 놀고 싶어.’를 so로 이어 써 봐!",
          steps: [
            { pos: "날씨 형용사", gloss: "어떤지 꾸며주는 말", alts: ["sunny", "nice", "bright", "clear", "warm"] },
            { pos: "접속사", gloss: "그래서", alts: ["so"] },
            { pos: "주어", gloss: "누가", alts: ["i"] },
            { pos: "동사", gloss: "행동·움직임", alts: ["want"] },
            { pos: "동사구", gloss: "하고 싶은 일", alts: ["to play", "to go outside", "to go out"] },
            { pos: "장소", gloss: "어디에서", alts: ["outside"], optional: true, order: false }
          ],
          hints: [
            "여기에서는 먼저 날씨를 말하는 형용사(it is sunny)가 오고, 그다음에 접속사 so(그래서) → 주어(누가) → 동사(원하다) → 하고 싶은 일 순서로 써요.",
            "‘맑은’은 sunny, ‘그래서’는 so, ‘~하고 싶다’는 want to + 동사원형이에요. 슬롯: It is ___ today, so I want to play ___ ."
          ],
          samples: ["It is sunny today, so I want to play outside.", "It is sunny. So I want to play outside."]
        }
      ]
    }
  ];
})();
